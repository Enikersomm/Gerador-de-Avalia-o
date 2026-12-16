import type { User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  LIMITS,
  type Dificuldade,
  type ExamConfig,
  type Question,
  type QuestionInput,
  type RenderedExamQuestion,
  type SavedExam,
} from '../types';

function clampString(value: string, max: number): string {
  return value.trim().slice(0, max);
}

function sanitizeQuestionInput(input: QuestionInput) {
  const disciplina = clampString(input.disciplina, LIMITS.DISCIPLINA_MAX) || 'Legislação Aplicada';
  const dificuldade: Dificuldade =
    input.dificuldade === 'Básico' ||
    input.dificuldade === 'Intermediário' ||
    input.dificuldade === 'Avançado'
      ? input.dificuldade
      : 'Intermediário';
  const enunciado = clampString(input.enunciado, LIMITS.ENUNCIADO_MAX);
  const alternativas = input.alternativas
    .map((alt) => clampString(alt, LIMITS.ALTERNATIVA_MAX))
    .filter((alt) => alt.length > 0)
    .slice(0, 5);

  if (enunciado.length < LIMITS.ENUNCIADO_MIN) {
    throw new Error(`O enunciado deve ter pelo menos ${LIMITS.ENUNCIADO_MIN} caracteres.`);
  }
  if (alternativas.length < 4) {
    throw new Error('Preencha pelo menos 4 alternativas (A, B, C e D).');
  }

  const correta = Math.min(Math.max(0, Math.trunc(input.correta)), alternativas.length - 1);
  const justificativa = clampString(input.justificativa || '', LIMITS.JUSTIFICATIVA_MAX);

  return {
    disciplina,
    dificuldade,
    enunciado,
    alternativas,
    correta,
    justificativa,
  };
}

function toDate(value: unknown): Date | null {
  if (value instanceof Timestamp) return value.toDate();
  if (value instanceof Date) return value;
  return null;
}

export async function upsertUserProfile(user: User): Promise<void> {
  const path = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  const displayName = clampString(user.displayName || 'Instrutor', 120) || 'Instrutor';
  const email = clampString(user.email || '', 200);
  if (!email) return;

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        uid: user.uid,
        displayName,
        email,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const existing = snap.data();
      if (existing.displayName !== displayName || existing.email !== email) {
        await updateDoc(ref, {
          displayName,
          email,
          updatedAt: serverTimestamp(),
        });
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeUserQuestions(
  uid: string,
  onData: (questions: Question[]) => void,
  onError: (err: Error) => void,
): () => void {
  const path = 'questions';
  const q = query(collection(db, path), where('ownerId', '==', uid), limit(200));
  return onSnapshot(
    q,
    (snapshot) => {
      const list: Question[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          ownerId: String(d.ownerId || uid),
          disciplina: String(d.disciplina || 'Legislação Aplicada'),
          dificuldade: (d.dificuldade as Dificuldade) || 'Intermediário',
          enunciado: String(d.enunciado || ''),
          alternativas: Array.isArray(d.alternativas) ? d.alternativas.map(String) : [],
          correta: typeof d.correta === 'number' ? d.correta : 0,
          justificativa: String(d.justificativa || ''),
          createdAt: toDate(d.createdAt),
          updatedAt: toDate(d.updatedAt),
        };
      });
      list.sort((a, b) => {
        const ta = a.createdAt ? a.createdAt.getTime() : 0;
        const tb = b.createdAt ? b.createdAt.getTime() : 0;
        return tb - ta;
      });
      onData(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    },
  );
}

export async function createQuestion(uid: string, input: QuestionInput): Promise<string> {
  const sanitized = sanitizeQuestionInput(input);
  const path = 'questions';
  try {
    const docRef = await addDoc(collection(db, path), {
      ownerId: uid,
      ...sanitized,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateQuestion(questionId: string, input: QuestionInput): Promise<void> {
  const sanitized = sanitizeQuestionInput(input);
  const path = `questions/${questionId}`;
  try {
    await updateDoc(doc(db, 'questions', questionId), {
      ...sanitized,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteQuestion(questionId: string): Promise<void> {
  const path = `questions/${questionId}`;
  try {
    await deleteDoc(doc(db, 'questions', questionId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function importStarterBatch(uid: string, items: Question[]): Promise<number> {
  const slice = items.slice(0, 25);
  if (slice.length === 0) return 0;
  const path = 'questions';
  try {
    const batch = writeBatch(db);
    for (const item of slice) {
      const sanitized = sanitizeQuestionInput({
        disciplina: item.disciplina,
        dificuldade: item.dificuldade,
        enunciado: item.enunciado,
        alternativas: item.alternativas,
        correta: item.correta,
        justificativa: item.justificativa,
      });
      const ref = doc(collection(db, path));
      batch.set(ref, {
        ownerId: uid,
        ...sanitized,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
    return slice.length;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveExamToFirestore(
  uid: string,
  config: ExamConfig,
  questions: RenderedExamQuestion[],
): Promise<string> {
  if (questions.length === 0) {
    throw new Error('Gere uma prova com pelo menos 1 questão antes de salvar.');
  }
  const boundedQuestions = questions.slice(0, LIMITS.MAX_QUESTOES_PROVA);
  const examRef = doc(collection(db, 'exams'));
  const examId = examRef.id;
  const path = `exams/${examId}`;

  const escola = clampString(config.escola, LIMITS.ESCOLA_MAX) || 'CENTRO DE FORMAÇÃO DE VIGILANTES';
  const turma = clampString(config.turma, LIMITS.TURMA_MAX) || 'Formação de Vigilantes';
  const instrutor = clampString(config.instrutor, LIMITS.INSTRUTOR_MAX);
  const disciplina = clampString(config.disciplina, LIMITS.DISCIPLINA_MAX) || 'TODAS';
  const modelo = clampString(config.modelo, 60) || 'PROVA TIPO A';

  try {
    const batch = writeBatch(db);
    batch.set(examRef, {
      ownerId: uid,
      escola,
      turma,
      instrutor,
      disciplina,
      modelo,
      embaralhada: Boolean(config.embaralhar),
      incluirCartaoResposta: Boolean(config.incluirCartaoResposta),
      questoesCount: boundedQuestions.length,
      createdAt: serverTimestamp(),
    });

    boundedQuestions.forEach((q, idx) => {
      const itemRef = doc(collection(db, 'exams', examId, 'items'));
      const alternativas = q.alternativas
        .map((a) => clampString(a, LIMITS.ALTERNATIVA_MAX))
        .filter((a) => a.length > 0)
        .slice(0, 5);
      const correta = Math.min(Math.max(0, Math.trunc(q.correta)), alternativas.length - 1);
      batch.set(itemRef, {
        ownerId: uid,
        examId,
        ordem: idx + 1,
        disciplina: clampString(q.disciplina, LIMITS.DISCIPLINA_MAX) || 'Geral',
        enunciado: clampString(q.enunciado, LIMITS.ENUNCIADO_MAX),
        alternativas,
        correta,
        justificativa: clampString(q.justificativa || '', LIMITS.JUSTIFICATIVA_MAX),
      });
    });

    await batch.commit();
    return examId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchSavedExams(uid: string): Promise<SavedExam[]> {
  const path = 'exams';
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(30));
    const snap = await getDocs(q);
    const list: SavedExam[] = snap.docs.map((docSnap) => {
      const d = docSnap.data();
      return {
        id: docSnap.id,
        ownerId: String(d.ownerId || uid),
        escola: String(d.escola || ''),
        turma: String(d.turma || ''),
        instrutor: String(d.instrutor || ''),
        disciplina: String(d.disciplina || 'TODAS'),
        modelo: String(d.modelo || 'PROVA TIPO A'),
        embaralhada: Boolean(d.embaralhada),
        incluirCartaoResposta: Boolean(d.incluirCartaoResposta),
        questoesCount: typeof d.questoesCount === 'number' ? d.questoesCount : 0,
        createdAt: toDate(d.createdAt),
      };
    });
    list.sort((a, b) => {
      const ta = a.createdAt ? a.createdAt.getTime() : 0;
      const tb = b.createdAt ? b.createdAt.getTime() : 0;
      return tb - ta;
    });
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchSavedExamItems(
  uid: string,
  examId: string,
): Promise<RenderedExamQuestion[]> {
  const path = `exams/${examId}/items`;
  try {
    const q = query(collection(db, 'exams', examId, 'items'), where('ownerId', '==', uid), limit(100));
    const snap = await getDocs(q);
    const items: RenderedExamQuestion[] = snap.docs.map((docSnap) => {
      const d = docSnap.data();
      return {
        id: docSnap.id,
        ordem: typeof d.ordem === 'number' ? d.ordem : 1,
        disciplina: String(d.disciplina || ''),
        enunciado: String(d.enunciado || ''),
        alternativas: Array.isArray(d.alternativas) ? d.alternativas.map(String) : [],
        correta: typeof d.correta === 'number' ? d.correta : 0,
        justificativa: String(d.justificativa || ''),
      };
    });
    items.sort((a, b) => a.ordem - b.ordem);
    return items;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function deleteSavedExam(uid: string, examId: string): Promise<void> {
  const path = `exams/${examId}`;
  try {
    const itemsSnap = await getDocs(
      query(collection(db, 'exams', examId, 'items'), where('ownerId', '==', uid), limit(100)),
    );
    const batch = writeBatch(db);
    itemsSnap.docs.forEach((itemDoc) => {
      batch.delete(itemDoc.ref);
    });
    batch.delete(doc(db, 'exams', examId));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
