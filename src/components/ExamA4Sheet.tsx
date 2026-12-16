import { useMemo, useState } from 'react';
import { Eye, EyeOff, KeyRound } from 'lucide-react';
import type { ExamConfig, ExamVersion } from '../types';
import { LETTERS } from '../utils/examGenerator';

interface ExamA4SheetProps {
  config: ExamConfig;
  versions: ExamVersion[];
}

export function ExamA4Sheet({ config, versions }: ExamA4SheetProps) {
  const [showAllOnScreen, setShowAllOnScreen] = useState(false);

  const escolaOut =
    config.escola.trim() || 'FAITH - FORMAÇÃO DE VIGILANTES';
  const turmaOut = config.turma.trim() || 'Formação de Vigilante (CFVG)';
  const instrutorOut = config.instrutor.trim() || '_______________________________';
  const questoesCount = versions[0]?.questions.length ?? 0;
  const valorQuestao =
    questoesCount === 10
      ? '1,0 ponto cada'
      : questoesCount === 20
        ? '0,5 ponto cada'
        : questoesCount > 0
          ? `${(10 / questoesCount).toFixed(2).replace('.', ',')} pts cada`
          : '—';
  const totalCopies = Math.max(1, Math.min(100, config.qtdAlunos || 1));

  const copies = useMemo(() => {
    if (versions.length === 0) return [];
    return Array.from({ length: totalCopies }, (_, idx) => ({
      copyNumber: idx + 1,
      version: versions[idx % versions.length],
    }));
  }, [versions, totalCopies]);

  const previewLimit = versions.length > 1 ? versions.length : 1;
  const hasHiddenCopiesOnScreen = !showAllOnScreen && copies.length > previewLimit;

  return (
    <div id="area-resultado" className="space-y-8 mx-auto max-w-[210mm]">
      {copies.length > previewLimit && (
        <div className="no-print flex items-center justify-between gap-3 bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-xs text-slate-600">
          <span className="tabular-nums">
            {showAllOnScreen
              ? `Exibindo todas as ${copies.length} cópias intercaladas na tela.`
              : `Pré-visualizando ${previewLimit === 1 ? 'o modelo base' : 'os 3 modelos (A, B, C)'} na tela — na impressão sairão todas as ${copies.length} cópias intercaladas.`}
          </span>
          <button
            type="button"
            onClick={() => setShowAllOnScreen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 font-semibold text-slate-800 hover:text-slate-950 whitespace-nowrap shrink-0"
          >
            {showAllOnScreen ? (
              <>
                <EyeOff className="w-3.5 h-3.5" />
                <span>Recolher cópias</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span>Ver todas as {copies.length} cópias</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* 1. CONTAINER DAS PROVAS DOS ALUNOS (Lote Intercalado) */}
      <div id="bloco-provas-alunos" className="space-y-8 print:space-y-0">
        {copies.map(({ copyNumber, version }, idx) => {
          const hideOnScreen = !showAllOnScreen && idx >= previewLimit;
          return (
            <div
              key={`copy-${copyNumber}-${version.modelo}`}
              className={`print-sheet bg-white text-black border border-slate-300 shadow-sm rounded-sm p-7 sm:p-10 ${
                idx > 0 ? 'quebra-pagina-frente' : ''
              } ${hideOnScreen ? 'hidden print:block' : ''}`}
            >
              <div className="border-2 border-black p-4 mb-6">
                <div className="flex flex-wrap justify-between items-start gap-4 border-b border-black pb-3 mb-3">
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    {config.logoDataUrl && (
                      <img
                        src={config.logoDataUrl}
                        alt={`Brasão ${escolaOut}`}
                        className="w-14 h-16 object-contain shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <h2 className="font-bold text-base sm:text-lg uppercase tracking-tight text-black">
                        {escolaOut}
                      </h2>
                      <p className="text-xs sm:text-sm text-black mt-0.5">{turmaOut}</p>
                      <p className="text-xs text-neutral-700 mt-0.5 tabular-nums">
                        {config.disciplinasSelecionadas.length === 1
                          ? `Disciplina: ${config.disciplinasSelecionadas[0]}`
                          : config.disciplinasSelecionadas.length > 1
                            ? `Avaliação Mista (${config.disciplinasSelecionadas.length} Disciplinas)`
                            : `Disciplina: ${config.disciplina}`}{' '}
                        · {questoesCount} questões ({valorQuestao} = 10,0 pts)
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="inline-block border-2 border-black px-3 py-1 font-bold text-xs sm:text-sm uppercase tracking-wide">
                      {version.modelo}
                    </span>
                    <p className="text-xs mt-1.5 font-mono tabular-nums">
                      Data: ____/____/20____
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-y-2 gap-x-3 text-xs sm:text-sm">
                  <div className="sm:col-span-8">
                    <strong>Aluno(a):</strong> ______________________________________________
                  </div>
                  <div className="sm:col-span-4">
                    <strong>CPF/Matrícula:</strong> __________________
                  </div>
                  <div className="sm:col-span-8">
                    <strong>Instrutor(a):</strong> <span>{instrutorOut}</span>
                  </div>
                  <div className="sm:col-span-4">
                    <strong>Nota:</strong> _________ / 10,0
                  </div>
                </div>
              </div>

              <div className="text-xs text-neutral-800 border-b border-neutral-300 pb-3 mb-5">
                <strong>Instruções:</strong> Leia atentamente cada questão antes de responder. Marque apenas uma alternativa correta por questão. Não rasure o gabarito.
              </div>

              <div className="space-y-4 text-sm leading-relaxed">
                {version.questions.map((q) => (
                  <div key={`c${copyNumber}-${version.modelo}-${q.id}-${q.ordem}`} className="questao-bloco">
                    <p className="font-semibold text-black mb-1.5">
                      <span className="font-mono tabular-nums mr-1.5">{q.ordem}.</span>
                      <span>{q.enunciado}</span>
                    </p>
                    <ul className="space-y-1 pl-5 text-[13.5px] text-neutral-900">
                      {q.alternativas.map((alt, altIdx) => (
                        <li key={altIdx} className="flex items-start gap-2">
                          <span className="font-semibold shrink-0">{LETTERS[altIdx]})</span>
                          <span>{alt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {config.incluirCartaoResposta && (
                <div className="questao-bloco mt-8 pt-4 border-t border-black">
                  <h3 className="text-xs font-bold uppercase tracking-wide mb-2">
                    Folha de Respostas do Aluno ({version.modelo})
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs font-mono">
                    {version.questions.map((q) => (
                      <div
                        key={`c${copyNumber}-${version.modelo}-ans-${q.ordem}`}
                        className="border border-black px-2 py-1.5 flex items-center justify-between gap-2"
                      >
                        <span className="font-bold tabular-nums">
                          {String(q.ordem).padStart(2, '0')}
                        </span>
                        <div className="flex items-center gap-1">
                          {q.alternativas.map((_, altIdx) => (
                            <span
                              key={altIdx}
                              className="inline-flex items-center justify-center w-4 h-4 rounded-full border border-black text-[9px] leading-none"
                            >
                              {LETTERS[altIdx]}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {hasHiddenCopiesOnScreen && (
          <div className="no-print text-center py-2">
            <button
              type="button"
              onClick={() => setShowAllOnScreen(true)}
              className="text-xs font-medium text-slate-600 hover:text-slate-900 underline"
            >
              + {copies.length - previewLimit} cópias adicionais prontas para impressão (clique para exibir todas)
            </button>
          </div>
        )}
      </div>

      {/* 2. FOLHA ÚNICA DE GABARITO DO PROFESSOR (1 única cópia) */}
      {config.incluirGabarito && versions.length > 0 && (
        <div
          id="bloco-gabarito"
          className="print-sheet quebra-pagina bg-amber-50/70 border border-amber-300 rounded-sm p-7 sm:p-10 print:bg-white print:border-0 print:p-0"
        >
          <div className="no-print flex items-center gap-2 text-xs font-semibold text-amber-900 mb-3">
            <KeyRound className="w-3.5 h-3.5 text-amber-700 shrink-0" />
            <span>
              Folha Exclusiva do Instrutor (1 única cópia — Não sai ao imprimir as provas dos alunos)
            </span>
          </div>

          <div className="border-2 border-black bg-white text-black p-6">
            <div className="flex items-center justify-center gap-3 border-b-2 border-black pb-2 mb-2">
              {config.logoDataUrl && (
                <img
                  src={config.logoDataUrl}
                  alt={`Brasão ${escolaOut}`}
                  className="w-10 h-11 object-contain shrink-0"
                />
              )}
              <h3 className="font-bold text-lg uppercase text-center">
                GABARITO OFICIAL DO INSTRUTOR
              </h3>
            </div>
            <p className="text-xs text-center text-neutral-800 font-semibold mb-6 tabular-nums">
              {escolaOut} · {turmaOut} · Instrutor(a): {config.instrutor.trim() || 'Não informado'} · {questoesCount} questões ({valorQuestao} = 10,0 pts)
            </p>

            <div
              id="container-gabaritos-lado-a-lado"
              className={`grid gap-6 ${
                versions.length > 1
                  ? 'grid-cols-1 md:grid-cols-3 print:grid-cols-3'
                  : 'grid-cols-1 max-w-md mx-auto'
              }`}
            >
              {versions.map((version) => (
                <div
                  key={`gab-col-${version.modelo}`}
                  className="border border-black p-3.5 space-y-2.5"
                >
                  <h4 className="font-bold text-xs uppercase text-center border-b border-black pb-1.5 tracking-wide">
                    {version.modelo}
                  </h4>
                  <div
                    className={`grid gap-1.5 text-xs font-mono ${
                      versions.length > 1 ? 'grid-cols-2' : 'grid-cols-4 sm:grid-cols-5'
                    }`}
                  >
                    {version.questions.map((q) => (
                      <div
                        key={`gab-${version.modelo}-${q.ordem}`}
                        className="border border-neutral-400 px-2 py-1 flex items-center justify-between tabular-nums"
                      >
                        <span className="font-medium">
                          {String(q.ordem).padStart(2, '0')}:
                        </span>
                        <span className="font-bold text-sm">
                          {LETTERS[q.correta] || 'A'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {config.incluirJustificativaNoGabarito && versions[0] && (
              <div className="mt-6 pt-4 border-t border-neutral-400 space-y-2 text-xs">
                <h4 className="font-bold uppercase tracking-wide">
                  Fundamentação das Questões ({versions[0].modelo})
                </h4>
                {versions[0].questions.map((q) => (
                  <div key={`just-${q.ordem}`} className="leading-snug">
                    <span className="font-mono font-bold tabular-nums">
                      {String(q.ordem).padStart(2, '0')} ({LETTERS[q.correta]}):
                    </span>{' '}
                    <span className="font-semibold">{q.disciplina}</span>
                    {q.justificativa ? ` — ${q.justificativa}` : ' — Sem observação adicional.'}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
