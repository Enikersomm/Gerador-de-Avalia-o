import { useState } from 'react';
import { AlertCircle, BookOpen, FileCheck2, KeyRound, ShieldCheck } from 'lucide-react';

interface LoginScreenProps {
  onSignIn: () => void;
  authBusy: boolean;
  errorMessage: string | null;
}

const LOGIN_BG_IMAGE = '/assets/aistudio/6b00251a-ec03-424b-b8f1-e0ad850e883d_28930b55.png';

export function LoginScreen({ onSignIn, authBusy, errorMessage }: LoginScreenProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative min-h-screen w-full bg-neutral-950 text-white overflow-hidden flex items-center justify-center px-4 py-10 sm:px-6">
      {/* Fundo em tela cheia com a imagem enviada */}
      {!imgError && (
        <img
          src={LOGIN_BG_IMAGE}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55 pointer-events-none select-none"
        />
      )}

      {/* Scrim medido para garantir leitura confortável do card de login */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/65 via-neutral-950/60 to-black/80 pointer-events-none"
      />

      {/* Card único centralizado de Login */}
      <div className="relative z-10 max-w-lg w-full mx-auto bg-neutral-950/85 backdrop-blur-md border border-amber-500/30 rounded-2xl p-7 sm:p-10 shadow-2xl space-y-7">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2.5 text-amber-400 font-display font-bold text-sm tracking-tight">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <span>Gerador de Avaliação</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance leading-tight">
            Provas e gabaritos organizados para cada instrutor
          </h1>

          <p className="text-sm text-neutral-300 leading-relaxed">
            Entre com sua conta Google para gerenciar seu próprio banco de questões, montar kits de avaliação A, B e C e imprimir em formato A4.
          </p>
        </div>

        <div className="space-y-3.5 pt-4 border-t border-white/10">
          <div className="flex items-start gap-3">
            <BookOpen className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
            <div>
              <h2 className="text-xs font-semibold text-white">
                Banco individual por professor
              </h2>
              <p className="text-xs text-neutral-400 mt-0.5">
                Suas questões cadastradas e provas salvas ficam vinculadas exclusivamente à sua conta Google.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <FileCheck2 className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
            <div>
              <h2 className="text-xs font-semibold text-white">
                Kit Provas A, B e C em um clique
              </h2>
              <p className="text-xs text-neutral-400 mt-0.5">
                Sorteio de 20 ou 25 questões por disciplina com embaralhamento independente das alternativas.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <KeyRound className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
            <div>
              <h2 className="text-xs font-semibold text-white">
                Impressão separada para alunos e instrutor
              </h2>
              <p className="text-xs text-neutral-400 mt-0.5">
                Imprima apenas os cadernos dos alunos ou gere a folha unificada de gabaritos do professor.
              </p>
            </div>
          </div>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="bg-red-950/80 border border-red-500/40 text-red-100 rounded-xl p-3.5 text-xs font-medium flex items-start gap-2"
          >
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span className="leading-relaxed">{errorMessage}</span>
          </div>
        )}

        <div className="space-y-3 pt-1">
          <button
            type="button"
            onClick={onSignIn}
            disabled={authBusy}
            className="w-full inline-flex items-center justify-center gap-3 px-5 py-3.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 rounded-xl text-sm font-bold shadow-lg transition-colors whitespace-nowrap disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <svg className="w-4 h-4 shrink-0 bg-white rounded-full p-0.5" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>{authBusy ? 'Conectando...' : 'Entrar com Google'}</span>
          </button>

          <p className="text-[11px] text-neutral-400 text-center leading-relaxed">
            Cada professor acessa apenas o seu próprio banco de questões e histórico de avaliações.
          </p>
        </div>
      </div>
    </div>
  );
}
