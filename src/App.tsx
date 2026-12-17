import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { AlertCircle, ShieldCheck, X } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ExamGeneratorTab } from './components/ExamGeneratorTab';
import { LoginScreen } from './components/LoginScreen';
import { OfflineIndicator } from './components/OfflineIndicator';
import { QuestionBankTab } from './components/QuestionBankTab';
import { QuestionFormTab } from './components/QuestionFormTab';
import { SavedExamsTab } from './components/SavedExamsTab';
import { SplashScreen } from './components/SplashScreen';
import { TopBar } from './components/TopBar';
import { STARTER_QUESTIONS } from './data/starterQuestions';
import { auth, googleProvider } from './firebase';
import {
  createQuestion,
  deleteQuestion,
  deleteSavedExam,
  fetchSavedExamItems,
  fetchSavedExams,
  importStarterBatch,
  saveExamToFirestore,
  subscribeUserQuestions,
  updateQuestion,
  upsertUserProfile,
} from './services/firestoreService';
import { generateMissingQuestionsWithAI } from './services/geminiQuestionService';
import {
  DEFAULT_DISCIPLINAS_SELECIONADAS,
  DISCIPLINAS,
  type ExamConfig,
  type ExamVersion,
  type Question,
  type QuestionInput,
  type SavedExam,
  type TabId,
  type TipoGeracao,
} from './types';
import {
  buildExamKit,
  buildExamKitFromSelected,
  selectBaseQuestions,
} from './utils/examGenerator';

const LOGO_STORAGE_KEY = 'vigilante_provas_logo_escola';

function readStoredLogo(): string | undefined {
  try {
    const val = window.localStorage.getItem(LOGO_STORAGE_KEY);
    return val || undefined;
  } catch {
    return undefined;
  }
}

const DEFAULT_CONFIG: ExamConfig = {
  escola: 'FAITH - FORMAÇÃO DE VIGILANTES',
  turma: 'Formação de Vigilante (CFVG) - Turma 01/2026',
  instrutor: '',
  logoDataUrl: undefined,
  disciplinasSelecionadas: DEFAULT_DISCIPLINAS_SELECIONADAS,
  formatoProva: 20,
  tipoGeracao: 'KIT_ABC',
  disciplina: 'Grade Oficial (4 matérias)',
  qtd: 20,
  qtdAlunos: 15,
  modelo: 'KIT A, B e C',
  embaralhar: true,
  incluirGabarito: true,
  incluirCartaoResposta: false,
  incluirJustificativaNoGabarito: false,
};

function AppContent() {
  const [splashDone, setSplashDone] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>('gerar');
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);

  const [localQuestions, setLocalQuestions] = useState<Question[]>(STARTER_QUESTIONS);
  const [cloudQuestions, setCloudQuestions] = useState<Question[]>([]);
  const [loadingCloudQuestions, setLoadingCloudQuestions] = useState(false);
  const [cloudError, setCloudError] = useState<Error | null>(null);

  const [savedExams, setSavedExams] = useState<SavedExam[]>([]);
  const [loadingExams, setLoadingExams] = useState(false);

  const [config, setConfig] = useState<ExamConfig>(() => ({
    ...DEFAULT_CONFIG,
    logoDataUrl: readStoredLogo(),
  }));
  const [versions, setVersions] = useState<ExamVersion[]>(() => {
    return buildExamKit(STARTER_QUESTIONS, DEFAULT_CONFIG).versions;
  });

  useEffect(() => {
    try {
      if (config.logoDataUrl) {
        window.localStorage.setItem(LOGO_STORAGE_KEY, config.logoDataUrl);
      } else {
        window.localStorage.removeItem(LOGO_STORAGE_KEY);
      }
    } catch {
      // Ignora erro de cota do localStorage sem travar a aplicação
    }
  }, [config.logoDataUrl]);
  const [generationWarning, setGenerationWarning] = useState<string | null>(null);
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);
  const [isGeneratingExam, setIsGeneratingExam] = useState(false);
  const [isSavingExam, setIsSavingExam] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);
  const [bannerError, setBannerError] = useState<string | null>(null);

  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [isImportingStarters, setIsImportingStarters] = useState(false);

  if (cloudError) {
    throw cloudError;
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser) {
        if (currentUser.displayName) {
          setConfig((prev) =>
            prev.instrutor.trim() === ''
              ? { ...prev, instrutor: currentUser.displayName || '' }
              : prev,
          );
        }
        try {
          await upsertUserProfile(currentUser);
        } catch (err) {
          setBannerError(
            err instanceof Error ? err.message : 'Não foi possível sincronizar seu perfil.',
          );
        }
      } else {
        setCloudQuestions([]);
        setSavedExams([]);
        setConfig((prev) => ({ ...prev, instrutor: '' }));
      }
    });
    return unsubscribe;
  }, []);

  const uid = user?.uid;

  useEffect(() => {
    if (!authReady || !uid) {
      setLoadingCloudQuestions(false);
      return;
    }

    setLoadingCloudQuestions(true);
    const unsubscribe = subscribeUserQuestions(
      uid,
      (list) => {
        setCloudQuestions(list);
        setLoadingCloudQuestions(false);
      },
      (err) => {
        setLoadingCloudQuestions(false);
        setCloudError(err);
      },
    );

    return unsubscribe;
  }, [authReady, uid]);

  useEffect(() => {
    if (!authReady || !uid) return;
    let active = true;
    setLoadingExams(true);
    fetchSavedExams(uid)
      .then((list) => {
        if (active) setSavedExams(list);
      })
      .catch((err) => {
        if (active) {
          setCloudError(err instanceof Error ? err : new Error(String(err)));
        }
      })
      .finally(() => {
        if (active) setLoadingExams(false);
      });
    return () => {
      active = false;
    };
  }, [authReady, uid]);

  const effectiveQuestions = useMemo(() => {
    if (!uid || cloudQuestions.length === 0) {
      return localQuestions;
    }
    const cloudStatements = new Set(
      cloudQuestions.map((q) => q.enunciado.trim().toLowerCase()),
    );
    const remainingLocal = localQuestions.filter(
      (q) => !cloudStatements.has(q.enunciado.trim().toLowerCase()),
    );
    return [...cloudQuestions, ...remainingLocal];
  }, [uid, cloudQuestions, localQuestions]);

  const canImportStarters = useMemo(() => {
    if (!uid) return false;
    const cloudStatements = new Set(
      cloudQuestions.map((q) => q.enunciado.trim().toLowerCase()),
    );
    return STARTER_QUESTIONS.some(
      (q) => !cloudStatements.has(q.enunciado.trim().toLowerCase()),
    );
  }, [uid, cloudQuestions]);

  const handleSignIn = async () => {
    setBannerError(null);
    setAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      if (code === 'auth/unauthorized-domain') {
        setBannerError(
          `Domínio não autorizado no Firebase Auth. Adicione "${window.location.hostname}" em Authentication > Settings > Authorized domains no projeto gerador-de-provas-2654b.`,
        );
      } else if (code === 'auth/operation-not-allowed') {
        setBannerError(
          'Login com Google não está ativado no Firebase Console. Ative o provedor Google em Authentication > Sign-in method.',
        );
      } else {
        setBannerError(
          err instanceof Error
            ? `Não foi possível entrar com Google: ${err.message}`
            : 'Não foi possível concluir o login com Google.',
        );
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    setBannerError(null);
    setAuthBusy(true);
    try {
      await signOut(auth);
      setActiveTab('gerar');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleGenerateExam = async () => {
    setSaveFeedback(null);
    setBannerError(null);
    setAiFeedback(null);

    const selection = selectBaseQuestions(effectiveQuestions, config);
    if (selection.orderedDisciplinas.length === 0) {
      setVersions([]);
      setGenerationWarning(selection.warning);
      return;
    }

    if (selection.missingCount === 0) {
      const result = buildExamKitFromSelected(selection.selected, config, null);
      setVersions(result.versions);
      setGenerationWarning(result.warning);
      return;
    }

    setIsGeneratingExam(true);
    try {
      const selectedDiscSet = new Set(selection.orderedDisciplinas);
      const excludeStatements = effectiveQuestions
        .filter((q) => selectedDiscSet.has(q.disciplina))
        .map((q) => q.enunciado)
        .slice(0, 60);

      const generatedInputs = await generateMissingQuestionsWithAI({
        disciplinas: selection.orderedDisciplinas,
        count: selection.missingCount,
        excludeStatements,
      });

      const existingKeys = new Set(
        selection.selected.map((q) => q.enunciado.trim().toLowerCase()),
      );
      const now = Date.now();
      const generatedQuestions: Question[] = [];

      generatedInputs.forEach((input, idx) => {
        const key = input.enunciado.trim().toLowerCase();
        if (existingKeys.has(key)) return;
        existingKeys.add(key);
        generatedQuestions.push({
          id: `ai-${now}-${idx}`,
          ownerId: uid || 'local',
          ...input,
          isStarter: false,
        });
      });

      if (generatedQuestions.length > 0) {
        if (uid) {
          try {
            await importStarterBatch(uid, generatedQuestions);
          } catch {
            setLocalQuestions((prev) => [...generatedQuestions, ...prev]);
          }
        } else {
          setLocalQuestions((prev) => [...generatedQuestions, ...prev]);
        }
      }

      const combined = [...selection.selected, ...generatedQuestions].slice(
        0,
        selection.targetCount,
      );
      const finalWarning =
        combined.length < selection.targetCount
          ? `Foram reunidas ${combined.length} de ${selection.targetCount} questões após a geração automática.`
          : null;

      const result = buildExamKitFromSelected(combined, config, finalWarning);
      setVersions(result.versions);
      setGenerationWarning(result.warning);
      setAiFeedback(
        `${generatedQuestions.length} ${
          generatedQuestions.length === 1
            ? 'questão inédita gerada'
            : 'questões inéditas geradas'
        } automaticamente com Gemini (Lei 14.967/24, Decreto 13.012/26 e Portaria 22/2026 PF) para completar a prova de ${selection.targetCount} questões.`,
      );
    } catch (err) {
      setBannerError(
        err instanceof Error
          ? err.message
          : 'Não foi possível completar a prova com questões geradas pela API Gemini.',
      );
    } finally {
      setIsGeneratingExam(false);
    }
  };

  const handleSaveExam = async () => {
    if (!uid) {
      await handleSignIn();
      return;
    }
    if (versions.length === 0) return;
    setBannerError(null);
    setSaveFeedback(null);
    setIsSavingExam(true);
    try {
      for (const version of versions) {
        await saveExamToFirestore(
          uid,
          { ...config, modelo: version.modelo },
          version.questions,
        );
      }
      const updated = await fetchSavedExams(uid);
      setSavedExams(updated);
      setSaveFeedback(
        versions.length > 1
          ? 'Kit completo (Provas A, B e C) salvo no seu histórico na nuvem.'
          : 'Prova e gabarito oficial salvos no seu histórico na nuvem.',
      );
    } catch (err) {
      setBannerError(
        err instanceof Error ? err.message : 'Erro ao salvar a prova no histórico.',
      );
    } finally {
      setIsSavingExam(false);
    }
  };

  const handleSubmitQuestion = async (input: QuestionInput, editingId?: string) => {
    setBannerError(null);
    if (uid) {
      if (editingId && !editingQuestion?.isStarter) {
        await updateQuestion(editingId, input);
      } else {
        await createQuestion(uid, input);
      }
      setEditingQuestion(null);
    } else {
      if (editingId) {
        setLocalQuestions((prev) =>
          prev.map((q) =>
            q.id === editingId
              ? {
                  ...q,
                  ...input,
                  isStarter: false,
                }
              : q,
          ),
        );
        setEditingQuestion(null);
      } else {
        const created: Question = {
          id: `local-${Date.now()}`,
          ownerId: 'local',
          ...input,
          isStarter: false,
        };
        setLocalQuestions((prev) => [created, ...prev]);
      }
    }
  };

  const handleDeleteQuestion = async (q: Question) => {
    setBannerError(null);
    if (uid && !q.isStarter) {
      await deleteQuestion(q.id);
    } else {
      setLocalQuestions((prev) => prev.filter((item) => item.id !== q.id));
    }
  };

  const handleImportStarters = async () => {
    if (!uid) return;
    setBannerError(null);
    setIsImportingStarters(true);
    try {
      const existingStatements = new Set(
        cloudQuestions.map((q) => q.enunciado.trim().toLowerCase()),
      );
      const remaining = STARTER_QUESTIONS.filter(
        (q) => !existingStatements.has(q.enunciado.trim().toLowerCase()),
      );
      if (remaining.length > 0) {
        await importStarterBatch(uid, remaining.slice(0, 25));
      }
    } catch (err) {
      setBannerError(
        err instanceof Error ? err.message : 'Não foi possível importar as questões modelo.',
      );
    } finally {
      setIsImportingStarters(false);
    }
  };

  const handleLoadSavedExam = async (exam: SavedExam) => {
    if (!uid) return;
    setBannerError(null);
    const items = await fetchSavedExamItems(uid, exam.id);
    const tipoGeracao: TipoGeracao =
      exam.modelo === 'PROVA TIPO A' ||
      exam.modelo === 'PROVA TIPO B' ||
      exam.modelo === 'PROVA TIPO C' ||
      exam.modelo === 'RETESTE / RECUPERAÇÃO'
        ? exam.modelo
        : 'PROVA TIPO A';

    const uniqueDisciplinas = Array.from(
      new Set(items.map((item) => item.disciplina).filter(Boolean)),
    );
    const disciplinasSelecionadas =
      uniqueDisciplinas.length > 0
        ? uniqueDisciplinas
        : DISCIPLINAS.includes(exam.disciplina as (typeof DISCIPLINAS)[number])
          ? [exam.disciplina]
          : DEFAULT_DISCIPLINAS_SELECIONADAS;

    setConfig((prev) => ({
      ...prev,
      escola: exam.escola,
      turma: exam.turma,
      instrutor: exam.instrutor,
      disciplinasSelecionadas,
      formatoProva: (items.length || exam.questoesCount) <= 10 ? 10 : 20,
      tipoGeracao,
      disciplina: exam.disciplina,
      qtd: items.length || exam.questoesCount,
      modelo: exam.modelo,
      embaralhar: exam.embaralhada,
      incluirCartaoResposta: exam.incluirCartaoResposta,
    }));
    setVersions([{ modelo: exam.modelo, questions: items }]);
    setGenerationWarning(null);
    setAiFeedback(null);
    setSaveFeedback(null);
    setActiveTab('gerar');
  };

  const handleDeleteSavedExam = async (examId: string) => {
    if (!uid) return;
    setBannerError(null);
    await deleteSavedExam(uid, examId);
    setSavedExams((prev) => prev.filter((e) => e.id !== examId));
  };

  if (!splashDone) {
    return <SplashScreen onComplete={() => setSplashDone(true)} />;
  }

  if (!authReady) {
    return (
      <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center gap-3 p-6">
        <ShieldCheck className="w-7 h-7 text-amber-400" />
        <p className="text-sm font-medium text-neutral-300">Carregando sistema...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <LoginScreen
        onSignIn={handleSignIn}
        authBusy={authBusy}
        errorMessage={bannerError}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <TopBar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          if (tab !== 'cadastrar') setEditingQuestion(null);
        }}
        questionCount={effectiveQuestions.length}
        savedExamsCount={savedExams.length}
        user={user}
        authReady={authReady}
        authBusy={authBusy}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 print:p-0 print:max-w-none">
        {bannerError && (
          <div
            role="alert"
            className="no-print mb-5 bg-red-50 border border-red-200 text-red-900 rounded-xl px-4 py-3 text-xs font-medium flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2 min-w-0">
              <AlertCircle className="w-4 h-4 text-red-700 shrink-0" />
              <span className="truncate">{bannerError}</span>
            </div>
            <button
              type="button"
              onClick={() => setBannerError(null)}
              aria-label="Fechar aviso"
              className="text-red-700 hover:text-red-900 p-1 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {activeTab === 'gerar' && (
          <ExamGeneratorTab
            config={config}
            onChangeConfig={setConfig}
            questionPool={effectiveQuestions}
            versions={versions}
            generationWarning={generationWarning}
            aiFeedback={aiFeedback}
            isGeneratingExam={isGeneratingExam}
            onGenerateExam={handleGenerateExam}
            onSaveExam={handleSaveExam}
            isSavingExam={isSavingExam}
            saveFeedback={saveFeedback}
            isSignedIn={Boolean(uid)}
            onRequestSignIn={handleSignIn}
          />
        )}

        {activeTab === 'cadastrar' && (
          <QuestionFormTab
            editingQuestion={editingQuestion}
            onCancelEdit={() => {
              setEditingQuestion(null);
              setActiveTab('banco');
            }}
            onSubmitQuestion={handleSubmitQuestion}
            isSignedIn={Boolean(uid)}
          />
        )}

        {activeTab === 'banco' && (
          <QuestionBankTab
            questions={effectiveQuestions}
            isSignedIn={Boolean(uid)}
            loadingCloud={loadingCloudQuestions}
            onEditQuestion={(q) => {
              setEditingQuestion(q);
              setActiveTab('cadastrar');
            }}
            onDeleteQuestion={handleDeleteQuestion}
            onGoToCreate={() => {
              setEditingQuestion(null);
              setActiveTab('cadastrar');
            }}
            onImportStarters={handleImportStarters}
            isImportingStarters={isImportingStarters}
            hasCloudQuestions={cloudQuestions.length > 0}
            canImportStarters={canImportStarters}
          />
        )}

        {activeTab === 'historico' && (
          <SavedExamsTab
            exams={savedExams}
            loading={loadingExams}
            isSignedIn={Boolean(uid)}
            onSignIn={handleSignIn}
            onLoadExam={handleLoadSavedExam}
            onDeleteExam={handleDeleteSavedExam}
            onGoToGenerator={() => setActiveTab('gerar')}
          />
        )}
      </main>
      <OfflineIndicator />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
