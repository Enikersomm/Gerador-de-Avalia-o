import { useEffect, useRef, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

const WALK_VIDEO_SRC = '/assets/aistudio/Walk_Left_To_Right_Designkit_2e04669b.mp4';

const STATUS_MESSAGES = [
  'Iniciando ambiente de avaliação...',
  'Preparando banco de questões...',
  'Organizando modelos A, B e C...',
  'Ambiente pronto.',
];

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [started, setStarted] = useState(false);
  const [fading, setFading] = useState(false);
  const [statusIndex, setStatusIndex] = useState(0);
  const finishedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const triggerFinish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setStatusIndex(3);
    setFading(true);
    window.setTimeout(() => onCompleteRef.current(), 600);
  };

  // Garante início mesmo se o vídeo demorar para carregar
  useEffect(() => {
    const fallbackStart = window.setTimeout(() => setStarted(true), 800);
    return () => window.clearTimeout(fallbackStart);
  }, []);

  // Cronômetro só começa após o vídeo iniciar, sincronizando barra e personagem
  useEffect(() => {
    if (!started) return;

    const stepTimer1 = window.setTimeout(() => setStatusIndex(1), 1300);
    const stepTimer2 = window.setTimeout(() => setStatusIndex(2), 2900);
    const stepTimer3 = window.setTimeout(() => setStatusIndex(3), 4400);
    const doneTimer = window.setTimeout(() => triggerFinish(), 5000);

    return () => {
      window.clearTimeout(stepTimer1);
      window.clearTimeout(stepTimer2);
      window.clearTimeout(stepTimer3);
      window.clearTimeout(doneTimer);
    };
  }, [started]);

  const handleSkip = () => {
    triggerFinish();
  };

  return (
    <div
      id="splash-screen"
      className={`no-print fixed inset-0 z-50 bg-black text-white flex flex-col items-center justify-center p-6 transition-opacity duration-600 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="text-center max-w-sm w-full space-y-6">
        {/* Identidade principal da tela de abertura */}
        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center">
            <ShieldCheck className="w-9 h-9 text-amber-400" />
          </div>
          <div className="space-y-1">
            <h1 className="font-display font-bold text-2xl tracking-tight text-white">
              Gerador de Avaliação
            </h1>
            <p className="text-xs font-medium text-amber-400 tracking-wide uppercase">
              Formação de Vigilantes
            </p>
          </div>
        </div>

        {/* Barra de 5s sincronizada com o vídeo sem loop */}
        <div className="space-y-2.5 pt-24 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full pointer-events-none animate-vigia-track"
            style={{ animationPlayState: started ? 'running' : 'paused' }}
          >
            <div className="w-20 h-24 -ml-2">
              <video
                src={WALK_VIDEO_SRC}
                autoPlay
                muted
                playsInline
                preload="auto"
                onPlaying={() => setStarted(true)}
                onEnded={() => triggerFinish()}
                className="w-full h-full object-contain mix-blend-screen"
              />
            </div>
          </div>

          <div className="w-full bg-zinc-900 h-2.5 rounded-full overflow-hidden border border-zinc-800 p-0.5">
            <div
              className="bg-gradient-to-r from-blue-600 via-blue-400 to-amber-400 h-full w-full rounded-full animate-splash-bar"
              style={{ animationPlayState: started ? 'running' : 'paused' }}
            />
          </div>

          <div className="flex justify-between items-center text-[11px] text-zinc-400 font-medium">
            <span id="splash-status-text">{STATUS_MESSAGES[statusIndex]}</span>
            <button
              type="button"
              onClick={handleSkip}
              className="text-amber-400 hover:text-amber-300 font-semibold transition-colors"
            >
              Avançar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
