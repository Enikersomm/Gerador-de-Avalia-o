import {
  DISCIPLINAS,
  type ExamConfig,
  type ExamVersion,
  type Question,
  type RenderedExamQuestion,
} from '../types';

export const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function mapToRendered(
  selected: Question[],
  embaralharAlternativas: boolean,
): RenderedExamQuestion[] {
  return selected.map((q, index) => {
    const indexed = q.alternativas.map((texto, idx) => ({
      texto,
      isCorrect: idx === q.correta,
    }));

    const finalOptions = embaralharAlternativas ? shuffleArray(indexed) : indexed;
    const newCorrectIndex = finalOptions.findIndex((opt) => opt.isCorrect);

    return {
      id: q.id,
      ordem: index + 1,
      disciplina: q.disciplina,
      enunciado: q.enunciado,
      alternativas: finalOptions.map((opt) => opt.texto),
      correta: newCorrectIndex >= 0 ? newCorrectIndex : 0,
      justificativa: q.justificativa,
    };
  });
}

export interface ExamKitResult {
  versions: ExamVersion[];
  warning: string | null;
}

function selectBaseQuestions(
  pool: Question[],
  config: Pick<ExamConfig, 'modoMontagem' | 'disciplina' | 'qtd'>,
): { selected: Question[]; warning: string | null } {
  const mode = config.modoMontagem;

  if (mode === '20_MISTA' || mode === '25_COMPLETA') {
    const perSubject = mode === '20_MISTA' ? 4 : 5;
    const selected: Question[] = [];
    const shortSubjects: string[] = [];

    for (const disc of DISCIPLINAS) {
      const subjectPool = shuffleArray(pool.filter((q) => q.disciplina === disc));
      const picked = subjectPool.slice(0, perSubject);
      if (picked.length < perSubject) {
        shortSubjects.push(`${disc} (${picked.length}/${perSubject})`);
      }
      selected.push(...picked);
    }

    const warning =
      shortSubjects.length > 0
        ? `Algumas matérias possuem menos questões que o padrão: ${shortSubjects.join(', ')}.`
        : null;

    return { selected, warning };
  }

  if (mode === 'PERSONALIZADO') {
    const filtered =
      config.disciplina === 'TODAS'
        ? pool
        : pool.filter((q) => q.disciplina === config.disciplina);
    const selected = shuffleArray(filtered).slice(
      0,
      Math.min(config.qtd, filtered.length),
    );
    return {
      selected,
      warning:
        selected.length < config.qtd
          ? `Apenas ${selected.length} questões disponíveis para o filtro selecionado.`
          : null,
    };
  }

  const subjectPool = shuffleArray(pool.filter((q) => q.disciplina === mode));
  const selected = subjectPool.slice(0, Math.min(5, subjectPool.length));
  return {
    selected,
    warning:
      selected.length < 5
        ? `A matéria "${mode}" possui atualmente ${selected.length} de 5 questões cadastradas.`
        : null,
  };
}

export function buildExamKit(
  pool: Question[],
  config: Pick<ExamConfig, 'modoMontagem' | 'tipoGeracao' | 'disciplina' | 'qtd' | 'embaralhar'>,
): ExamKitResult {
  const { selected, warning } = selectBaseQuestions(pool, config);
  if (selected.length === 0) {
    return { versions: [], warning };
  }

  if (config.tipoGeracao === 'KIT_ABC') {
    const modelNames = ['PROVA TIPO A', 'PROVA TIPO B', 'PROVA TIPO C'];
    const versions: ExamVersion[] = modelNames.map((modelo, versionIndex) => {
      // Para o Tipo A mantém a ordem base; para B e C embaralha a ordem das questões e as alternativas
      const orderedQuestions = versionIndex === 0 ? selected : shuffleArray(selected);
      return {
        modelo,
        questions: mapToRendered(orderedQuestions, config.embaralhar || versionIndex > 0),
      };
    });
    return { versions, warning };
  }

  return {
    versions: [
      {
        modelo: config.tipoGeracao,
        questions: mapToRendered(selected, config.embaralhar),
      },
    ],
    warning,
  };
}
