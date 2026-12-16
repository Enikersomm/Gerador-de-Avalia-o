export const DISCIPLINAS = [
  'Legislação Aplicada',
  'Armamento e Tiro',
  'Primeiros Socorros e Incêndio',
  'Noções de Segurança Privada',
  'Uso Progressivo da Força e Direitos Humanos',
] as const;

export type Disciplina = (typeof DISCIPLINAS)[number];

export const DIFICULDADES = ['Básico', 'Intermediário', 'Avançado'] as const;
export type Dificuldade = (typeof DIFICULDADES)[number];

export const MODELOS_PROVA = [
  'PROVA TIPO A',
  'PROVA TIPO B',
  'PROVA TIPO C',
  'RETESTE / RECUPERAÇÃO',
] as const;
export type ModeloProva = (typeof MODELOS_PROVA)[number];

export type TipoGeracao = 'KIT_ABC' | ModeloProva;

export type ModoMontagem =
  | '20_MISTA'
  | '25_COMPLETA'
  | 'Legislação Aplicada'
  | 'Armamento e Tiro'
  | 'Primeiros Socorros e Incêndio'
  | 'Noções de Segurança Privada'
  | 'Uso Progressivo da Força e Direitos Humanos'
  | 'PERSONALIZADO';

export type TabId = 'gerar' | 'cadastrar' | 'banco' | 'historico';

export const LIMITS = {
  ESCOLA_MIN: 2,
  ESCOLA_MAX: 160,
  TURMA_MIN: 2,
  TURMA_MAX: 160,
  INSTRUTOR_MAX: 120,
  DISCIPLINA_MIN: 2,
  DISCIPLINA_MAX: 80,
  ENUNCIADO_MIN: 5,
  ENUNCIADO_MAX: 2000,
  ALTERNATIVA_MIN: 1,
  ALTERNATIVA_MAX: 500,
  JUSTIFICATIVA_MAX: 1000,
  MAX_QUESTOES_PROVA: 50,
} as const;

export interface Question {
  id: string;
  ownerId: string;
  disciplina: string;
  dificuldade: Dificuldade;
  enunciado: string;
  alternativas: string[];
  correta: number;
  justificativa: string;
  isStarter?: boolean;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export interface QuestionInput {
  disciplina: string;
  dificuldade: Dificuldade;
  enunciado: string;
  alternativas: string[];
  correta: number;
  justificativa: string;
}

export interface ExamConfig {
  escola: string;
  turma: string;
  instrutor: string;
  modoMontagem: ModoMontagem;
  tipoGeracao: TipoGeracao;
  disciplina: string;
  qtd: number;
  qtdAlunos: number;
  modelo: string;
  embaralhar: boolean;
  incluirGabarito: boolean;
  incluirCartaoResposta: boolean;
  incluirJustificativaNoGabarito: boolean;
}

export interface RenderedExamQuestion {
  id: string;
  ordem: number;
  disciplina: string;
  enunciado: string;
  alternativas: string[];
  correta: number;
  justificativa: string;
}

export interface ExamVersion {
  modelo: string;
  questions: RenderedExamQuestion[];
}

export interface SavedExam {
  id: string;
  ownerId: string;
  escola: string;
  turma: string;
  instrutor: string;
  disciplina: string;
  modelo: string;
  embaralhada: boolean;
  incluirCartaoResposta: boolean;
  questoesCount: number;
  createdAt?: Date | null;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  defaultEscola?: string;
  defaultTurma?: string;
  defaultInstrutor?: string;
}
