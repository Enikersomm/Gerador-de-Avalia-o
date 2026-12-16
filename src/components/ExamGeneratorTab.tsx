import {
  AlertTriangle,
  BookmarkCheck,
  CheckCircle2,
  FileText,
  KeyRound,
  Printer,
  Shuffle,
} from 'lucide-react';
import {
  DISCIPLINAS,
  LIMITS,
  type ExamConfig,
  type ExamVersion,
  type ModoMontagem,
  type Question,
  type TipoGeracao,
} from '../types';
import { ExamA4Sheet } from './ExamA4Sheet';

interface ExamGeneratorTabProps {
  config: ExamConfig;
  onChangeConfig: (updater: (prev: ExamConfig) => ExamConfig) => void;
  questionPool: Question[];
  versions: ExamVersion[];
  generationWarning: string | null;
  onGenerateExam: () => void;
  onSaveExam: () => Promise<void>;
  isSavingExam: boolean;
  saveFeedback: string | null;
  isSignedIn: boolean;
  onRequestSignIn: () => void;
}

const MODO_OPTIONS: { value: ModoMontagem; label: string }[] = [
  {
    value: '20_MISTA',
    label: 'Prova Geral (20 questões: 4 de cada matéria)',
  },
  {
    value: '25_COMPLETA',
    label: 'Prova Completa (25 questões: 5 de cada matéria)',
  },
  {
    value: 'Legislação Aplicada',
    label: 'Apenas Legislação Aplicada (5 questões)',
  },
  {
    value: 'Armamento e Tiro',
    label: 'Apenas Armamento e Tiro (5 questões)',
  },
  {
    value: 'Primeiros Socorros e Incêndio',
    label: 'Apenas Primeiros Socorros e Incêndio (5 questões)',
  },
  {
    value: 'Noções de Segurança Privada',
    label: 'Apenas Noções de Segurança Privada (5 questões)',
  },
  {
    value: 'Uso Progressivo da Força e Direitos Humanos',
    label: 'Apenas Uso da Força e Dir. Humanos (5 questões)',
  },
  {
    value: 'PERSONALIZADO',
    label: 'Modo Personalizado (escolher matéria e qtd.)',
  },
];

const TIPO_GERACAO_OPTIONS: { value: TipoGeracao; label: string }[] = [
  {
    value: 'KIT_ABC',
    label: 'Intercalar Provas A, B e C (A, B, C, A, B, C...)',
  },
  {
    value: 'PROVA TIPO A',
    label: 'Apenas Modelo Único (PROVA TIPO A)',
  },
  {
    value: 'PROVA TIPO B',
    label: 'Apenas Modelo Único (PROVA TIPO B)',
  },
  {
    value: 'PROVA TIPO C',
    label: 'Apenas Modelo Único (PROVA TIPO C)',
  },
  {
    value: 'RETESTE / RECUPERAÇÃO',
    label: 'Avaliação de Reteste / Recuperação',
  },
];

function triggerIsolatedPrint(target: 'prova' | 'gabarito') {
  document.body.classList.remove('imprimindo-prova', 'imprimindo-gabarito');
  document.body.classList.add(
    target === 'prova' ? 'imprimindo-prova' : 'imprimindo-gabarito',
  );

  const cleanup = () => {
    document.body.classList.remove('imprimindo-prova', 'imprimindo-gabarito');
    window.removeEventListener('afterprint', cleanup);
  };

  window.addEventListener('afterprint', cleanup);
  window.print();
}

function formatBatchSummary(versions: ExamVersion[], totalCopies: number): string {
  if (versions.length === 0) return '';
  const counts = versions.map((v, idx) => {
    const base = Math.floor(totalCopies / versions.length);
    const rem = totalCopies % versions.length;
    const qty = base + (idx < rem ? 1 : 0);
    return `${qty}× ${v.modelo}`;
  });
  return counts.join(', ');
}

export function ExamGeneratorTab({
  config,
  onChangeConfig,
  questionPool,
  versions,
  generationWarning,
  onGenerateExam,
  onSaveExam,
  isSavingExam,
  saveFeedback,
  isSignedIn,
  onRequestSignIn,
}: ExamGeneratorTabProps) {
  const availableCount =
    config.modoMontagem === '20_MISTA' || config.modoMontagem === '25_COMPLETA'
      ? questionPool.length
      : config.modoMontagem === 'PERSONALIZADO'
        ? config.disciplina === 'TODAS'
          ? questionPool.length
          : questionPool.filter((q) => q.disciplina === config.disciplina).length
        : questionPool.filter((q) => q.disciplina === config.modoMontagem).length;

  const totalQuestoes = versions[0]?.questions.length ?? 0;
  const totalCopies = Math.max(1, Math.min(100, config.qtdAlunos || 1));
  const batchSummary = formatBatchSummary(versions, totalCopies);

  const handleModeChange = (modo: ModoMontagem) => {
    onChangeConfig((prev) => {
      if (modo === '20_MISTA') {
        return { ...prev, modoMontagem: modo, disciplina: 'TODAS', qtd: 20 };
      }
      if (modo === '25_COMPLETA') {
        return { ...prev, modoMontagem: modo, disciplina: 'TODAS', qtd: 25 };
      }
      if (modo === 'PERSONALIZADO') {
        return { ...prev, modoMontagem: modo };
      }
      return { ...prev, modoMontagem: modo, disciplina: modo, qtd: 5 };
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Painel de Configuração (Oculto na impressão) */}
      <aside className="no-print lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3">
          <h1 className="text-lg font-semibold text-slate-900 text-balance">
            Configurar Avaliação e Lote
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Lei nº 14.967/24 · Decreto nº 13.012/26 · Portarias 22 a 26/2026 PF.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="cfg-escola" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Nome da Escola de Formação
            </label>
            <input
              id="cfg-escola"
              type="text"
              maxLength={LIMITS.ESCOLA_MAX}
              value={config.escola}
              onChange={(e) =>
                onChangeConfig((prev) => ({ ...prev, escola: e.target.value }))
              }
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600"
            />
          </div>

          <div>
            <label htmlFor="cfg-turma" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Curso / Turma (Conforme Portaria 22/2026)
            </label>
            <input
              id="cfg-turma"
              type="text"
              maxLength={LIMITS.TURMA_MAX}
              value={config.turma}
              onChange={(e) =>
                onChangeConfig((prev) => ({ ...prev, turma: e.target.value }))
              }
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600"
            />
          </div>

          <div>
            <label htmlFor="cfg-instrutor" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Instrutor Credenciado
            </label>
            <input
              id="cfg-instrutor"
              type="text"
              maxLength={LIMITS.INSTRUTOR_MAX}
              placeholder="Nome do Professor"
              value={config.instrutor}
              onChange={(e) =>
                onChangeConfig((prev) => ({ ...prev, instrutor: e.target.value }))
              }
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600"
            />
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="cfg-modo" className="block text-xs font-semibold text-slate-700">
                  Conteúdo da Avaliação
                </label>
                <span className="text-xs text-slate-500 tabular-nums">
                  {availableCount} no banco
                </span>
              </div>
              <select
                id="cfg-modo"
                value={config.modoMontagem}
                onChange={(e) => handleModeChange(e.target.value as ModoMontagem)}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600"
              >
                {MODO_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {config.modoMontagem === 'PERSONALIZADO' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
                <div className="sm:col-span-2">
                  <label htmlFor="cfg-disciplina" className="block text-xs font-semibold text-slate-700 mb-1">
                    Disciplina
                  </label>
                  <select
                    id="cfg-disciplina"
                    value={config.disciplina}
                    onChange={(e) =>
                      onChangeConfig((prev) => ({ ...prev, disciplina: e.target.value }))
                    }
                    className="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-600"
                  >
                    <option value="TODAS">Todas (Mista)</option>
                    {DISCIPLINAS.map((disc) => (
                      <option key={disc} value={disc}>
                        {disc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="cfg-qtd" className="block text-xs font-semibold text-slate-700 mb-1">
                    Qtd.
                  </label>
                  <input
                    id="cfg-qtd"
                    type="number"
                    min={1}
                    max={Math.min(LIMITS.MAX_QUESTOES_PROVA, Math.max(1, availableCount))}
                    value={config.qtd}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      onChangeConfig((prev) => ({
                        ...prev,
                        qtd: Number.isNaN(val)
                          ? 1
                          : Math.max(1, Math.min(LIMITS.MAX_QUESTOES_PROVA, val)),
                      }));
                    }}
                    className="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-mono tabular-nums text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="cfg-tipo-geracao" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Distribuição dos Modelos
              </label>
              <select
                id="cfg-tipo-geracao"
                value={config.tipoGeracao}
                onChange={(e) =>
                  onChangeConfig((prev) => ({
                    ...prev,
                    tipoGeracao: e.target.value as TipoGeracao,
                    modelo:
                      e.target.value === 'KIT_ABC'
                        ? 'KIT A, B e C'
                        : e.target.value,
                  }))
                }
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600"
              >
                {TIPO_GERACAO_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="cfg-qtd-alunos" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Qtd. de Alunos (Cópias para Imprimir)
              </label>
              <input
                id="cfg-qtd-alunos"
                type="number"
                min={1}
                max={100}
                value={config.qtdAlunos}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  onChangeConfig((prev) => ({
                    ...prev,
                    qtdAlunos: Number.isNaN(val) ? 1 : Math.max(1, Math.min(100, val)),
                  }));
                }}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-mono font-bold tabular-nums text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-2.5">
            <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={config.embaralhar}
                onChange={(e) =>
                  onChangeConfig((prev) => ({ ...prev, embaralhar: e.target.checked }))
                }
                className="w-4 h-4 rounded accent-amber-600"
              />
              <span>Embaralhar alternativas (A, B, C, D)</span>
            </label>

            <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={config.incluirCartaoResposta}
                onChange={(e) =>
                  onChangeConfig((prev) => ({
                    ...prev,
                    incluirCartaoResposta: e.target.checked,
                  }))
                }
                className="w-4 h-4 rounded accent-amber-600"
              />
              <span>Incluir cartão-resposta do aluno</span>
            </label>

            <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={config.incluirJustificativaNoGabarito}
                onChange={(e) =>
                  onChangeConfig((prev) => ({
                    ...prev,
                    incluirJustificativaNoGabarito: e.target.checked,
                  }))
                }
                className="w-4 h-4 rounded accent-amber-600"
              />
              <span>Exibir fundamentação no gabarito</span>
            </label>
          </div>
        </div>

        <div className="pt-2 space-y-2.5">
          <button
            type="button"
            onClick={onGenerateExam}
            disabled={availableCount === 0}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap disabled:opacity-50"
          >
            <Shuffle className="w-4 h-4" />
            <span>Sortear e Montar Lote</span>
          </button>

          {versions.length > 0 && (
            <>
              <button
                type="button"
                onClick={() => triggerIsolatedPrint('prova')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap tabular-nums"
              >
                <Printer className="w-4 h-4" />
                <span>Imprimir {totalCopies} Provas dos Alunos</span>
              </button>

              <button
                type="button"
                onClick={() => triggerIsolatedPrint('gabarito')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
              >
                <KeyRound className="w-4 h-4" />
                <span>Imprimir Folha de Gabaritos (1 Cópia)</span>
              </button>
            </>
          )}
        </div>
      </aside>

      {/* Área de Visualização e Impressão */}
      <section className="lg:col-span-8 space-y-4">
        {versions.length === 0 ? (
          <div className="no-print bg-white border border-slate-200 rounded-xl p-12 text-center space-y-4">
            <div className="mx-auto w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
              <FileText className="w-6 h-6" />
            </div>
            <div className="max-w-md mx-auto space-y-1.5">
              <h2 className="text-base font-semibold text-slate-900">
                Nenhum lote montado ainda
              </h2>
              <p className="text-sm text-slate-600">
                Defina o conteúdo, a distribuição dos modelos e a quantidade de alunos ao lado para montar o lote de impressão.
              </p>
            </div>
            <button
              type="button"
              onClick={onGenerateExam}
              disabled={availableCount === 0}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap disabled:opacity-50"
            >
              <Shuffle className="w-4 h-4" />
              <span>Montar Lote Agora</span>
            </button>
          </div>
        ) : (
          <>
            <div className="no-print bg-white border border-slate-200 rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-600 tabular-nums">
                <span className="font-semibold text-slate-900">
                  {totalCopies} {totalCopies === 1 ? 'prova no lote' : 'provas no lote'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{totalQuestoes} questões cada</span>
                <span aria-hidden="true">·</span>
                <span>{versions.length > 1 ? 'Intercalado A, B, C' : versions[0].modelo}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {isSignedIn ? (
                  <button
                    type="button"
                    onClick={onSaveExam}
                    disabled={isSavingExam}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 disabled:opacity-50"
                  >
                    <BookmarkCheck className="w-3.5 h-3.5" />
                    <span>{isSavingExam ? 'Salvando...' : 'Salvar no Histórico'}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onRequestSignIn}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Entre para salvar histórico</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => triggerIsolatedPrint('prova')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-600 rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Imprimir {totalCopies} Provas</span>
                </button>

                <button
                  type="button"
                  onClick={() => triggerIsolatedPrint('gabarito')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Imprimir Gabarito (1x)</span>
                </button>
              </div>
            </div>

            {/* Resumo do Lote Gerado (Visível apenas na tela) */}
            <div
              id="aviso-lote"
              role="status"
              className="no-print bg-emerald-50 border border-emerald-200 text-emerald-950 rounded-xl px-4 py-3 text-xs leading-relaxed flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div className="tabular-nums">
                <strong>Lote pronto para impressão!</strong> Foram preparadas{' '}
                <strong>{totalCopies}</strong>{' '}
                {totalCopies === 1 ? 'prova' : 'provas'} ({batchSummary}) com quebra de página frente e verso. Ao clicar em{' '}
                <em>Imprimir {totalCopies} Provas dos Alunos</em>, cada caderno iniciará sempre na frente de uma nova folha A4.
              </div>
            </div>

            {generationWarning && (
              <div
                role="status"
                className="no-print bg-amber-50 border border-amber-200 text-amber-900 rounded-lg px-4 py-2.5 text-xs font-medium flex items-center gap-2"
              >
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{generationWarning}</span>
              </div>
            )}

            {saveFeedback && (
              <div
                role="status"
                className="no-print bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-lg px-4 py-2.5 text-xs font-medium flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{saveFeedback}</span>
              </div>
            )}

            <ExamA4Sheet config={config} versions={versions} />
          </>
        )}
      </section>
    </div>
  );
}
