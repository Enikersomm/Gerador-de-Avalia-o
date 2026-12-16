import { useEffect, useState } from 'react';
import { CheckCircle2, Plus, Save, X } from 'lucide-react';
import {
  DIFICULDADES,
  DISCIPLINAS,
  LIMITS,
  type Dificuldade,
  type Question,
  type QuestionInput,
} from '../types';
import { LETTERS } from '../utils/examGenerator';

interface QuestionFormTabProps {
  editingQuestion: Question | null;
  onCancelEdit: () => void;
  onSubmitQuestion: (input: QuestionInput, editingId?: string) => Promise<void>;
  isSignedIn: boolean;
}

export function QuestionFormTab({
  editingQuestion,
  onCancelEdit,
  onSubmitQuestion,
  isSignedIn,
}: QuestionFormTabProps) {
  const [disciplina, setDisciplina] = useState<string>(DISCIPLINAS[0]);
  const [dificuldade, setDificuldade] = useState<Dificuldade>('Intermediário');
  const [enunciado, setEnunciado] = useState('');
  const [alternativas, setAlternativas] = useState<string[]>(['', '', '', '']);
  const [hasFifthOption, setHasFifthOption] = useState(false);
  const [correta, setCorreta] = useState(0);
  const [justificativa, setJustificativa] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (editingQuestion) {
      setDisciplina(editingQuestion.disciplina);
      setDificuldade(editingQuestion.dificuldade);
      setEnunciado(editingQuestion.enunciado);
      const hasFive = editingQuestion.alternativas.length >= 5;
      setHasFifthOption(hasFive);
      setAlternativas(
        hasFive
          ? editingQuestion.alternativas.slice(0, 5)
          : [
              editingQuestion.alternativas[0] || '',
              editingQuestion.alternativas[1] || '',
              editingQuestion.alternativas[2] || '',
              editingQuestion.alternativas[3] || '',
            ],
      );
      setCorreta(editingQuestion.correta);
      setJustificativa(editingQuestion.justificativa || '');
      setErrorMsg(null);
      setSuccessMsg(null);
    }
  }, [editingQuestion]);

  const resetForm = () => {
    setEnunciado('');
    setAlternativas(hasFifthOption ? ['', '', '', '', ''] : ['', '', '', '']);
    setCorreta(0);
    setJustificativa('');
  };

  const handleToggleFifth = () => {
    if (hasFifthOption) {
      setHasFifthOption(false);
      setAlternativas((prev) => prev.slice(0, 4));
      if (correta >= 4) setCorreta(0);
    } else {
      setHasFifthOption(true);
      setAlternativas((prev) => [...prev.slice(0, 4), prev[4] || '']);
    }
  };

  const handleAltChange = (index: number, value: string) => {
    setAlternativas((prev) => prev.map((item, idx) => (idx === index ? value : item)));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const trimmedEnunciado = enunciado.trim();
    if (trimmedEnunciado.length < LIMITS.ENUNCIADO_MIN) {
      setErrorMsg(`O enunciado precisa ter pelo menos ${LIMITS.ENUNCIADO_MIN} caracteres.`);
      return;
    }

    const activeAlts = (hasFifthOption ? alternativas.slice(0, 5) : alternativas.slice(0, 4)).map(
      (a) => a.trim(),
    );
    if (activeAlts.some((a) => a.length < LIMITS.ALTERNATIVA_MIN)) {
      setErrorMsg('Todas as alternativas visíveis devem ser preenchidas.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmitQuestion(
        {
          disciplina,
          dificuldade,
          enunciado: trimmedEnunciado,
          alternativas: activeAlts,
          correta: Math.min(correta, activeAlts.length - 1),
          justificativa: justificativa.trim(),
        },
        editingQuestion?.id,
      );

      setSuccessMsg(
        editingQuestion
          ? 'Questão atualizada com sucesso.'
          : isSignedIn
            ? 'Questão salva no seu banco na nuvem.'
            : 'Questão adicionada ao banco desta sessão.',
      );

      if (!editingQuestion) {
        resetForm();
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Falha ao salvar a questão.');
    } finally {
      setSubmitting(false);
    }
  };

  const visibleCount = hasFifthOption ? 5 : 4;

  return (
    <section className="no-print max-w-3xl mx-auto bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4 mb-6">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">
            {editingQuestion ? 'Editar Questão' : 'Cadastrar Nova Questão'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {isSignedIn
              ? 'As questões cadastradas ficam sincronizadas na sua conta.'
              : 'Sem login, as questões ficam disponíveis localmente nesta sessão.'}
          </p>
        </div>

        {editingQuestion && (
          <button
            type="button"
            onClick={() => {
              onCancelEdit();
              resetForm();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
          >
            <X className="w-3.5 h-3.5" />
            <span>Cancelar edição</span>
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="q-disciplina" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Disciplina
            </label>
            <select
              id="q-disciplina"
              value={disciplina}
              onChange={(e) => setDisciplina(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-600"
            >
              {!DISCIPLINAS.includes(disciplina as (typeof DISCIPLINAS)[number]) && (
                <option value={disciplina}>{disciplina}</option>
              )}
              {DISCIPLINAS.map((disc) => (
                <option key={disc} value={disc}>
                  {disc}
                </option>
              ))}
            </select>
          </div>

          <div>
            <span className="block text-xs font-semibold text-slate-700 mb-1.5">
              Nível de Dificuldade
            </span>
            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
              {DIFICULDADES.map((niv) => (
                <button
                  key={niv}
                  type="button"
                  onClick={() => setDificuldade(niv)}
                  className={`py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    dificuldade === niv
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {niv}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="q-enunciado" className="block text-xs font-semibold text-slate-700">
              Enunciado da Questão
            </label>
            <span className="text-xs text-slate-400 font-mono tabular-nums">
              {enunciado.length}/{LIMITS.ENUNCIADO_MAX}
            </span>
          </div>
          <textarea
            id="q-enunciado"
            rows={4}
            maxLength={LIMITS.ENUNCIADO_MAX}
            required
            placeholder="Ex.: De acordo com a legislação de segurança privada, qual procedimento o vigilante deve adotar..."
            value={enunciado}
            onChange={(e) => setEnunciado(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">
              Alternativas (selecione a correta)
            </span>
            <button
              type="button"
              onClick={handleToggleFifth}
              className="inline-flex items-center gap-1 text-xs font-medium text-amber-800 hover:text-amber-700 whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{hasFifthOption ? 'Usar 4 alternativas (A–D)' : 'Adicionar alternativa E'}</span>
            </button>
          </div>

          {Array.from({ length: visibleCount }).map((_, idx) => {
            const isSelected = correta === idx;
            return (
              <div
                key={idx}
                className={`flex items-start gap-3 p-3 rounded-lg border transition-colors ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-50/40'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <label className="flex items-center gap-2 pt-2 cursor-pointer shrink-0">
                  <input
                    type="radio"
                    name="correta"
                    checked={isSelected}
                    onChange={() => setCorreta(idx)}
                    className="w-4 h-4 accent-emerald-700"
                  />
                  <span className="font-mono text-xs font-bold text-slate-900 w-5">
                    {LETTERS[idx]})
                  </span>
                </label>

                <div className="flex-1 min-w-0">
                  <input
                    type="text"
                    maxLength={LIMITS.ALTERNATIVA_MAX}
                    required
                    placeholder={`Texto da alternativa ${LETTERS[idx]}`}
                    value={alternativas[idx] || ''}
                    onChange={(e) => handleAltChange(idx, e.target.value)}
                    className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                  {isSelected && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 mt-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Alternativa marcada como correta
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="q-justificativa" className="block text-xs font-semibold text-slate-700">
              Fundamentação Legal / Observação do Gabarito (opcional)
            </label>
            <span className="text-xs text-slate-400 font-mono tabular-nums">
              {justificativa.length}/{LIMITS.JUSTIFICATIVA_MAX}
            </span>
          </div>
          <textarea
            id="q-justificativa"
            rows={2}
            maxLength={LIMITS.JUSTIFICATIVA_MAX}
            placeholder="Ex.: Portaria PF nº 18.045/2023 ou regra de segurança no estande."
            value={justificativa}
            onChange={(e) => setJustificativa(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
          />
        </div>

        {errorMsg && (
          <div role="alert" className="bg-red-50 border border-red-200 text-red-800 rounded-lg px-4 py-2.5 text-xs font-medium">
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div role="status" className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-lg px-4 py-2.5 text-xs font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>
              {submitting
                ? 'Salvando...'
                : editingQuestion
                  ? 'Atualizar Questão'
                  : 'Salvar Questão no Banco'}
            </span>
          </button>
        </div>
      </form>
    </section>
  );
}
