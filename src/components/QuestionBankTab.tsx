import { useMemo, useState } from 'react';
import { BookOpen, CloudUpload, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { DIFICULDADES, DISCIPLINAS, type Question } from '../types';
import { LETTERS } from '../utils/examGenerator';

interface QuestionBankTabProps {
  questions: Question[];
  isSignedIn: boolean;
  loadingCloud: boolean;
  onEditQuestion: (q: Question) => void;
  onDeleteQuestion: (q: Question) => Promise<void>;
  onGoToCreate: () => void;
  onImportStarters: () => Promise<void>;
  isImportingStarters: boolean;
  hasCloudQuestions: boolean;
  canImportStarters: boolean;
}

export function QuestionBankTab({
  questions,
  isSignedIn,
  loadingCloud,
  onEditQuestion,
  onDeleteQuestion,
  onGoToCreate,
  onImportStarters,
  isImportingStarters,
  hasCloudQuestions,
  canImportStarters,
}: QuestionBankTabProps) {
  const [search, setSearch] = useState('');
  const [disciplinaFilter, setDisciplinaFilter] = useState('TODAS');
  const [dificuldadeFilter, setDificuldadeFilter] = useState('TODAS');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filteredQuestions = useMemo(() => {
    const term = search.trim().toLowerCase();
    return questions.filter((q) => {
      if (disciplinaFilter !== 'TODAS' && q.disciplina !== disciplinaFilter) return false;
      if (dificuldadeFilter !== 'TODAS' && q.dificuldade !== dificuldadeFilter) return false;
      if (!term) return true;
      return (
        q.enunciado.toLowerCase().includes(term) ||
        q.disciplina.toLowerCase().includes(term) ||
        q.alternativas.some((alt) => alt.toLowerCase().includes(term))
      );
    });
  }, [questions, search, disciplinaFilter, dificuldadeFilter]);

  const handleConfirmDelete = async (q: Question) => {
    setDeletingId(q.id);
    try {
      await onDeleteQuestion(q);
      setConfirmDeleteId(null);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="no-print space-y-5">
      {/* Cabeçalho e Filtros */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-lg font-semibold text-slate-900">
              Banco de Questões
            </h1>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              {filteredQuestions.length} de {questions.length} questões exibidas ·{' '}
              {isSignedIn
                ? hasCloudQuestions
                  ? 'Sincronizado na sua conta'
                  : 'Catálogo modelo ativo'
                : 'Catálogo modelo local'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isSignedIn && canImportStarters && (
              <button
                type="button"
                onClick={onImportStarters}
                disabled={isImportingStarters}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-amber-900 bg-amber-100 hover:bg-amber-200 rounded-lg transition-colors whitespace-nowrap disabled:opacity-50"
              >
                <CloudUpload className="w-3.5 h-3.5" />
                <span>
                  {isImportingStarters
                    ? 'Importando...'
                    : hasCloudQuestions
                      ? 'Importar mais Questões Modelo (lote de 25)'
                      : 'Importar 25 Questões Modelo para Nuvem'}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onGoToCreate}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Nova Questão</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-slate-100">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por palavra-chave no enunciado ou alternativas..."
              className="w-full border border-slate-300 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>

          <div className="md:col-span-4">
            <select
              aria-label="Filtrar por disciplina"
              value={disciplinaFilter}
              onChange={(e) => setDisciplinaFilter(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-600"
            >
              <option value="TODAS">Todas as Disciplinas</option>
              {DISCIPLINAS.map((disc) => (
                <option key={disc} value={disc}>
                  {disc}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              aria-label="Filtrar por dificuldade"
              value={dificuldadeFilter}
              onChange={(e) => setDificuldadeFilter(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-600"
            >
              <option value="TODAS">Todos os Níveis</option>
              {DIFICULDADES.map((niv) => (
                <option key={niv} value={niv}>
                  {niv}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Lista de Questões */}
      {loadingCloud ? (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
          {[1, 2, 3].map((row) => (
            <div key={row} className="p-5 space-y-2 animate-pulse">
              <div className="h-3 w-48 bg-slate-200 rounded" />
              <div className="h-4 w-3/4 bg-slate-200 rounded" />
            </div>
          ))}
        </div>
      ) : filteredQuestions.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
          <h2 className="text-sm font-semibold text-slate-900">
            Nenhuma questão encontrada
          </h2>
          <p className="text-xs text-slate-500">
            Ajuste os filtros de busca ou cadastre uma nova questão no banco.
          </p>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {filteredQuestions.map((q) => {
            const isConfirming = confirmDeleteId === q.id;
            return (
              <article key={q.id} className="p-5 sm:p-6 space-y-3 hover:bg-slate-50/50 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">{q.disciplina}</span>
                      <span aria-hidden="true">·</span>
                      <span>{q.dificuldade}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-emerald-800 font-semibold">
                        Gabarito: {LETTERS[q.correta] || 'A'}
                      </span>
                      {q.isStarter && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Modelo Padrão</span>
                        </>
                      )}
                    </div>
                    <h2 className="text-sm font-medium text-slate-900 leading-relaxed">
                      {q.enunciado}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {!isConfirming ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onEditQuestion(q)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>Editar</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(q.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-md transition-colors whitespace-nowrap"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Excluir</span>
                        </button>
                      </>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleConfirmDelete(q)}
                          disabled={deletingId === q.id}
                          className="px-3 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-md transition-colors whitespace-nowrap disabled:opacity-50"
                        >
                          {deletingId === q.id ? 'Excluindo...' : 'Confirmar exclusão'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 rounded-md transition-colors whitespace-nowrap"
                        >
                          Cancelar
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600 pt-1">
                  {q.alternativas.map((alt, idx) => (
                    <li
                      key={idx}
                      className={`px-2.5 py-1.5 rounded border ${
                        idx === q.correta
                          ? 'border-emerald-200 bg-emerald-50/60 text-emerald-950 font-medium'
                          : 'border-slate-100 bg-slate-50/40'
                      }`}
                    >
                      <span className="font-mono font-semibold mr-1.5">{LETTERS[idx]})</span>
                      <span>{alt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
