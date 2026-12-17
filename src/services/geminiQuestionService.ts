import type { QuestionInput } from '../types';

interface GenerateQuestionsParams {
  disciplinas: string[];
  count: number;
  excludeStatements: string[];
}

export async function generateMissingQuestionsWithAI({
  disciplinas,
  count,
  excludeStatements,
}: GenerateQuestionsParams): Promise<QuestionInput[]> {
  const response = await fetch('/api/questions/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      disciplinas,
      count,
      excludeStatements,
    }),
  });

  let payload: { questions?: QuestionInput[]; error?: string } = {};
  try {
    payload = (await response.json()) as { questions?: QuestionInput[]; error?: string };
  } catch {
    // Ignora falha de parse caso o servidor retorne resposta vazia
  }

  if (!response.ok) {
    throw new Error(
      payload.error ||
        'Não foi possível gerar as questões inéditas com a API Gemini no momento.',
    );
  }

  if (!Array.isArray(payload.questions) || payload.questions.length === 0) {
    throw new Error('A API Gemini não retornou questões válidas para completar a prova.');
  }

  return payload.questions;
}
