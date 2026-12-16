import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  User as FirebaseUser,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  Firestore,
  collection,
  deleteDoc,
  doc,
  getDocFromServer,
  getDocs,
  getFirestore,
  initializeFirestore,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import type {
  ClinicalStatus,
  MedicalInstrumentKey,
  TrainingActivity,
} from './data/clubData';

export const CLUB_ID = 'mi-club-fc';
export const ADMIN_EMAIL = 'francojulianrl@gmail.com';

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

function createFirestoreInstance(): Firestore {
  try {
    return initializeFirestore(
      app,
      { experimentalForceLongPolling: true },
      firebaseConfig.firestoreDatabaseId
    );
  } catch {
    return getFirestore(app, firebaseConfig.firestoreDatabaseId);
  }
}

export const db = createFirestoreInstance();
export const auth = getAuth(app);

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

export function isStaffAdminUser(user: FirebaseUser | null): boolean {
  return Boolean(
    user && user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );
}

export async function signInWithGoogleCloud(): Promise<FirebaseUser> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(auth, provider);
  return cred.user;
}

export async function signOutGoogleCloud(): Promise<void> {
  await signOut(auth);
}

export { onAuthStateChanged };
export type { FirebaseUser };

export interface CloudTrainingDoc {
  id: string;
  clubId: string;
  scope: 'group' | 'individual';
  targetPlayerId: number;
  date: string;
  turn: string;
  title: string;
  load: 'Baja' | 'Media' | 'Alta';
  notes: string;
  mediaUrl: string;
  mediaLabel: string;
  activities: TrainingActivity[];
  completed?: boolean;
  completedAt?: string;
  playerGrades?: Record<string, number>;
  completedBy?: Record<string, string>;
  createdByUid: string;
}

export interface CloudMedicalResponseDoc {
  id: string;
  clubId: string;
  playerId: number;
  playerName: string;
  playerNumber: number;
  instrument: MedicalInstrumentKey;
  date: string;
  time: string;
  summaryText: string;
  severity: 'good' | 'warn' | 'alert';
  primaryValue: number;
  metrics: Record<string, number>;
  submittedByUid: string;
}

export interface CloudWorkspaceDoc {
  id: string;
  mode: 'team' | 'solo';
  clubName: string;
  clubCrest: string;
  dtName: string;
  updatedByUid: string;
}

export interface CloudPlayerAccessDoc {
  clubId: string;
  playerId: number;
  playerMode?: 'team' | 'solo';
  name: string;
  number: number;
  posCode: string;
  accessCode: string;
  clinicalStatus: ClinicalStatus;
  photo?: string;
  updatedByUid: string;
}

export interface CloudMessageDoc {
  id: string;
  clubId: string;
  playerId: number;
  sender: string;
  recipients: string;
  subject: string;
  body: string;
  dateLabel: string;
  authorUid: string;
}

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 64);
}

function sanitizeClubId(raw?: string): string {
  const clean = String(raw || CLUB_ID)
    .trim()
    .replace(/[^a-zA-Z0-9_\-]/g, '_')
    .slice(0, 48);
  return clean.length >= 2 ? clean : CLUB_ID;
}

export function subscribeCloudWorkspaces(
  onData: (docs: CloudWorkspaceDoc[]) => void,
  onErr?: (err: Error) => void
): () => void {
  const path = 'workspaces';
  const q = query(
    collection(db, path),
    where('mode', 'in', ['team', 'solo']),
    limit(50)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => d.data() as CloudWorkspaceDoc);
      onData(items);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        if (onErr && wrapped instanceof Error) onErr(wrapped);
      }
    }
  );
}

export async function saveCloudWorkspace(
  user: FirebaseUser,
  ws: {
    id: string;
    mode: 'team' | 'solo';
    clubName: string;
    clubCrest?: string;
    dtName?: string;
  }
): Promise<void> {
  const safeId = sanitizeClubId(ws.id);
  const path = `workspaces/${safeId}`;
  const rawCrest = String(ws.clubCrest || '').trim();
  const cleanCrest =
    rawCrest &&
    rawCrest.length <= 60000 &&
    (/^https?:\/\/.{1,500}$/i.test(rawCrest) ||
      /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(rawCrest))
      ? rawCrest
      : '';
  try {
    await setDoc(doc(db, 'workspaces', safeId), {
      id: safeId,
      mode: ws.mode === 'solo' ? 'solo' : 'team',
      clubName: String(ws.clubName || 'Plantel Principal').trim().slice(0, 64) || 'Plantel Principal',
      clubCrest: cleanCrest,
      dtName: String(ws.dtName || 'Director Técnico').trim().slice(0, 64) || 'Director Técnico',
      updatedByUid: user.uid,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export function subscribeCloudTrainings(
  onData: (docs: CloudTrainingDoc[]) => void,
  onErr?: (err: Error) => void,
  clubId: string = CLUB_ID
): () => void {
  const safeClub = sanitizeClubId(clubId);
  const path = 'trainings';
  const q = query(collection(db, path), where('clubId', '==', safeClub), limit(100));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => d.data() as CloudTrainingDoc);
      items.sort((a, b) => b.date.localeCompare(a.date));
      onData(items);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        if (onErr && wrapped instanceof Error) onErr(wrapped);
      }
    }
  );
}

export function subscribeCloudMedicalResponses(
  user: FirebaseUser,
  onData: (docs: CloudMedicalResponseDoc[]) => void,
  onErr?: (err: Error) => void,
  clubId: string = CLUB_ID
): () => void {
  const safeClub = sanitizeClubId(clubId);
  const path = 'medicalResponses';
  const isAdmin = isStaffAdminUser(user);
  const q = isAdmin
    ? query(collection(db, path), where('clubId', '==', safeClub), limit(200))
    : query(collection(db, path), where('submittedByUid', '==', user.uid), limit(100));

  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => d.data() as CloudMedicalResponseDoc)
        .filter((item) => isAdmin || item.clubId === safeClub);
      items.sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`));
      onData(items);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        if (onErr && wrapped instanceof Error) onErr(wrapped);
      }
    }
  );
}

export function subscribeCloudPlayerAccess(
  onData: (docs: CloudPlayerAccessDoc[]) => void,
  onErr?: (err: Error) => void,
  clubId: string = CLUB_ID
): () => void {
  const safeClub = sanitizeClubId(clubId);
  const path = 'playerAccess';
  const q = query(collection(db, path), where('clubId', '==', safeClub), limit(60));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => d.data() as CloudPlayerAccessDoc);
      onData(items);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        if (onErr && wrapped instanceof Error) onErr(wrapped);
      }
    }
  );
}

const inFlightTrainingWrites = new Map<string, Promise<string>>();

export async function saveCloudTraining(
  user: FirebaseUser,
  input: Omit<CloudTrainingDoc, 'id' | 'clubId' | 'createdByUid'>,
  customId?: string,
  clubId: string = CLUB_ID
): Promise<string> {
  const safeClub = sanitizeClubId(clubId);
  const id = sanitizeId(
    customId || `tr_${Date.now()}_${Math.floor(Math.random() * 1000)}`
  );

  const prevInFlight = inFlightTrainingWrites.get(id);
  const runWrite = async (): Promise<string> => {
    if (prevInFlight) {
      await prevInFlight.catch(() => undefined);
    }

    const path = `trainings/${id}`;
    const rawActs = input.activities?.length
      ? input.activities
      : [
          {
            type: 'Táctico',
            exercise: input.title || 'Sesión programada',
            description: input.notes || 'Trabajo planificado por el cuerpo técnico.',
            load: input.load || 'Media',
            measureType: 'Tiempo',
            measureValue: '20 min',
          },
        ];
    const cleanActivities = rawActs.slice(0, 12).map((a) => {
      const cleanUrl = (a.videoUrl || '').trim().slice(0, 400);
      const rawEx = (a.exercise || '').trim().slice(0, 120);
      return {
        type: (a.type || 'Táctico').trim().slice(0, 40) || 'Táctico',
        exercise: rawEx.length >= 2 ? rawEx : 'Ejercicio',
        description: (a.description || '').trim().slice(0, 300),
        load: (a.load === 'Alta' || a.load === 'Baja' ? a.load : 'Media') as 'Baja' | 'Media' | 'Alta',
        measureType: (a.measureType || 'Tiempo').trim().slice(0, 32) || 'Tiempo',
        measureValue: (a.measureValue || '15 min').trim().slice(0, 60) || '15 min',
        ...(cleanUrl ? { videoUrl: cleanUrl } : {}),
      };
    });

    const safeDate =
      /^\d{4}-\d{2}-\d{2}$/.test(input.date) ? input.date : '2026-12-09';

    const safeGrades: Record<string, number> = {};
    if (input.playerGrades && typeof input.playerGrades === 'object') {
      Object.entries(input.playerGrades).slice(0, 80).forEach(([k, v]) => {
        const n = Number(v);
        if (Number.isFinite(n) && n >= 0 && n <= 7) {
          safeGrades[String(k).slice(0, 16)] = Math.round(n * 10) / 10;
        }
      });
    }

    const safeCompletedBy: Record<string, string> = {};
    if (input.completedBy && typeof input.completedBy === 'object') {
      Object.entries(input.completedBy).slice(0, 80).forEach(([k, v]) => {
        const val = String(v || '').trim().slice(0, 32);
        if (val) {
          safeCompletedBy[String(k).slice(0, 16)] = val;
        }
      });
    }

    const rawTitle = (input.title || '').trim().slice(0, 120);
    const docRef = doc(db, 'trainings', id);
    const mutablePayload = {
      scope: input.scope,
      targetPlayerId:
        input.scope === 'individual'
          ? Math.max(0, Math.min(99999, Math.trunc(Number(input.targetPlayerId) || 0)))
          : 0,
      date: safeDate,
      turn: (input.turn || '').trim().slice(0, 40) || 'Mañana (09:30)',
      title: rawTitle.length >= 2 ? rawTitle : 'Sesión de entrenamiento',
      load: input.load === 'Alta' || input.load === 'Baja' ? input.load : 'Media',
      notes: (input.notes || '').trim().slice(0, 500),
      mediaUrl: (input.mediaUrl || '').trim().slice(0, 300),
      mediaLabel: (input.mediaLabel || '').trim().slice(0, 120),
      activities: cleanActivities,
      completed: Boolean(input.completed),
      completedAt: input.completed ? String(input.completedAt || '').slice(0, 32) : '',
      playerGrades: safeGrades,
      completedBy: safeCompletedBy,
      updatedAt: serverTimestamp(),
    };

    try {
      if (customId) {
        try {
          await updateDoc(docRef, mutablePayload);
          return id;
        } catch (updateErr: unknown) {
          const code = (updateErr as { code?: string })?.code || '';
          if (code !== 'not-found' && code !== 'permission-denied') {
            throw updateErr;
          }
        }
      }
      try {
        await setDoc(docRef, {
          id,
          clubId: safeClub,
          ...mutablePayload,
          createdByUid: user.uid,
          createdAt: serverTimestamp(),
        });
        return id;
      } catch (createErr: unknown) {
        const code = (createErr as { code?: string })?.code || '';
        if (customId && code === 'permission-denied') {
          await updateDoc(docRef, mutablePayload);
          return id;
        }
        throw createErr;
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const promise = runWrite();
  inFlightTrainingWrites.set(id, promise);
  try {
    return await promise;
  } finally {
    if (inFlightTrainingWrites.get(id) === promise) {
      inFlightTrainingWrites.delete(id);
    }
  }
}

export async function updateCloudIndividualCompletion(
  trainingId: string,
  completed: boolean,
  completedAt: string
): Promise<void> {
  const safeId = sanitizeId(trainingId);
  try {
    await updateDoc(doc(db, 'trainings', safeId), {
      completed,
      completedAt: completed ? String(completedAt || '').slice(0, 32) : '',
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    console.warn('No se pudo actualizar estado completado en la nube:', err);
  }
}

export async function updateCloudGroupCompletion(
  trainingId: string,
  playerId: number,
  completedAt: string
): Promise<void> {
  const safeId = sanitizeId(trainingId);
  const safePid = String(Math.trunc(playerId)).slice(0, 16);
  try {
    await updateDoc(doc(db, 'trainings', safeId), {
      [`completedBy.${safePid}`]: String(completedAt || '').slice(0, 32),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    console.warn('No se pudo actualizar completado grupal en la nube:', err);
  }
}

export async function deleteCloudTraining(id: string): Promise<void> {
  const safeId = sanitizeId(id);
  const path = `trainings/${safeId}`;
  try {
    await deleteDoc(doc(db, 'trainings', safeId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function saveCloudMedicalResponse(
  user: FirebaseUser,
  input: Omit<CloudMedicalResponseDoc, 'id' | 'clubId' | 'submittedByUid'>,
  clubId: string = CLUB_ID
): Promise<string> {
  const safeClub = sanitizeClubId(clubId);
  const id = sanitizeId(`mr_${input.instrument}_${input.playerId}_${Date.now()}`);
  const path = `medicalResponses/${id}`;
  try {
    await setDoc(doc(db, 'medicalResponses', id), {
      id,
      clubId: safeClub,
      playerId: Math.trunc(input.playerId),
      playerName: input.playerName.trim().slice(0, 80),
      playerNumber: Math.trunc(input.playerNumber),
      instrument: input.instrument,
      date: input.date.slice(0, 10),
      time: input.time.slice(0, 10),
      summaryText: input.summaryText.trim().slice(0, 240),
      severity: input.severity,
      primaryValue: Number(input.primaryValue),
      metrics: input.metrics,
      submittedByUid: user.uid,
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

async function prepareCloudAvatarPhoto(rawPhoto?: string): Promise<string> {
  if (!rawPhoto || typeof rawPhoto !== 'string') return '';
  const trimmed = rawPhoto.trim();
  if (!trimmed || trimmed.startsWith('data:image/svg+xml')) return '';
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed.length <= 500 ? trimmed : '';
  }
  if (!/^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) {
    return '';
  }
  if (trimmed.length <= 55000) return trimmed;

  if (typeof document === 'undefined' || typeof Image === 'undefined') return '';
  try {
    const compacted = await new Promise<string>((resolve) => {
      const img = new Image();
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve('');
        const minSide = Math.min(img.width, img.height);
        ctx.drawImage(
          img,
          (img.width - minSide) / 2,
          (img.height - minSide) / 2,
          minSide,
          minSide,
          0,
          0,
          size,
          size
        );
        let out = canvas.toDataURL('image/jpeg', 0.72);
        if (out.length > 55000) {
          out = canvas.toDataURL('image/jpeg', 0.52);
        }
        resolve(out.length <= 58000 ? out : '');
      };
      img.onerror = () => resolve('');
      img.src = trimmed;
    });
    return compacted;
  } catch {
    return '';
  }
}

export async function saveCloudPlayerAccessCode(
  user: FirebaseUser,
  player: {
    id: number;
    name: string;
    number: number;
    posCode: string;
    clinicalStatus: ClinicalStatus;
    photo?: string;
    playerMode?: 'team' | 'solo';
  },
  accessCode: string,
  clubId: string = CLUB_ID
): Promise<void> {
  const safeClub = sanitizeClubId(clubId);
  const docId = sanitizeId(safeClub === CLUB_ID ? `p_${player.id}` : `${safeClub}_p_${player.id}`);
  const path = `playerAccess/${docId}`;
  const cleanCode = accessCode.trim().replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 24) || '1902';
  const cleanPhoto = await prepareCloudAvatarPhoto(player.photo);
  try {
    await setDoc(doc(db, 'playerAccess', docId), {
      clubId: safeClub,
      playerId: Math.trunc(player.id),
      playerMode: player.playerMode === 'solo' || safeClub === 'solo-players' ? 'solo' : 'team',
      name: player.name.trim().slice(0, 80),
      number: Math.trunc(player.number),
      posCode: player.posCode.trim().slice(0, 16),
      accessCode: cleanCode,
      clinicalStatus: player.clinicalStatus,
      photo: cleanPhoto,
      updatedByUid: user.uid,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export function subscribeCloudMessages(
  user: FirebaseUser,
  onData: (docs: CloudMessageDoc[]) => void,
  onErr?: (err: Error) => void,
  clubId: string = CLUB_ID
): () => void {
  const safeClub = sanitizeClubId(clubId);
  const path = 'clubMessages';
  const isAdmin = isStaffAdminUser(user);
  const q = isAdmin
    ? query(collection(db, path), where('clubId', '==', safeClub), limit(150))
    : query(collection(db, path), where('authorUid', '==', user.uid), limit(100));

  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => d.data() as CloudMessageDoc)
        .filter((item) => isAdmin || item.clubId === safeClub);
      onData(items);
    },
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        if (onErr && wrapped instanceof Error) onErr(wrapped);
      }
    }
  );
}

export async function saveCloudMessage(
  user: FirebaseUser,
  input: Omit<CloudMessageDoc, 'id' | 'clubId' | 'authorUid'>,
  customId?: string,
  clubId: string = CLUB_ID
): Promise<string> {
  const safeClub = sanitizeClubId(clubId);
  const id = sanitizeId(
    customId || `cm_${input.playerId}_${Date.now()}_${Math.floor(Math.random() * 1000)}`
  );
  const path = `clubMessages/${id}`;
  const cleanStr = (v: string, max: number, fallback: string) => {
    const trimmed = (v || '').trim().slice(0, max);
    return trimmed.length >= 2 ? trimmed : fallback;
  };
  try {
    await setDoc(doc(db, 'clubMessages', id), {
      id,
      clubId: safeClub,
      playerId: Math.max(0, Math.min(99999, Math.trunc(input.playerId || 0))),
      sender: cleanStr(input.sender, 80, 'Jugador'),
      recipients: cleanStr(input.recipients, 80, 'Cuerpo Técnico'),
      subject: cleanStr(input.subject, 140, 'Mensaje'),
      body: cleanStr(input.body, 600, 'Mensaje'),
      dateLabel: cleanStr(input.dateLabel, 32, 'Hoy'),
      authorUid: user.uid,
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function wipeCloudDatabase(
  user: FirebaseUser,
  clubId: string = CLUB_ID
): Promise<number> {
  if (!isStaffAdminUser(user)) {
    throw new Error('Solo el Administrador DT autorizado puede vaciar la nube.');
  }
  const safeClub = sanitizeClubId(clubId);
  const collections = ['trainings', 'medicalResponses', 'playerAccess', 'clubMessages'] as const;
  let deletedCount = 0;
  for (const colName of collections) {
    try {
      const snap = await getDocs(
        query(collection(db, colName), where('clubId', '==', safeClub))
      );
      for (const docSnap of snap.docs) {
        await deleteDoc(docSnap.ref);
        deletedCount += 1;
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, colName);
    }
  }
  return deletedCount;
}
