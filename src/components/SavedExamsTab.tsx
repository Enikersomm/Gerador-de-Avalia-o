import { useState } from 'react';
import { Archive, FileCheck2, LogIn, Printer, Trash2 } from 'lucide-react';
import type { SavedExam } from '../types';

interface SavedExamsTabProps {
  exams: SavedExam[];
  loading: boolean;
  isSignedIn: boolean;
  onSignIn: () => void;
  onLoadExam: (exam: SavedExam) => Promise<void>;
  onDeleteExam: (examId: string) => Promise<void>;
  onGoToGenerator: () => void;
}

export function SavedExamsTab({
  exams,
  loading,
  isSignedIn,
  onSignIn,
  onLoadExam,
  onDeleteExam,
  onGoToGenerator,
}: SavedExamsTabProps) {
  const [loadingExamId, setLoadingExamId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  if (!isSignedIn) {
    return (
      <section className="no-print max-w-xl mx-auto bg-white border border-slate-200 rounded-xl p-10 text-center space-y-4">
        <div className="mx-auto w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
          <Archive className="w-6 h-6" />
        </div>
        <div className="space-y-1.5">
          <h1 className="text-lg font-semibold text-slate-900">
            Histórico de Provas Salvas
          </h1>
          <p className="text-sm text-slate-600">
            Entre com sua conta Google para arquivar avaliações geradas e reimprimir o mesmo modelo e gabarito quando precisar.
          </p>
        </div>
        <button
          type="button"
          onClick={onSignIn}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap"
        >
          <LogIn className="w-4 h-4" />
          <span>Entrar com Google</span>
        </button>
      </section>
    );
  }

  return (
    <section className="no-print space-y-5">
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">
            Provas Salvas
          </h1>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            {exams.length} avaliações arquivadas na nuvem
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToGenerator}
          className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
        >
          Montar Nova Prova
        </button>
      </div>

      {loading ? (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
          {[1, 2, 3].map((row) => (
            <div key={row} className="p-5 space-y-2 animate-pulse">
              <div className="h-4 w-56 bg-slate-200 rounded" />
              <div className="h-3 w-40 bg-slate-200 rounded" />
            </div>
          ))}
        </div>
      ) : exams.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
          <FileCheck2 className="w-8 h-8 text-slate-400 mx-auto" />
          <h2 className="text-sm font-semibold text-slate-900">
            Nenhuma prova arquivada ainda
          </h2>
          <p className="text-xs text-slate-500">
            Gere uma avaliação na aba Gerar Prova e clique em Salvar no Histórico para mantê-la aqui.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {exams.map((exam) => {
            const isConfirming = confirmDeleteId === exam.id;
            const dateLabel = exam.createdAt
              ? exam.createdAt.toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                })
              : 'Recente';

            return (
              <div
                key={exam.id}
                className="p-5 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                    <span className="font-semibold text-slate-900">{exam.modelo}</span>
                    <span aria-hidden="true">·</span>
                    <span>{exam.questoesCount} questões</span>
                    <span aria-hidden="true">·</span>
                    <span>{dateLabel}</span>
                  </div>
                  <h2 className="text-sm font-semibold text-slate-900 truncate">
                    {exam.escola} — {exam.turma}
                  </h2>
                  <p className="text-xs text-slate-600">
                    Disciplina: {exam.disciplina === 'TODAS' ? 'Mista' : exam.disciplina}
                    {exam.instrutor ? ` · Instrutor(a): ${exam.instrutor}` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={loadingExamId === exam.id}
                    onClick={async () => {
                      setLoadingExamId(exam.id);
                      try {
                        await onLoadExam(exam);
                      } finally {
                        setLoadingExamId(null);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap disabled:opacity-50"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>{loadingExamId === exam.id ? 'Abrindo...' : 'Abrir e Imprimir'}</span>
                  </button>

                  {!isConfirming ? (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(exam.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Excluir</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={deletingId === exam.id}
                        onClick={async () => {
                          setDeletingId(exam.id);
                          try {
                            await onDeleteExam(exam.id);
                            setConfirmDeleteId(null);
                          } finally {
                            setDeletingId(null);
                          }
                        }}
                        className="px-3 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors whitespace-nowrap disabled:opacity-50"
                      >
                        {deletingId === exam.id ? 'Excluindo...' : 'Confirmar'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2.5 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap"
                      >
                        Cancelar
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
