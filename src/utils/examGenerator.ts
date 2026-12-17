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

export interface BaseSelectionResult {
  selected: Question[];
  orderedDisciplinas: string[];
  targetCount: number;
  missingCount: number;
  warning: string | null;
}

export function getOrderedSelectedDisciplinas(selectedDisciplinas: string[]): string[] {
  const ordered: string[] = DISCIPLINAS.filter((d) => selectedDisciplinas.includes(d));
  for (const d of selectedDisciplinas) {
    if (!ordered.includes(d)) {
      ordered.push(d);
    }
  }
  return ordered;
}

export function selectBaseQuestions(
  pool: Question[],
  config: Pick<ExamConfig, 'disciplinasSelecionadas' | 'formatoProva'>,
): BaseSelectionResult {
  const orderedDisciplinas = getOrderedSelectedDisciplinas(config.disciplinasSelecionadas);
  const targetCount = config.formatoProva === 10 ? 10 : 20;

  if (orderedDisciplinas.length === 0) {
    return {
      selected: [],
      orderedDisciplinas: [],
      targetCount,
      missingCount: targetCount,
      warning: 'Selecione pelo menos uma disciplina da grade oficial para montar a avaliação.',
    };
  }

  // Embaralha a ordem das disciplinas para distribuir de forma justa caso haja sobra/resto
  const roundRobinDisciplinas = shuffleArray(orderedDisciplinas);
  const buckets = new Map<string, Question[]>();

  for (const disc of roundRobinDisciplinas) {
    buckets.set(disc, shuffleArray(pool.filter((q) => q.disciplina === disc)));
  }

  const picked: Question[] = [];
  let addedInPass = true;

  while (picked.length < targetCount && addedInPass) {
    addedInPass = false;
    for (const disc of roundRobinDisciplinas) {
      if (picked.length >= targetCount) break;
      const list = buckets.get(disc);
      if (list && list.length > 0) {
        const next = list.shift();
        if (next) {
          picked.push(next);
          addedInPass = true;
        }
      }
    }
  }

  const discOrderIndex = new Map(orderedDisciplinas.map((d, idx) => [d, idx]));
  const selected = [...picked].sort(
    (a, b) => (discOrderIndex.get(a.disciplina) ?? 999) - (discOrderIndex.get(b.disciplina) ?? 999),
  );

  const missingCount = Math.max(0, targetCount - selected.length);
  const warning =
    selected.length === 0
      ? 'Nenhuma questão encontrada no banco para as disciplinas selecionadas.'
      : missingCount > 0
        ? `As disciplinas selecionadas possuem atualmente ${selected.length} de ${targetCount} questões no banco.`
        : null;

  return { selected, orderedDisciplinas, targetCount, missingCount, warning };
}

export function buildExamKitFromSelected(
  selectedQuestions: Question[],
  config: Pick<ExamConfig, 'disciplinasSelecionadas' | 'tipoGeracao' | 'embaralhar'>,
  warning: string | null = null,
): ExamKitResult {
  if (selectedQuestions.length === 0) {
    return { versions: [], warning };
  }

  const orderedDisciplinas = getOrderedSelectedDisciplinas(config.disciplinasSelecionadas);
  const discOrderIndex = new Map(orderedDisciplinas.map((d, idx) => [d, idx]));
  const sortedBase = [...selectedQuestions].sort(
    (a, b) => (discOrderIndex.get(a.disciplina) ?? 999) - (discOrderIndex.get(b.disciplina) ?? 999),
  );

  if (config.tipoGeracao === 'KIT_ABC') {
    const modelNames = ['PROVA TIPO A', 'PROVA TIPO B', 'PROVA TIPO C'];
    const versions: ExamVersion[] = modelNames.map((modelo, versionIndex) => {
      const orderedQuestions = versionIndex === 0 ? sortedBase : shuffleArray(sortedBase);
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
        questions: mapToRendered(sortedBase, config.embaralhar),
      },
    ],
    warning,
  };
}

export function buildExamKit(
  pool: Question[],
  config: Pick<
    ExamConfig,
    'disciplinasSelecionadas' | 'formatoProva' | 'tipoGeracao' | 'embaralhar'
  >,
): ExamKitResult {
  const { selected, warning } = selectBaseQuestions(pool, config);
  return buildExamKitFromSelected(selected, config, warning);
}
