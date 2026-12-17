import { useRef, useState } from 'react';
import {
  AlertTriangle,
  BookmarkCheck,
  CheckCircle2,
  FileText,
  FolderUp,
  KeyRound,
  Loader2,
  Printer,
  Shuffle,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  DISCIPLINAS,
  LIMITS,
  type ExamConfig,
  type ExamVersion,
  type FormatoProva,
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
  aiFeedback: string | null;
  isGeneratingExam: boolean;
  onGenerateExam: () => Promise<void> | void;
  onSaveExam: () => Promise<void>;
  isSavingExam: boolean;
  saveFeedback: string | null;
  isSignedIn: boolean;
  onRequestSignIn: () => void;
}

const FORMATO_PROVA_OPTIONS: { value: FormatoProva; label: string }[] = [
  { value: 10, label: '10 Questões (1,0 ponto cada = 10,0 pts)' },
  { value: 20, label: '20 Questões (0,5 ponto cada = 10,0 pts)' },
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

function buildDisciplinaLabel(selected: string[]): string {
  if (selected.length === 0) return 'Nenhuma selecionada';
  if (selected.length === 1) return selected[0].slice(0, LIMITS.DISCIPLINA_MAX);
  return `Grade Oficial (${selected.length} matérias)`;
}

function processLogoFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Não foi possível ler a imagem selecionada.'));
    reader.onload = () => {
      const rawUrl = String(reader.result || '');
      const img = new Image();
      img.onerror = () => reject(new Error('Arquivo de imagem inválido ou corrompido.'));
      img.onload = () => {
        const maxDim = 360;
        const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(rawUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/png'));
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}

export function ExamGeneratorTab({
  config,
  onChangeConfig,
  questionPool,
  versions,
  generationWarning,
  aiFeedback,
  isGeneratingExam,
  onGenerateExam,
  onSaveExam,
  isSavingExam,
  saveFeedback,
  isSignedIn,
  onRequestSignIn,
}: ExamGeneratorTabProps) {
  const logoInputRef = useRef<HTMLInputElement>(null);
  const [logoError, setLogoError] = useState<string | null>(null);

  const handleLogoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoError(null);
    if (!file.type.startsWith('image/')) {
      setLogoError('Selecione um arquivo de imagem válido (PNG, JPG, WebP ou SVG).');
      return;
    }
    try {
      const dataUrl = await processLogoFile(file);
      onChangeConfig((prev) => ({ ...prev, logoDataUrl: dataUrl }));
    } catch (err) {
      setLogoError(err instanceof Error ? err.message : 'Erro ao carregar o logo.');
    }
  };

  const handleRemoveLogo = () => {
    setLogoError(null);
    if (logoInputRef.current) {
      logoInputRef.current.value = '';
    }
    onChangeConfig((prev) => ({ ...prev, logoDataUrl: undefined }));
  };
  const countsByDisciplina = questionPool.reduce<Record<string, number>>((acc, q) => {
    acc[q.disciplina] = (acc[q.disciplina] || 0) + 1;
    return acc;
  }, {});

  const selectedCount = config.disciplinasSelecionadas.length;
  const availableForSelected = config.disciplinasSelecionadas.reduce(
    (sum, disc) => sum + (countsByDisciplina[disc] || 0),
    0,
  );

  const totalQuestoes = versions[0]?.questions.length ?? 0;
  const totalCopies = Math.max(1, Math.min(100, config.qtdAlunos || 1));
  const batchSummary = formatBatchSummary(versions, totalCopies);
  const pesoLabel =
    totalQuestoes === 10
      ? '1,0 pt cada = 10,0 pts'
      : totalQuestoes === 20
        ? '0,5 pt cada = 10,0 pts'
        : totalQuestoes > 0
          ? `${(10 / totalQuestoes).toFixed(2).replace('.', ',')} pt cada = 10,0 pts`
          : '';

  const handleToggleDisciplina = (disc: string) => {
    onChangeConfig((prev) => {
      const exists = prev.disciplinasSelecionadas.includes(disc);
      const nextSelected = exists
        ? prev.disciplinasSelecionadas.filter((d) => d !== disc)
        : [...prev.disciplinasSelecionadas, disc];
      return {
        ...prev,
        disciplinasSelecionadas: nextSelected,
        disciplina: buildDisciplinaLabel(nextSelected),
        qtd: prev.formatoProva,
      };
    });
  };

  const handleSelectAllDisciplinas = (selectAll: boolean) => {
    onChangeConfig((prev) => {
      const nextSelected = selectAll ? [...DISCIPLINAS] : [];
      return {
        ...prev,
        disciplinasSelecionadas: nextSelected,
        disciplina: buildDisciplinaLabel(nextSelected),
        qtd: prev.formatoProva,
      };
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Painel de Configuração (Oculto na impressão) */}
      <aside className="no-print lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="border-b border-slate-100 pb-3">
          <h1 className="text-lg font-semibold text-slate-900 text-balance">
            Configurar Avaliação, Brasão e Impressão
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Grade Oficial (17 Disciplinas) · Lei 14.967/24 · Decreto 13.012/26 · Portaria 22/2026 PF.
          </p>
        </div>

        <div className="space-y-4">
          {/* BRASÃO / LOGO DA ESCOLA */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2">
            <span className="block text-[11px] font-bold uppercase tracking-wide text-slate-700">
              Brasão / Logo da Escola
            </span>
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-14 border border-slate-300 rounded-lg bg-white flex items-center justify-center overflow-hidden shrink-0">
                {config.logoDataUrl ? (
                  <img
                    src={config.logoDataUrl}
                    alt="Brasão da escola"
                    className="w-full h-full object-contain p-0.5"
                  />
                ) : (
                  <span className="text-[10px] text-slate-400 text-center leading-tight px-1">
                    Sem<br />Logo
                  </span>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer transition-colors">
                  <FolderUp className="w-3.5 h-3.5" />
                  <span>Escolher Logo</span>
                  <input
                    ref={logoInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleLogoChange}
                    className="hidden"
                  />
                </label>

                {config.logoDataUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveLogo}
                    className="flex items-center gap-1 text-[11px] font-medium text-red-600 hover:text-red-700 hover:underline"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remover logo</span>
                  </button>
                )}
              </div>
            </div>
            {logoError && (
              <p className="text-[11px] text-red-700 font-medium">{logoError}</p>
            )}
          </div>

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
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="cfg-turma" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Curso / Turma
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
          </div>

          {/* 1. SELEÇÃO DAS 17 DISCIPLINAS OFICIAIS */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="block text-xs font-bold text-slate-900">
                  1. Selecione as Disciplinas que entrarão na prova
                </span>
                <span className="text-[11px] text-slate-600 tabular-nums">
                  {selectedCount} de {DISCIPLINAS.length} marcadas · Prova de {config.formatoProva} questões ({config.formatoProva === 10 ? '1,0 pt/questão' : '0,5 pt/questão'})
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleSelectAllDisciplinas(true)}
                  className="text-[11px] font-semibold text-slate-800 bg-slate-200 hover:bg-slate-300 px-2.5 py-1 rounded-md transition-colors whitespace-nowrap"
                >
                  Marcar Todas ({DISCIPLINAS.length})
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectAllDisciplinas(false)}
                  className="text-[11px] font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 px-2.5 py-1 rounded-md transition-colors whitespace-nowrap"
                >
                  Desmarcar Todas
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-64 overflow-y-auto pr-1">
              {DISCIPLINAS.map((disc) => {
                const checked = config.disciplinasSelecionadas.includes(disc);
                const countInBank = countsByDisciplina[disc] || 0;
                return (
                  <label
                    key={disc}
                    className={`flex items-start gap-2 p-2 rounded-lg border text-xs cursor-pointer select-none transition-colors ${
                      checked
                        ? 'bg-amber-50/70 border-amber-300 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/70'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleToggleDisciplina(disc)}
                      className="mt-0.5 w-3.5 h-3.5 rounded accent-amber-600 shrink-0"
                    />
                    <span className="flex-1 min-w-0 leading-snug font-medium">
                      {disc}
                    </span>
                    <span
                      className={`text-[10px] font-mono tabular-nums shrink-0 mt-0.5 ${
                        countInBank > 0 ? 'text-slate-500' : 'text-red-600 font-semibold'
                      }`}
                      title={`${countInBank} questões no banco`}
                    >
                      ({countInBank})
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="space-y-3.5 bg-slate-50 border border-slate-200 rounded-xl p-3.5">
            <div>
              <label htmlFor="cfg-formato-prova" className="block text-xs font-semibold text-slate-700 mb-1.5">
                2. Tamanho da Prova e Peso das Questões
              </label>
              <select
                id="cfg-formato-prova"
                value={config.formatoProva}
                onChange={(e) => {
                  const nextFormato: FormatoProva = parseInt(e.target.value, 10) === 10 ? 10 : 20;
                  onChangeConfig((prev) => ({
                    ...prev,
                    formatoProva: nextFormato,
                    qtd: nextFormato,
                  }));
                }}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm font-bold text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600"
              >
                {FORMATO_PROVA_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="cfg-tipo-geracao" className="block text-xs font-semibold text-slate-700 mb-1.5">
                3. Distribuição dos Modelos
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
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-amber-600"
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
                4. Qtd. de Alunos (Cópias para Imprimir)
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

          <div className="pt-1 space-y-2.5">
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
            disabled={selectedCount === 0 || isGeneratingExam}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap disabled:opacity-50"
          >
            {isGeneratingExam ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Gerando questões inéditas...</span>
              </>
            ) : (
              <>
                <Shuffle className="w-4 h-4" />
                <span>Sortear e Montar Lote</span>
              </>
            )}
          </button>

          {selectedCount === 0 ? (
            <p className="text-xs text-amber-800 text-center font-medium">
              Marque ao menos 1 disciplina acima para sortear as questões.
            </p>
          ) : (
            availableForSelected < config.formatoProva && (
              <p className="text-[11px] text-slate-600 text-center leading-snug">
                O banco possui {availableForSelected} de {config.formatoProva} questões nas matérias marcadas. As {config.formatoProva - availableForSelected} restantes serão geradas automaticamente com IA ao montar.
              </p>
            )
          )}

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
      <section className="lg:col-span-7 space-y-4">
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
                Marque as disciplinas desejadas da grade oficial, escolha o tamanho da prova (10 ou 20 questões) e monte o lote de impressão.
              </p>
            </div>
            <button
              type="button"
              onClick={onGenerateExam}
              disabled={selectedCount === 0 || isGeneratingExam}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap disabled:opacity-50"
            >
              {isGeneratingExam ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Gerando questões inéditas...</span>
                </>
              ) : (
                <>
                  <Shuffle className="w-4 h-4" />
                  <span>Montar Lote Agora</span>
                </>
              )}
            </button>
          </div>
        ) : (
          <>
            <div className="no-print bg-white border border-slate-200 rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 tabular-nums">
                <span className="font-semibold text-slate-900">
                  {totalCopies} {totalCopies === 1 ? 'prova no lote' : 'provas no lote'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{totalQuestoes} questões ({pesoLabel})</span>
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
                <strong>Lote pronto para impressão!</strong> Foram geradas{' '}
                <strong>{totalCopies}</strong>{' '}
                {totalCopies === 1 ? 'prova' : 'provas'} com{' '}
                <strong>{totalQuestoes} questões</strong> ({pesoLabel}) ({batchSummary}) e quebra de página frente e verso.
              </div>
            </div>

            {aiFeedback && (
              <div
                role="status"
                className="no-print bg-blue-50 border border-blue-200 text-blue-950 rounded-lg px-4 py-2.5 text-xs font-medium flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-blue-700 shrink-0" />
                <span>{aiFeedback}</span>
              </div>
            )}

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
