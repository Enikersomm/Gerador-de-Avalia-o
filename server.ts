import 'dotenv/config';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import express from 'express';
import type { Request, Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OFFICIAL_DISCIPLINAS = [
  'Noções de Segurança Privada',
  'Legislação Aplicada',
  'Direitos Humanos',
  'Relações Humanas no Trabalho',
  'Sistema de Segurança Pública e Crime Organizado',
  'Prevenção e Combate a Incêndio',
  'Primeiros Socorros',
  'Educação Física',
  'Defesa Pessoal',
  'Armamento e Tiro',
  'Vigilância',
  'Radiocomunicação',
  'Noções de Segurança Eletrônica',
  'Noções de Criminalística e Técnicas de Entrevista',
  'Uso Progressivo da Força',
  'Gerenciamento de Crises',
  'Armas de Menor Potencial Ofensivo',
] as const;

const VALID_DIFICULDADES = ['Básico', 'Intermediário', 'Avançado'] as const;

interface GeneratedQuestionItem {
  disciplina: string;
  dificuldade: 'Básico' | 'Intermediário' | 'Avançado';
  enunciado: string;
  alternativas: string[];
  correta: number;
  justificativa: string;
}

class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new HttpError(
      503,
      'Chave da API Gemini não configurada no servidor. Verifique o painel Settings > Secrets.',
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function extractStatusCode(err: unknown): number | null {
  if (typeof err === 'object' && err !== null) {
    const maybe = err as { status?: unknown; code?: unknown };
    if (typeof maybe.status === 'number') return maybe.status;
    if (typeof maybe.code === 'number') return maybe.code;
  }
  return null;
}

function extractErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  return String(err);
}

async function generateWithRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let attempt = 0;
  while (true) {
    try {
      return await fn();
    } catch (err) {
      const status = extractStatusCode(err);
      const msg = extractErrorMessage(err);
      const isTransient =
        status === 429 ||
        status === 500 ||
        status === 502 ||
        status === 503 ||
        status === 504 ||
        /ECONNRESET|ETIMEDOUT|fetch failed|network/i.test(msg);

      if (!isTransient || attempt >= maxRetries) {
        throw err;
      }
      const delayMs = 600 * Math.pow(2, attempt);
      attempt += 1;
      await sleep(delayMs);
    }
  }
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function normalizeDisciplineMatch(
  candidate: string,
  allowedDisciplinas: string[],
  fallbackIndex: number,
): string {
  const clean = sanitizeText(candidate, 80);
  const exact = allowedDisciplinas.find((d) => d.toLowerCase() === clean.toLowerCase());
  if (exact) return exact;
  return allowedDisciplinas[fallbackIndex % allowedDisciplinas.length];
}

function buildDistributionCounts(disciplinas: string[], total: number): Map<string, number> {
  const map = new Map<string, number>();
  const base = Math.floor(total / disciplinas.length);
  const rem = total % disciplinas.length;
  disciplinas.forEach((disc, idx) => {
    map.set(disc, base + (idx < rem ? 1 : 0));
  });
  return map;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/questions/generate', async (req: Request, res: Response) => {
    try {
      const body = req.body as {
        disciplinas?: unknown;
        count?: unknown;
        excludeStatements?: unknown;
      } | null;

      if (!body || typeof body !== 'object') {
        res.status(400).json({ error: 'Corpo da requisição inválido.' });
        return;
      }

      if (!Array.isArray(body.disciplinas) || body.disciplinas.length === 0) {
        res.status(400).json({ error: 'Informe ao menos uma disciplina oficial.' });
        return;
      }

      const officialSet = new Set<string>(OFFICIAL_DISCIPLINAS);
      const requestedDisciplinas = Array.from(
        new Set(
          body.disciplinas
            .filter((item): item is string => typeof item === 'string')
            .map((item) => item.trim())
            .filter((item) => officialSet.has(item)),
        ),
      ).slice(0, OFFICIAL_DISCIPLINAS.length);

      if (requestedDisciplinas.length === 0) {
        res.status(400).json({ error: 'Nenhuma disciplina oficial válida foi informada.' });
        return;
      }

      const rawCount = typeof body.count === 'number' ? Math.trunc(body.count) : NaN;
      if (!Number.isFinite(rawCount) || rawCount < 1 || rawCount > 20) {
        res.status(400).json({ error: 'A quantidade de questões deve ser entre 1 e 20.' });
        return;
      }

      const excludeStatements = Array.isArray(body.excludeStatements)
        ? body.excludeStatements
            .filter((s): s is string => typeof s === 'string')
            .map((s) => sanitizeText(s, 180))
            .filter((s) => s.length > 0)
            .slice(0, 60)
        : [];

      const distribution = buildDistributionCounts(requestedDisciplinas, rawCount);
      const distributionText = Array.from(distribution.entries())
        .filter(([, qty]) => qty > 0)
        .map(([disc, qty]) => `- ${disc}: exatamente ${qty} ${qty === 1 ? 'questão' : 'questões'}`)
        .join('\n');

      const excludeBlock =
        excludeStatements.length > 0
          ? `\nNÃO repita, parafraseie ou crie questões equivalentes aos seguintes enunciados já existentes na prova/banco:\n${excludeStatements
              .map((stmt, i) => `${i + 1}. ${stmt}`)
              .join('\n')}\n`
          : '';

      const prompt = [
        `Gere exatamente ${rawCount} questões inéditas de múltipla escolha para prova do Curso de Formação de Vigilantes (CFVG - Polícia Federal).`,
        '',
        'Distribuição obrigatória por disciplina:',
        distributionText,
        '',
        'Requisitos pedagógicos e normativos:',
        '- Todo conteúdo deve estar 100% atualizado pela Lei nº 14.967/2024 (Estatuto da Segurança Privada), pelo Decreto nº 13.012/2026 e pela Portaria nº 22/2026 da Polícia Federal.',
        '- Cada questão deve conter: enunciado claro e objetivo (em português culto do Brasil), exatamente 4 alternativas distintas (sem prefixos como "A)", "B)", "1." — apenas o texto da alternativa), índice "correta" de 0 a 3 indicando a única alternativa correta, "dificuldade" ("Básico", "Intermediário" ou "Avançado") variada, e "justificativa" concisa citando o fundamento legal ou técnico.',
        '- Evite pegadinhas ambíguas ou alternativas como "Todas as anteriores" / "Nenhuma das anteriores".',
        excludeBlock,
      ].join('\n');

      const ai = getGeminiClient();

      const interaction = await generateWithRetry(() =>
        ai.interactions.create({
          model: 'gemini-4-hydrogen',
          system_instruction:
            'Você é um instrutor credenciado pela Polícia Federal especialista em elaboração de provas oficiais do Curso de Formação de Vigilantes (CFVG), rigorosamente atualizado pela Lei nº 14.967/2024, Decreto nº 13.012/2026 e Portaria nº 22/2026 PF. Responda exclusivamente no JSON solicitado.',
          input: prompt,
          generation_config: {
            thinking_level: 'low',
          },
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: {
              type: 'object',
              properties: {
                questions: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      disciplina: { type: 'string' },
                      dificuldade: {
                        type: 'string',
                        enum: ['Básico', 'Intermediário', 'Avançado'],
                      },
                      enunciado: { type: 'string' },
                      alternativas: {
                        type: 'array',
                        items: { type: 'string' },
                      },
                      correta: { type: 'integer' },
                      justificativa: { type: 'string' },
                    },
                    required: [
                      'disciplina',
                      'dificuldade',
                      'enunciado',
                      'alternativas',
                      'correta',
                      'justificativa',
                    ],
                  },
                },
              },
              required: ['questions'],
            },
          },
          store: false,
        }),
      );

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        throw new HttpError(502, 'A IA não retornou conteúdo válido para as questões.');
      }

      let parsed: { questions?: unknown[] };
      try {
        parsed = JSON.parse(rawText) as { questions?: unknown[] };
      } catch {
        throw new HttpError(502, 'Falha ao interpretar o JSON retornado pela IA.');
      }

      const rawList = Array.isArray(parsed?.questions) ? parsed.questions : [];
      const sanitized: GeneratedQuestionItem[] = [];
      const seenEnunciados = new Set(excludeStatements.map((s) => s.toLowerCase()));

      rawList.forEach((entry, idx) => {
        if (sanitized.length >= rawCount) return;
        if (typeof entry !== 'object' || entry === null) return;
        const item = entry as Record<string, unknown>;

        const enunciado = sanitizeText(item.enunciado, 2000);
        if (enunciado.length < 10) return;
        const key = enunciado.toLowerCase();
        if (seenEnunciados.has(key)) return;

        const rawAlts = Array.isArray(item.alternativas) ? item.alternativas : [];
        const alternativas = rawAlts
          .map((alt) => sanitizeText(alt, 500).replace(/^[A-Da-d][).:\-]\s+/, ''))
          .filter((alt) => alt.length > 0)
          .slice(0, 4);

        if (alternativas.length < 4) return;

        const rawCorreta = typeof item.correta === 'number' ? Math.trunc(item.correta) : 0;
        const correta = Math.min(Math.max(0, rawCorreta), alternativas.length - 1);

        const rawDif = sanitizeText(item.dificuldade, 30);
        const dificuldade = (VALID_DIFICULDADES as readonly string[]).includes(rawDif)
          ? (rawDif as GeneratedQuestionItem['dificuldade'])
          : 'Intermediário';

        const disciplina = normalizeDisciplineMatch(
          String(item.disciplina || ''),
          requestedDisciplinas,
          idx,
        );
        const justificativa =
          sanitizeText(item.justificativa, 1000) ||
          'Conforme legislação vigente (Lei 14.967/24, Decreto 13.012/26 e Portaria 22/2026 PF).';

        seenEnunciados.add(key);
        sanitized.push({
          disciplina,
          dificuldade,
          enunciado,
          alternativas,
          correta,
          justificativa,
        });
      });

      if (sanitized.length === 0) {
        throw new HttpError(
          502,
          'Não foi possível validar questões inéditas geradas pela IA. Tente novamente.',
        );
      }

      res.json({ questions: sanitized });
    } catch (err) {
      if (err instanceof HttpError) {
        res.status(err.status).json({ error: err.message });
        return;
      }

      const status = extractStatusCode(err);
      const message = extractErrorMessage(err);

      if (status === 400 && /API_KEY_INVALID|key/i.test(message)) {
        res.status(400).json({
          error:
            'Chave da API Gemini inválida. Verifique a chave configurada no painel Settings > Secrets.',
        });
        return;
      }
      if (status === 403 || /PERMISSION_DENIED/i.test(message)) {
        res.status(403).json({
          error:
            'Permissão negada pela API Gemini. Verifique a chave no painel Settings > Secrets.',
        });
        return;
      }
      if (status === 429 || /RESOURCE_EXHAUSTED/i.test(message)) {
        res.status(429).json({
          error:
            'Limite de requisições da API Gemini atingido no momento. Aguarde alguns instantes e tente novamente.',
        });
        return;
      }

      console.error('Erro ao gerar questões com Gemini:', err);
      res.status(500).json({
        error: 'Erro interno ao gerar questões com a API Gemini. Tente novamente em instantes.',
      });
    }
  });

  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const port = Number(process.env.PORT) || 3000;
  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
