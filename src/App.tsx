import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Cloud,
  CloudOff,
  Copy,
  Dumbbell,
  HeartPulse,
  KeyRound,
  LogOut,
  Mail,
  Monitor,
  Play,
  Shield,
  Smartphone,
  Trash2,
  User,
  X,
} from 'lucide-react';
import {
  ClubMessage,
  ClubState,
  DT_STORAGE_KEY,
  HooperEntry,
  MEDICAL_INSTRUMENTS,
  MedicalInstrumentKey,
  Player,
  PlayerTabKey,
  RestqEntry,
  SrpeEntry,
  TODAY,
  TqrEntry,
  TrainingSession,
  createBlankPlayerTemplate,
  formatShortDateEs,
  getPosObj,
  getScheduledTestsForDate,
  hasPlayerAnsweredTestOnDate,
  loadClubState,
  mapRawDtStateToClubState,
  saveClubState,
} from './data/clubData';
import {
  CloudMedicalResponseDoc,
  CloudMessageDoc,
  CloudPlayerAccessDoc,
  CloudTrainingDoc,
  FirebaseUser,
  auth,
  isStaffAdminUser,
  onAuthStateChanged,
  saveCloudMedicalResponse,
  saveCloudMessage,
  saveCloudPlayerAccessCode,
  saveCloudTraining,
  signInWithGoogleCloud,
  signOutGoogleCloud,
  subscribeCloudMedicalResponses,
  subscribeCloudMessages,
  subscribeCloudPlayerAccess,
  subscribeCloudTrainings,
  wipeCloudDatabase,
} from './firebase';
import { FutbolInLogo } from './components/FutbolInLogo';
import { KinesiologoSignature } from './components/KinesiologoSignature';
import { MobilePlayerApp } from './components/MobilePlayerApp';
import { MobileCoachMatchApp } from './components/MobileCoachMatchApp';
import { MedicalSubmissionPayload } from './components/MedicalTestSheet';
import { SplashOverlay } from './components/SplashOverlay';
import { PlayerLoginScreen } from './components/PlayerLoginScreen';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { SavedPlayedMatchRecord } from './utils/liveMatchEngine';

const TAB_GUIDE: {
  key: PlayerTabKey;
  title: string;
  subtitle: string;
  mode: 'Interactivo' | 'Visualización';
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    key: 'overview',
    title: 'Vista General',
    subtitle: 'Radar octagonal, mapa de 16 posiciones, roles CP/SP y atributos',
    mode: 'Visualización',
    icon: User,
  },
  {
    key: 'training',
    title: 'Entrenamientos',
    subtitle: 'Agenda semanal táctil, sesiones grupales e individuales',
    mode: 'Visualización',
    icon: Dumbbell,
  },
  {
    key: 'tests',
    title: 'Área Médica y Tests',
    subtitle: 'Cuestionarios Hooper, TQR, s-RPE y RESTQ-36 + kinesiología',
    mode: 'Interactivo',
    icon: HeartPulse,
  },
  {
    key: 'nextmatch',
    title: 'Próximo Partido',
    subtitle: 'Pizarra vertical CP/SP resaltando tu posición y convocatoria',
    mode: 'Visualización',
    icon: Shield,
  },
  {
    key: 'messages',
    title: 'Mensajes',
    subtitle: 'Envía y responde mensajes directos con el DT y cuerpo técnico',
    mode: 'Interactivo',
    icon: Mail,
  },
  {
    key: 'performance',
    title: 'Rendimiento',
    subtitle: 'Nota promedio DT, métricas por torneo/posición y videoanálisis',
    mode: 'Visualización',
    icon: BarChart3,
  },
];

export default function App() {
  const initialUrlMode = useMemo<'jugador' | 'dt' | null>(() => {
    if (typeof window === 'undefined') return null;
    const m = new URLSearchParams(window.location.search).get('modo')?.toLowerCase();
    if (m === 'jugador' || m === 'player' || m === 'app') return 'jugador';
    if (m === 'dt' || m === 'coach') return 'dt';
    return null;
  }, []);

  const [localClubState, setLocalClubState] = useState<ClubState>(() => loadClubState());
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [splashRunKey, setSplashRunKey] = useState<number>(1);
  const [desktopMode, setDesktopMode] = useState<'dt' | 'mobile'>(
    initialUrlMode === 'jugador' ? 'mobile' : 'dt'
  );
  const [mobileDtMode, setMobileDtMode] = useState<boolean>(initialUrlMode === 'dt');
  const [phoneDrawerOpen, setPhoneDrawerOpen] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  const dtIframeRef = useRef<HTMLIFrameElement | null>(null);
  const syncedTrainingIdsRef = useRef<Set<string>>(new Set());
  const syncedAccessMapRef = useRef<Map<number, string>>(new Map());

  // Firebase Auth & Real-time Cloud Sync State
  const [authReady, setAuthReady] = useState<boolean>(false);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [cloudConnecting, setCloudConnecting] = useState<boolean>(false);
  const [wipeModalOpen, setWipeModalOpen] = useState<boolean>(false);
  const [wipingCloud, setWipingCloud] = useState<boolean>(false);
  const [cloudTrainings, setCloudTrainings] = useState<CloudTrainingDoc[]>([]);
  const [cloudMedicalResponses, setCloudMedicalResponses] = useState<CloudMedicalResponseDoc[]>([]);
  const [cloudPlayerAccess, setCloudPlayerAccess] = useState<CloudPlayerAccessDoc[]>([]);
  const [cloudMessages, setCloudMessages] = useState<CloudMessageDoc[]>([]);

  // Player Mobile Session State
  const [loggedInPlayerId, setLoggedInPlayerId] = useState<number | null>(null);
  const [loginPrefill, setLoginPrefill] = useState<{
    name: string;
    code: string;
    nonce: number;
  } | null>(null);
  const [activeTab, setActiveTab] = useState<PlayerTabKey>('overview');
  const [selectedDate, setSelectedDate] = useState<string>(TODAY);
  const [activeTestModal, setActiveTestModal] = useState<{
    instrument: MedicalInstrumentKey;
    dateIso: string;
  } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    saveClubState(localClubState);
  }, [localClubState]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setFirebaseUser(u);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3600);
  }, []);

  const isAdmin = isStaffAdminUser(firebaseUser);
  const cloudEmail = firebaseUser?.email || null;

  // Push cloud medical responses directly into the embedded original DT page whenever they arrive!
  const pushMedicalResponsesToDtIframe = useCallback(
    (responses: CloudMedicalResponseDoc[], notifyToast?: string) => {
      const win = dtIframeRef.current?.contentWindow;
      if (!win || responses.length === 0) return;
      try {
        win.postMessage(
          {
            type: 'FI_MOBILE_MEDICAL_BATCH',
            responses,
            notifyToast,
          },
          window.location.origin
        );
      } catch {
        // ignore iframe not ready
      }
    },
    []
  );

  const pushMessagesToDtIframe = useCallback((docs: CloudMessageDoc[]) => {
    const win = dtIframeRef.current?.contentWindow;
    if (!win || docs.length === 0) return;
    try {
      win.postMessage(
        {
          type: 'FI_MOBILE_MESSAGES_BATCH',
          messages: docs,
        },
        window.location.origin
      );
    } catch {
      // ignore iframe not ready
    }
  }, []);

  // Subscribe to Firestore real-time collections when user is signed into Google Cloud
  useEffect(() => {
    if (!authReady || !firebaseUser || !firebaseUser.emailVerified) {
      setCloudTrainings([]);
      setCloudMedicalResponses([]);
      setCloudPlayerAccess([]);
      setCloudMessages([]);
      return;
    }

    const unsubTrainings = subscribeCloudTrainings(
      (docs) => {
        docs.forEach((d) => syncedTrainingIdsRef.current.add(d.id));
        setCloudTrainings(docs);
      },
      () => showToast('No se pudieron sincronizar los entrenamientos en la nube')
    );

    const unsubMedical = subscribeCloudMedicalResponses(
      firebaseUser,
      (docs) => {
        setCloudMedicalResponses(docs);
        pushMedicalResponsesToDtIframe(docs);
      },
      () => showToast('No se pudieron sincronizar las encuestas médicas')
    );

    const unsubAccess = subscribeCloudPlayerAccess(
      (docs) => {
        docs.forEach((d) => syncedAccessMapRef.current.set(d.playerId, d.accessCode));
        setCloudPlayerAccess(docs);
      },
      () => {
        // optional roster access overrides
      }
    );

    const unsubMessages = subscribeCloudMessages(
      firebaseUser,
      (docs) => {
        setCloudMessages(docs);
        pushMessagesToDtIframe(docs);
      },
      () => {
        // optional cloud message sync
      }
    );

    return () => {
      unsubTrainings();
      unsubMedical();
      unsubAccess();
      unsubMessages();
    };
  }, [authReady, firebaseUser, showToast, pushMedicalResponsesToDtIframe, pushMessagesToDtIframe]);

  // Listen for live state updates coming FROM the user's original DT web page (/dt-suite/index.html)
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'FI_DT_STATE_SYNC' && data.state) {
        setLocalClubState((prev) => {
          const mapped = mapRawDtStateToClubState(data.state as Record<string, unknown>, prev);

          // If DT is connected to Firebase Cloud as Admin, push any newly created trainings or updated codes to Firestore!
          if (firebaseUser && isStaffAdminUser(firebaseUser)) {
            mapped.groupTrainings.forEach((gt) => {
              const safeId = `dt_g_${gt.id}`.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 64);
              if (!syncedTrainingIdsRef.current.has(safeId) && !gt.id.startsWith('gt_')) {
                syncedTrainingIdsRef.current.add(safeId);
                void saveCloudTraining(
                  firebaseUser,
                  {
                    scope: 'group',
                    targetPlayerId: 0,
                    date: gt.date,
                    turn: gt.turn,
                    title: gt.title,
                    load: gt.load === 'Alta' || gt.load === 'Baja' ? gt.load : 'Media',
                    notes: gt.notes || '',
                    mediaUrl: gt.media?.url || '',
                    mediaLabel: gt.media?.label || '',
                    activities: gt.activities || [],
                  },
                  safeId
                ).catch(() => {
                  syncedTrainingIdsRef.current.delete(safeId);
                });
              }
            });

            mapped.squad.forEach((p) => {
              p.individualTrainings.forEach((it) => {
                const safeId = `dt_i_${p.id}_${it.id}`
                  .replace(/[^a-zA-Z0-9_\-]/g, '_')
                  .slice(0, 64);
                if (!syncedTrainingIdsRef.current.has(safeId) && !it.id.startsWith('ind_')) {
                  syncedTrainingIdsRef.current.add(safeId);
                  void saveCloudTraining(
                    firebaseUser,
                    {
                      scope: 'individual',
                      targetPlayerId: p.id,
                      date: it.date,
                      turn: it.turn,
                      title: it.title,
                      load: it.load === 'Alta' || it.load === 'Baja' ? it.load : 'Media',
                      notes: it.notes || '',
                      mediaUrl: it.media?.url || '',
                      mediaLabel: it.media?.label || '',
                      activities: it.activities || [],
                    },
                    safeId
                  ).catch(() => {
                    syncedTrainingIdsRef.current.delete(safeId);
                  });
                }
              });

              const syncSig = `${p.name}|${p.number}|${p.posCode}|${p.accessCode || '1902'}|${p.clinicalStatus}`;
              const prevSig = syncedAccessMapRef.current.get(p.id);
              if (prevSig !== syncSig) {
                syncedAccessMapRef.current.set(p.id, syncSig);
                void saveCloudPlayerAccessCode(firebaseUser, p, p.accessCode || '1902').catch(() => {
                  syncedAccessMapRef.current.delete(p.id);
                });
              }
            });
          }

          return mapped;
        });
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [firebaseUser]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Merge Live DT Page State + Real-Time Firestore Cloud Data seamlessly for the Mobile Player App
  const clubState: ClubState = useMemo(() => {
    const accessByPlayerId = new Map<number, CloudPlayerAccessDoc>();
    cloudPlayerAccess.forEach((doc) => accessByPlayerId.set(doc.playerId, doc));

    const cloudGroupSessions: TrainingSession[] = cloudTrainings
      .filter((t) => t.scope === 'group')
      .map((t) => ({
        id: t.id,
        date: t.date,
        turn: t.turn,
        title: t.title,
        load: t.load,
        notes: t.notes,
        media: t.mediaUrl
          ? { type: 'link', url: t.mediaUrl, label: t.mediaLabel || 'Ver referencia', fileName: '' }
          : undefined,
        activities: t.activities,
      }));

    const existingGroupTitles = new Set(
      localClubState.groupTrainings.map((g) => `${g.date}|${g.title}`)
    );
    const mergedGroupTrainings = [
      ...localClubState.groupTrainings,
      ...cloudGroupSessions.filter((g) => !existingGroupTitles.has(`${g.date}|${g.title}`)),
    ];

    const mergedSquad: Player[] = localClubState.squad.map((p) => {
      const accessOverride = accessByPlayerId.get(p.id);
      const cloudIndSessions: TrainingSession[] = cloudTrainings
        .filter((t) => t.scope === 'individual' && t.targetPlayerId === p.id)
        .map((t) => ({
          id: t.id,
          date: t.date,
          turn: t.turn,
          title: t.title,
          load: t.load,
          notes: t.notes,
          media: t.mediaUrl
            ? {
                type: 'link',
                url: t.mediaUrl,
                label: t.mediaLabel || 'Ver referencia',
                fileName: '',
              }
            : undefined,
          activities: t.activities,
        }));

      const existingIndKeys = new Set(p.individualTrainings.map((s) => `${s.date}|${s.title}`));
      const mergedIndTrainings = [
        ...p.individualTrainings,
        ...cloudIndSessions.filter((s) => !existingIndKeys.has(`${s.date}|${s.title}`)),
      ];

      const playerCloudMed = cloudMedicalResponses.filter((r) => r.playerId === p.id);
      const hooper: HooperEntry[] = [...p.medicalAssessments.hooper];
      const tqr: TqrEntry[] = [...p.medicalAssessments.tqr];
      const srpe: SrpeEntry[] = [...p.medicalAssessments.srpe];
      const restq36: RestqEntry[] = [...p.medicalAssessments.restq36];

      playerCloudMed.forEach((r) => {
        if (r.instrument === 'hooper' && !hooper.some((x) => x.id === r.id)) {
          hooper.push({
            id: r.id,
            date: r.date,
            time: r.time,
            sleep: r.metrics.sleep ?? 2,
            fatigue: r.metrics.fatigue ?? 2,
            stress: r.metrics.stress ?? 2,
            doms: r.metrics.doms ?? 2,
            total: r.primaryValue,
          });
        } else if (r.instrument === 'tqr' && !tqr.some((x) => x.id === r.id)) {
          tqr.push({ id: r.id, date: r.date, time: r.time, score: r.primaryValue });
        } else if (r.instrument === 'srpe' && !srpe.some((x) => x.id === r.id)) {
          srpe.push({
            id: r.id,
            date: r.date,
            time: r.time,
            rpe: r.metrics.rpe ?? 5,
            minutes: r.metrics.minutes ?? 60,
            ua: r.primaryValue,
          });
        } else if (r.instrument === 'restq36' && !restq36.some((x) => x.id === r.id)) {
          restq36.push({
            id: r.id,
            date: r.date,
            time: r.time,
            stressAvg: r.metrics.stressAvg ?? 2,
            recoveryAvg: r.metrics.recoveryAvg ?? 4,
            balance: r.primaryValue,
            stVals: [2, 2, 2, 2, 2, 2],
            rcVals: [4, 4, 4, 4, 4, 4],
          });
        }
      });

      return {
        ...p,
        accessCode: accessOverride?.accessCode || p.accessCode,
        clinicalStatus: accessOverride?.clinicalStatus || p.clinicalStatus,
        individualTrainings: mergedIndTrainings,
        medicalAssessments: { hooper, tqr, srpe, restq36 },
      };
    });

    // Hydrate players synced from PC via Firestore even on a fresh mobile browser with empty localStorage
    const existingSquadIds = new Set(mergedSquad.map((p) => Number(p.id)));
    cloudPlayerAccess
      .filter((doc) => !existingSquadIds.has(Number(doc.playerId)))
      .sort((a, b) => Number(a.number) - Number(b.number))
      .forEach((doc) => {
        const base = createBlankPlayerTemplate(
          Number(doc.playerId),
          doc.name || `Jugador #${doc.number}`,
          Number(doc.number) || 0,
          doc.posCode || 'MC_C'
        );
        base.accessCode = doc.accessCode || '1902';
        base.clinicalStatus = doc.clinicalStatus || 'Óptimo';
        mergedSquad.push(base);
      });

    const existingMsgIds = new Set(localClubState.messages.map((m) => String(m.id)));
    const existingFingerprints = new Set<string>();
    localClubState.messages.forEach((m) => {
      const baseSubj = String(m.subject || '').replace(/^re:\s*/i, '').trim().toLowerCase();
      const sdr = String(m.sender || '').trim().toLowerCase();
      const firstTxt = String(m.thread?.[0]?.text || '').trim().toLowerCase();
      existingFingerprints.add(`${sdr}__${baseSubj}__${firstTxt}`);
      (m.thread || []).forEach((t) => {
        existingFingerprints.add(
          `${String(t.author || '').trim().toLowerCase()}__${baseSubj}__${String(t.text || '').trim().toLowerCase()}`
        );
      });
    });

    const extraCloudMessages: ClubMessage[] = cloudMessages
      .filter((cm) => {
        const cmId = String(cm.id);
        if (existingMsgIds.has(cmId)) return false;
        // Also match legacy numeric IDs against cm_<playerId>_<timestamp>
        const tsMatch = cmId.match(/^cm_\d+_(\d+)$/);
        if (tsMatch && existingMsgIds.has(tsMatch[1])) return false;

        const subj = String(cm.subject || '').trim().toLowerCase();
        if (
          subj.startsWith('test médico') ||
          subj.startsWith('respuesta test') ||
          subj.startsWith('confirmación test')
        ) {
          return false;
        }
        const baseSubj = subj.replace(/^re:\s*/i, '').trim();
        const fp = `${String(cm.sender || '').trim().toLowerCase()}__${baseSubj}__${String(cm.body || '').trim().toLowerCase()}`;
        if (existingFingerprints.has(fp)) return false;
        existingFingerprints.add(fp);
        return true;
      })
      .map((cm) => {
        const isFromPlayer =
          /\(Jugador\)/i.test(cm.sender || '') || /^#\d+/.test(cm.sender || '');
        return {
          id: cm.id,
          folder: isFromPlayer ? 'inbox' : 'sent',
          type: Number(cm.playerId) === 0 ? 'group' : 'individual',
          unread: isFromPlayer,
          playerId: Number(cm.playerId) || undefined,
          sender: cm.sender,
          recipients: cm.recipients,
          date: cm.dateLabel || 'Hoy',
          subject: cm.subject,
          thread: [
            {
              author: cm.sender,
              mine: !isFromPlayer,
              time: cm.dateLabel || 'Hoy',
              text: cm.body,
            },
          ],
        };
      });

    return {
      ...localClubState,
      squad: mergedSquad,
      groupTrainings: mergedGroupTrainings,
      messages: [...extraCloudMessages, ...localClubState.messages],
    };
  }, [localClubState, cloudTrainings, cloudMedicalResponses, cloudPlayerAccess, cloudMessages]);

  const handleConnectCloud = async () => {
    setCloudConnecting(true);
    try {
      const user = await signInWithGoogleCloud();
      showToast(`Nube conectada: ${user.email}`);
    } catch {
      showToast('Inicio de sesión cancelado o bloqueado por el navegador');
    } finally {
      setCloudConnecting(false);
    }
  };

  const handleDisconnectCloud = async () => {
    try {
      await signOutGoogleCloud();
      showToast('Desconectado de la nube');
    } catch {
      // ignore
    }
  };

  const handleConfirmWipeCloud = async () => {
    if (!firebaseUser || !isAdmin || wipingCloud) return;
    setWipingCloud(true);
    try {
      const deleted = await wipeCloudDatabase(firebaseUser);
      syncedTrainingIdsRef.current.clear();
      syncedAccessMapRef.current.clear();
      setCloudTrainings([]);
      setCloudMedicalResponses([]);
      setCloudPlayerAccess([]);
      setCloudMessages([]);
      setWipeModalOpen(false);
      showToast(
        deleted > 0
          ? `Base de datos en la nube vaciada (${deleted} registros eliminados)`
          : 'La base de datos en la nube ya estaba vacía (0 km)'
      );
    } catch {
      showToast('No se pudo vaciar la nube. Verifica tu conexión de administrador.');
    } finally {
      setWipingCloud(false);
    }
  };

  const handleCopyMobileLink = async () => {
    try {
      const playerUrl = `${window.location.origin}/?modo=jugador`;
      await navigator.clipboard.writeText(playerUrl);
      setCopiedLink(true);
      showToast('Enlace directo de jugadores copiado');
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleFinishSplash = useCallback(() => {
    setShowSplash(false);
  }, []);

  const handleReplaySplash = useCallback(() => {
    setSplashRunKey((k) => k + 1);
    setShowSplash(true);
  }, []);

  const activePlayer: Player | null = useMemo(() => {
    if (loggedInPlayerId === null) return null;
    return clubState.squad.find((p) => p.id === loggedInPlayerId) || null;
  }, [clubState.squad, loggedInPlayerId]);

  const scheduledToday = useMemo(() => {
    if (!activePlayer) return [];
    return getScheduledTestsForDate(clubState.scheduledMedTests, TODAY, activePlayer.id);
  }, [clubState.scheduledMedTests, activePlayer]);

  const pendingToday = useMemo(() => {
    if (!activePlayer) return [];
    return scheduledToday.filter(
      (t) => !hasPlayerAnsweredTestOnDate(activePlayer, t.instrument, TODAY)
    );
  }, [scheduledToday, activePlayer]);

  const handleLoginSuccess = (player: Player) => {
    setLoggedInPlayerId(player.id);
    setActiveTab('overview');
    setSelectedDate(TODAY);
    setActiveTestModal(null);
    setLoginPrefill(null);
    showToast(`Bienvenido, #${player.number} ${player.name}`);
  };

  const handleLogout = () => {
    setLoggedInPlayerId(null);
    setActiveTestModal(null);
    setToastMessage(null);
  };

  const handleOpenTest = (instrument: MedicalInstrumentKey, dateIso: string) => {
    if (!activePlayer) return;
    setSelectedDate(dateIso);
    setActiveTab('tests');
    setActiveTestModal({ instrument, dateIso });
  };

  const handleSubmitTest = async (payload: MedicalSubmissionPayload) => {
    if (!activePlayer) return;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    let receiptSummary = '';
    let instTitle = '';
    let severity: 'good' | 'warn' | 'alert' = 'good';
    let primaryValue = 0;
    let metrics: Record<string, number> = {};

    if (payload.instrument === 'hooper') {
      instTitle = 'Índice de Hooper';
      receiptSummary = `Puntaje ${payload.total}/28 (Sueño ${payload.sleep}, Fatiga ${payload.fatigue}, Estrés ${payload.stress}, DOMS ${payload.doms})`;
      severity = payload.total >= 18 ? 'alert' : payload.total >= 13 ? 'warn' : 'good';
      primaryValue = payload.total;
      metrics = {
        sleep: payload.sleep,
        fatigue: payload.fatigue,
        stress: payload.stress,
        doms: payload.doms,
        total: payload.total,
      };
    } else if (payload.instrument === 'tqr') {
      instTitle = 'TQR (Recuperación)';
      receiptSummary = `TQR ${payload.score}/20 (${payload.score >= 13 ? 'Recuperación adecuada' : 'Insuficiente'})`;
      severity = payload.score >= 13 ? 'good' : 'warn';
      primaryValue = payload.score;
      metrics = { score: payload.score };
    } else if (payload.instrument === 'srpe') {
      instTitle = 's-RPE (Borg CR-10)';
      receiptSummary = `Carga interna ${payload.ua} UA (RPE ${payload.rpe} × ${payload.minutes} min)`;
      severity = payload.ua >= 600 ? 'warn' : 'good';
      primaryValue = payload.ua;
      metrics = { rpe: payload.rpe, minutes: payload.minutes, ua: payload.ua };
    } else {
      instTitle = 'RESTQ-Sport-36';
      receiptSummary = `Estrés ${payload.stressAvg.toFixed(1)} · Recuperación ${payload.recoveryAvg.toFixed(1)} · Balance ${payload.balance >= 0 ? '+' : ''}${payload.balance.toFixed(1)}`;
      severity = payload.balance >= 1 ? 'good' : payload.balance >= 0 ? 'warn' : 'alert';
      primaryValue = payload.balance;
      metrics = {
        stressAvg: payload.stressAvg,
        recoveryAvg: payload.recoveryAvg,
        balance: payload.balance,
      };
    }

    const responseId = `mr_${payload.instrument}_${activePlayer.id}_${Date.now()}`;

    // 1. Push immediately into the live original DT web page iframe (instant feedback on same PC!)
    pushMedicalResponsesToDtIframe(
      [
        {
          id: responseId,
          clubId: 'mi-club-fc',
          playerId: activePlayer.id,
          playerName: activePlayer.name,
          playerNumber: activePlayer.number,
          instrument: payload.instrument,
          date: payload.date,
          time: timeStr,
          summaryText: receiptSummary,
          severity,
          primaryValue,
          metrics,
          submittedByUid: firebaseUser?.uid || 'local',
        },
      ],
      `Nuevo ${instTitle} recibido de #${activePlayer.number} ${activePlayer.name}`
    );

    // 2. Save to Firebase Firestore for cross-device PC <-> Mobile sync!
    if (firebaseUser && firebaseUser.emailVerified) {
      try {
        await saveCloudMedicalResponse(firebaseUser, {
          playerId: activePlayer.id,
          playerName: activePlayer.name,
          playerNumber: activePlayer.number,
          instrument: payload.instrument,
          date: payload.date,
          time: timeStr,
          summaryText: receiptSummary,
          severity,
          primaryValue,
          metrics,
        });
      } catch {
        // handled via structured error logger
      }
    }

    // 3. Update Mobile Player local state + automated confirmation receipt in Mensajes
    setLocalClubState((prev) => {
      const nextSquad = prev.squad.map((p) => {
        if (p.id !== activePlayer.id) return p;
        const nextAssessments = { ...p.medicalAssessments };

        if (payload.instrument === 'hooper') {
          const filtered = nextAssessments.hooper.filter((e) => e.date !== payload.date);
          nextAssessments.hooper = [
            ...filtered,
            {
              id: responseId,
              date: payload.date,
              time: timeStr,
              sleep: payload.sleep,
              fatigue: payload.fatigue,
              stress: payload.stress,
              doms: payload.doms,
              total: payload.total,
            },
          ];
        } else if (payload.instrument === 'tqr') {
          const filtered = nextAssessments.tqr.filter((e) => e.date !== payload.date);
          nextAssessments.tqr = [
            ...filtered,
            { id: responseId, date: payload.date, time: timeStr, score: payload.score },
          ];
        } else if (payload.instrument === 'srpe') {
          const filtered = nextAssessments.srpe.filter((e) => e.date !== payload.date);
          nextAssessments.srpe = [
            ...filtered,
            {
              id: responseId,
              date: payload.date,
              time: timeStr,
              rpe: payload.rpe,
              minutes: payload.minutes,
              ua: payload.ua,
            },
          ];
        } else {
          const filtered = nextAssessments.restq36.filter((e) => e.date !== payload.date);
          nextAssessments.restq36 = [
            ...filtered,
            {
              id: responseId,
              date: payload.date,
              time: timeStr,
              stressAvg: payload.stressAvg,
              recoveryAvg: payload.recoveryAvg,
              balance: payload.balance,
              stVals: payload.stVals,
              rcVals: payload.rcVals,
            },
          ];
        }

        return { ...p, medicalAssessments: nextAssessments };
      });

      return {
        ...prev,
        squad: nextSquad,
      };
    });

    setActiveTestModal(null);
    showToast(`${instTitle} guardado — tu ficha médica quedó al día`);
  };

  const handleSendPlayerMessage = useCallback(
    (payload: { recipient: string; subject: string; text: string }): number | string => {
      if (!activePlayer) return Date.now();
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes()
      ).padStart(2, '0')}`;
      const ts = Date.now();
      const newId = `cm_${activePlayer.id}_${ts}`;
      const senderLabel = `#${activePlayer.number} ${activePlayer.name} (Jugador)`;
      const newMsg: ClubMessage = {
        id: newId,
        folder: 'inbox',
        type: 'individual',
        unread: true,
        playerId: activePlayer.id,
        sender: senderLabel,
        recipients: payload.recipient,
        date: `Hoy ${timeStr}`,
        subject: payload.subject,
        thread: [
          {
            author: senderLabel,
            mine: false,
            time: timeStr,
            text: payload.text,
          },
        ],
      };

      setLocalClubState((prev) => ({
        ...prev,
        messages: prev.messages.some((m) => String(m.id) === newId)
          ? prev.messages
          : [newMsg, ...prev.messages],
      }));

      // Push live into the embedded DT web page, or persist directly to DT storage when mobile-only
      const dtWin = dtIframeRef.current?.contentWindow;
      if (dtWin) {
        try {
          dtWin.postMessage(
            {
              type: 'FI_MOBILE_MESSAGE_CREATE',
              message: newMsg,
              notifyToast: `Nuevo mensaje de #${activePlayer.number} ${activePlayer.name}`,
            },
            window.location.origin
          );
        } catch {
          // ignore iframe not ready
        }
      } else {
        try {
          const dtRaw = localStorage.getItem(DT_STORAGE_KEY);
          if (dtRaw) {
            const parsed = JSON.parse(dtRaw) as { messages?: ClubMessage[] };
            if (Array.isArray(parsed.messages)) {
              if (!parsed.messages.some((m) => String(m.id) === newId)) {
                parsed.messages.unshift(newMsg);
                localStorage.setItem(DT_STORAGE_KEY, JSON.stringify(parsed));
              }
            }
          }
        } catch {
          // ignore storage errors
        }
      }

      // Sync to Firestore when connected using the EXACT same ID to avoid duplicates
      if (firebaseUser && firebaseUser.emailVerified) {
        void saveCloudMessage(
          firebaseUser,
          {
            playerId: activePlayer.id,
            sender: senderLabel,
            recipients: payload.recipient,
            subject: payload.subject,
            body: payload.text,
            dateLabel: `Hoy ${timeStr}`,
          },
          newId
        ).catch(() => {
          // ignore optional cloud sync failure
        });
      }

      showToast(`Mensaje enviado a ${payload.recipient}`);
      return newId;
    },
    [activePlayer, firebaseUser, showToast]
  );

  const handleReplyPlayerMessage = useCallback(
    (msgId: number | string, text: string) => {
      if (!activePlayer) return;
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
        now.getMinutes()
      ).padStart(2, '0')}`;
      const senderLabel = `#${activePlayer.number} ${activePlayer.name} (Jugador)`;
      const replyItem = {
        author: senderLabel,
        mine: false,
        time: timeStr,
        text,
      };

      const targetMsg = clubState.messages.find((m) => String(m.id) === String(msgId));

      setLocalClubState((prev) => ({
        ...prev,
        messages: prev.messages.map((m) =>
          String(m.id) === String(msgId)
            ? {
                ...m,
                folder: 'inbox',
                unread: true,
                date: `Hoy ${timeStr}`,
                thread: [...m.thread, replyItem],
              }
            : m
        ),
      }));

      const dtWin = dtIframeRef.current?.contentWindow;
      if (dtWin) {
        try {
          dtWin.postMessage(
            {
              type: 'FI_MOBILE_MESSAGE_REPLY',
              msgId,
              playerId: activePlayer.id,
              dateLabel: `Hoy ${timeStr}`,
              reply: replyItem,
              notifyToast: `Nueva respuesta de #${activePlayer.number} ${activePlayer.name}`,
            },
            window.location.origin
          );
        } catch {
          // ignore iframe not ready
        }
      } else {
        try {
          const dtRaw = localStorage.getItem(DT_STORAGE_KEY);
          if (dtRaw) {
            const parsed = JSON.parse(dtRaw) as { messages?: ClubMessage[] };
            const target = Array.isArray(parsed.messages)
              ? parsed.messages.find((m) => String(m.id) === String(msgId))
              : null;
            if (target) {
              target.folder = 'inbox';
              target.unread = true;
              target.date = `Hoy ${timeStr}`;
              target.thread = [...(target.thread || []), replyItem];
              localStorage.setItem(DT_STORAGE_KEY, JSON.stringify(parsed));
            }
          }
        } catch {
          // ignore storage errors
        }
      }

      if (firebaseUser && firebaseUser.emailVerified && targetMsg) {
        void saveCloudMessage(firebaseUser, {
          playerId: activePlayer.id,
          sender: senderLabel,
          recipients: targetMsg.sender || 'Cuerpo Técnico',
          subject: targetMsg.subject.startsWith('Re:')
            ? targetMsg.subject
            : `Re: ${targetMsg.subject}`,
          body: text,
          dateLabel: `Hoy ${timeStr}`,
        }).catch(() => {
          // ignore optional cloud sync failure
        });
      }

      showToast('Respuesta enviada al Cuerpo Técnico');
    },
    [activePlayer, clubState.messages, firebaseUser, showToast]
  );

  const handleSaveLiveMatch = useCallback(
    (record: SavedPlayedMatchRecord, scheduledId: string | null) => {
      setLocalClubState((prev) => {
        const nextPlayed = [
          {
            id: record.id,
            scheduledId: scheduledId || undefined,
            date: record.date,
            rival: record.rival,
          },
          ...(prev.playedMatches || []).filter((pm) => pm.id !== record.id),
        ];

        const nextScheduled = scheduledId
          ? (prev.scheduledMatches || []).filter((m) => m.id !== scheduledId)
          : prev.scheduledMatches;

        const nextSquad = prev.squad.map((p) => {
          const ps = record.playerStats.find((x) => Number(x.playerId) === Number(p.id));
          if (!ps) return p;
          const vs = ps.videoStats;
          const playerVideoNote = `Videoanálisis: Recup: ${vs.rec} • Tiros Arco: ${vs.shotsOn} • Desviados: ${vs.shotsOff} • Faltas (F/C): ${vs.foulFavor}/${vs.foulContra}${vs.zonesText ? ' • Zonas: ' + vs.zonesText : ''}`;
          const newLog = {
            id: `${record.id}_${p.id}`,
            matchId: record.id,
            date: record.date,
            competition: record.competition,
            opponent: record.rival,
            posCode: ps.posCode,
            minutes: ps.minutes,
            goals: ps.goals,
            assists: ps.assists,
            yellow: ps.yellow,
            red: ps.red,
            coachRating: ps.coachRating,
            analysisType: 'analyzed' as const,
            videoStats: vs,
            notes: playerVideoNote,
          };
          return {
            ...p,
            matchLogs: [newLog, ...(p.matchLogs || []).filter((l) => l.matchId !== record.id)],
          };
        });

        return {
          ...prev,
          squad: nextSquad,
          playedMatches: nextPlayed,
          scheduledMatches: nextScheduled,
        };
      });

      const dtWin = dtIframeRef.current?.contentWindow;
      if (dtWin) {
        try {
          dtWin.postMessage(
            {
              type: 'FI_MOBILE_MATCH_SAVE',
              record,
              scheduledId,
              notifyToast: `Partido analizado vs ${record.rival} (${record.goalsFor}-${record.goalsAgainst}) guardado`,
            },
            window.location.origin
          );
        } catch {
          // ignore iframe not ready
        }
      } else {
        // Standalone mobile device: persist directly into DT_STORAGE_KEY so DT portal sees it immediately
        try {
          const dtRaw = localStorage.getItem(DT_STORAGE_KEY);
          if (dtRaw) {
            const parsed = JSON.parse(dtRaw) as {
              playedMatches?: SavedPlayedMatchRecord[];
              scheduledMatches?: { id: string }[];
              squad?: Array<{
                id: number;
                matchLogs?: unknown[];
                history?: unknown[];
              }>;
            };
            if (!Array.isArray(parsed.playedMatches)) parsed.playedMatches = [];
            if (!parsed.playedMatches.some((m) => String(m.id) === String(record.id))) {
              parsed.playedMatches.unshift(record);
              if (Array.isArray(parsed.squad)) {
                record.playerStats.forEach((ps) => {
                  const p = parsed.squad!.find((x) => Number(x.id) === Number(ps.playerId));
                  if (!p) return;
                  if (!Array.isArray(p.matchLogs)) p.matchLogs = [];
                  if (!Array.isArray(p.history)) p.history = [];
                  const vs = ps.videoStats;
                  const playerVideoNote = `Videoanálisis: Recup: ${vs.rec} • Tiros Arco: ${vs.shotsOn} • Desviados: ${vs.shotsOff} • Faltas (F/C): ${vs.foulFavor}/${vs.foulContra}${vs.zonesText ? ' • Zonas: ' + vs.zonesText : ''}`;
                  p.matchLogs.unshift({
                    id: `${record.id}_${p.id}`,
                    matchId: record.id,
                    date: record.date,
                    competition: record.competition,
                    opponent: record.rival,
                    posCode: ps.posCode,
                    minutes: ps.minutes,
                    goals: ps.goals,
                    assists: ps.assists,
                    yellow: ps.yellow,
                    red: ps.red,
                    coachRating: ps.coachRating,
                    analysisType: 'analyzed',
                    videoStats: vs,
                    notes: playerVideoNote,
                  });
                  p.history.unshift({
                    date: record.date,
                    type: 'stat',
                    category: `Partido Analizado • ${record.competition}`,
                    summary: `vs ${record.rival} (${record.goalsFor}-${record.goalsAgainst}) • ${getPosObj(ps.posCode).short} — ${ps.minutes}' | G:${ps.goals} A:${ps.assists} | Nota DT: ${ps.coachRating.toFixed(1)}`,
                    note: playerVideoNote,
                  });
                });
              }
              if (scheduledId && Array.isArray(parsed.scheduledMatches)) {
                parsed.scheduledMatches = parsed.scheduledMatches.filter(
                  (m) => String(m.id) !== String(scheduledId)
                );
              }
              localStorage.setItem(DT_STORAGE_KEY, JSON.stringify(parsed));
            }
          }
        } catch {
          // ignore storage errors
        }
      }

      showToast(`Partido vs ${record.rival} (${record.goalsFor}-${record.goalsAgainst}) guardado en Historial`);
    },
    [showToast]
  );

  const renderMobileScreenContent = (allowDtSwitch = false) => {
    if (allowDtSwitch && mobileDtMode && initialUrlMode !== 'jugador') {
      return (
        <MobileCoachMatchApp
          state={clubState}
          toastMessage={toastMessage}
          cloudEmail={cloudEmail}
          cloudConnecting={cloudConnecting}
          onConnectCloud={handleConnectCloud}
          onExit={() => setMobileDtMode(false)}
          onSaveMatch={handleSaveLiveMatch}
          onNotify={showToast}
        />
      );
    }

    if (!activePlayer) {
      return (
        <PlayerLoginScreen
          squad={clubState.squad}
          prefill={loginPrefill}
          cloudEmail={cloudEmail}
          cloudConnecting={cloudConnecting}
          onConnectCloud={handleConnectCloud}
          onLoginSuccess={handleLoginSuccess}
          onReplaySplash={handleReplaySplash}
          onOpenDtMode={
            allowDtSwitch && initialUrlMode !== 'jugador'
              ? () => setMobileDtMode(true)
              : undefined
          }
        />
      );
    }

    return (
      <MobilePlayerApp
        state={clubState}
        player={activePlayer}
        activeTab={activeTab}
        selectedDate={selectedDate}
        activeTestModal={activeTestModal}
        toastMessage={toastMessage}
        onSelectTab={setActiveTab}
        onSelectDate={setSelectedDate}
        onLogout={handleLogout}
        onOpenTest={handleOpenTest}
        onCloseTest={() => setActiveTestModal(null)}
        onSubmitTest={handleSubmitTest}
        onSendNewMessage={handleSendPlayerMessage}
        onReplyMessage={handleReplyPlayerMessage}
      />
    );
  };

  // Dedicated Player Link (?modo=jugador): clean player-only experience on any device
  if (initialUrlMode === 'jugador') {
    return (
      <div className="min-h-[100dvh] w-full bg-[#07080B] text-slate-100 flex items-center justify-center">
        <SplashOverlay visible={showSplash} runKey={splashRunKey} onFinish={handleFinishSplash} />
        <OfflineIndicator />
        <div className="h-[100dvh] w-full lg:max-w-[430px] lg:h-[min(860px,94dvh)] lg:rounded-[38px] lg:border lg:border-white/15 lg:shadow-2xl overflow-hidden bg-[#07080B]">
          {renderMobileScreenContent(false)}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#07080B] lg:bg-[#EEF1F4] text-slate-900">
      {/* FULL-SCREEN LAUNCH ANIMATION SPLASH ON APP OPEN */}
      <SplashOverlay visible={showSplash} runKey={splashRunKey} onFinish={handleFinishSplash} />
      <OfflineIndicator />

      {/* NATIVE FULL-SCREEN MOBILE EXPERIENCE (< 1024px) — PLAYER APP OR MOBILE COACH LIVE MATCH ANALYZER */}
      <div className="lg:hidden h-[100dvh] w-full overflow-hidden bg-[#07080B] flex flex-col">
        {renderMobileScreenContent(true)}
      </div>

      {/* DESKTOP EXPERIENCE (>= 1024px) — ORIGINAL DT WEB PAGE + LIVE CONNECTED MOBILE APP */}
      <div className="hidden lg:flex flex-col h-screen overflow-hidden">
        {/* Compact Top Mode & Sync Bar (52px) */}
        <header className="h-[52px] bg-[#0B0D11] text-white border-b border-white/10 px-4 flex items-center justify-between gap-3 shrink-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <FutbolInLogo className="h-8 w-auto shrink-0" uid="studio_hdr" />
            <div className="h-5 w-px bg-white/15 shrink-0" />
            <div className="flex items-center gap-1 bg-white/8 p-0.5 rounded-lg">
              <button
                type="button"
                onClick={() => setDesktopMode('dt')}
                className={`h-8 px-3 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                  desktopMode === 'dt'
                    ? 'bg-[#F3D27A] text-[#0B0D11]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                Mi Página DT (Original)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDesktopMode('mobile');
                  setPhoneDrawerOpen(false);
                }}
                className={`h-8 px-3 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                  desktopMode === 'mobile'
                    ? 'bg-[#F3D27A] text-[#0B0D11]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                App Móvil del Jugador
              </button>
            </div>
            <div className="hidden xl:flex items-center gap-3 pl-1">
              <div className="h-5 w-px bg-white/15 shrink-0" />
              <KinesiologoSignature variant="compact" />
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton variant="header" />

            <button
              type="button"
              onClick={handleCopyMobileLink}
              className="h-8 px-2.5 rounded-lg bg-white/8 hover:bg-white/14 text-slate-200 text-[11px] font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              {copiedLink ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              {copiedLink ? 'Link copiado' : 'Link Jugadores'}
            </button>

            <button
              type="button"
              onClick={handleReplaySplash}
              className="h-8 px-2.5 rounded-lg bg-white/8 hover:bg-white/14 text-slate-200 text-[11px] font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <Play className="w-3 h-3 text-[#F3D27A] fill-[#F3D27A]" />
              Intro
            </button>

            {cloudEmail ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleDisconnectCloud}
                  title={`Sincronizado en la nube como ${cloudEmail}${isAdmin ? ' (Admin DT)' : ''}`}
                  className="h-8 px-2.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-300 text-[11px] font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Cloud className="w-3.5 h-3.5" />
                  Nube Activa
                </button>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => setWipeModalOpen(true)}
                    title="Eliminar todos los registros guardados en Firebase Firestore"
                    className="h-8 px-2.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-rose-200 text-[11px] font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Vaciar Nube
                  </button>
                )}
              </div>
            ) : (
              <button
                type="button"
                disabled={cloudConnecting}
                onClick={handleConnectCloud}
                className="h-8 px-3 rounded-lg bg-[#C58F24] hover:bg-[#b5811d] text-[#0B0D11] text-[11px] font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <CloudOff className="w-3.5 h-3.5" />
                {cloudConnecting ? 'Conectando...' : 'Conectar Nube'}
              </button>
            )}

            {desktopMode === 'dt' && (
              <button
                type="button"
                onClick={() => setPhoneDrawerOpen((o) => !o)}
                className={`h-8 px-3 rounded-lg text-[11px] font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                  phoneDrawerOpen
                    ? 'bg-white text-[#0B0D11]'
                    : 'bg-white/12 hover:bg-white/20 text-[#F3D27A]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                {phoneDrawerOpen ? 'Ocultar Celular' : 'Ver Celular en Vivo'}
              </button>
            )}
          </div>
        </header>

        {/* WORKSPACE AREA */}
        <div className="relative flex-1 overflow-hidden">
          {/* 1. EXACT ORIGINAL DT WEB PAGE (kept mounted so session & state stay alive!) */}
          <div
            className={`absolute inset-0 ${
              desktopMode === 'dt' ? 'visible opacity-100 z-10' : 'invisible opacity-0 pointer-events-none z-0'
            }`}
          >
            <iframe
              ref={dtIframeRef}
              src="/dt-suite/index.html"
              title="Fútbol in — Página Original de Dirección Técnica"
              className="w-full h-full border-0 bg-white"
              onLoad={() => {
                if (cloudMedicalResponses.length > 0) {
                  pushMedicalResponsesToDtIframe(cloudMedicalResponses);
                }
                if (cloudMessages.length > 0) {
                  pushMessagesToDtIframe(cloudMessages);
                }
              }}
            />

            {/* Slide-Over Live Connected Mobile Phone Drawer over Original DT Page */}
            {phoneDrawerOpen && (
              <div className="absolute top-3 right-4 bottom-3 z-30 flex flex-col items-end">
                <div className="w-[374px] h-full max-h-[760px] rounded-[42px] bg-[#0B0D11] p-2.5 shadow-2xl ring-2 ring-[#F3D27A]/40 flex flex-col">
                  <div className="h-6 px-4 flex items-center justify-between text-[10px] font-mono font-semibold text-white shrink-0">
                    <span>09:41 · Celular en Vivo</span>
                    <button
                      type="button"
                      onClick={() => setPhoneDrawerOpen(false)}
                      aria-label="Cerrar vista celular"
                      className="text-slate-300 hover:text-white p-0.5"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex-1 rounded-[32px] overflow-hidden border border-white/10">
                    {renderMobileScreenContent(true)}
                  </div>
                  <div className="h-3 flex items-center justify-center shrink-0">
                    <div className="w-24 h-1 rounded-full bg-white/30" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 2. FOCUSED MOBILE PLAYER APP PREVIEWER STUDIO */}
          {desktopMode === 'mobile' && (
            <div className="absolute inset-0 z-20 overflow-y-auto bg-[#EEF1F4]">
              <div className="max-w-7xl w-full mx-auto px-6 py-6 grid grid-cols-12 gap-8 items-start">
                <div className="col-span-5 flex flex-col items-center sticky top-6">
                  <div className="w-[396px] h-[786px] rounded-[46px] bg-[#0B0D11] p-3 shadow-2xl ring-1 ring-slate-900/20 flex flex-col">
                    <div className="h-7 px-5 flex items-center justify-between text-[11px] font-mono font-semibold text-white shrink-0">
                      <span>09:41</span>
                      <div className="w-24 h-4 rounded-full bg-black border border-white/10" />
                      <span className="text-[10px] text-slate-300">5G · 96%</span>
                    </div>
                    <div className="flex-1 rounded-[34px] overflow-hidden border border-white/10">
                      {renderMobileScreenContent(true)}
                    </div>
                    <div className="h-4 flex items-center justify-center shrink-0">
                      <div className="w-28 h-1 rounded-full bg-white/30" />
                    </div>
                  </div>
                </div>

                <div className="col-span-7 space-y-5">
                  {!activePlayer ? (
                    <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9A6B16]">
                          <KeyRound className="w-4 h-4" />
                          Conectado Directamente a tu Página DT Original
                        </div>
                        <h2 className="font-display text-lg font-bold text-slate-900 mt-0.5">
                          Acceso de Jugadores (Nombre + Código 1902)
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                          Todo lo que crees o modifiques en <strong>Mi Página DT (Original)</strong> —entrenamientos, táctica CP/SP, claves de cuenta o partidos— se refleja automáticamente en esta app móvil, y cada test médico que responda un jugador actualiza directo su ficha en <strong>Área Médica</strong>.
                        </p>
                      </div>

                      {clubState.squad.length === 0 ? (
                        <div className="rounded-xl bg-slate-50 border border-dashed border-slate-300 p-6 text-center space-y-2.5">
                          <div className="text-sm font-bold text-slate-900">
                            Base de datos 0 km — Sin jugadores cargados aún
                          </div>
                          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                            Ingresa como <strong>Franco R López (DT)</strong> en <strong>Mi Página DT (Original)</strong> y agrega tus jugadores reales en <strong>Plantilla</strong>. Sus accesos aparecerán automáticamente aquí.
                          </p>
                          <button
                            type="button"
                            onClick={() => setDesktopMode('dt')}
                            className="h-9 px-4 rounded-lg bg-[#0B0D11] hover:bg-slate-800 text-[#F3D27A] text-xs font-bold inline-flex items-center gap-1.5"
                          >
                            <Monitor className="w-3.5 h-3.5" />
                            Ir a Mi Página DT
                          </button>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-2.5">
                          {clubState.squad.slice(0, 10).map((p) => (
                            <div
                              key={p.id}
                              className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 flex flex-col justify-between gap-2.5"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <div className="text-xs font-bold text-slate-900 truncate">
                                    <span className="font-mono text-[#9A6B16] mr-1.5">
                                      #{p.number}
                                    </span>
                                    {p.name}
                                  </div>
                                  <div className="text-[11px] text-slate-500 mt-0.5">
                                    {getPosObj(p.posCode).short} · {p.clinicalStatus}
                                  </div>
                                </div>
                                <span className="font-mono text-xs font-bold text-slate-900 bg-white border border-slate-200 px-2 py-1 rounded-lg shrink-0">
                                  {p.accessCode}
                                </span>
                              </div>
                              <div className="grid grid-cols-2 gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setLoginPrefill({
                                      name: p.name,
                                      code: p.accessCode,
                                      nonce: Date.now(),
                                    })
                                  }
                                  className="min-h-[36px] rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-[11px] font-semibold text-slate-700"
                                >
                                  Autocompletar
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleLoginSuccess(p)}
                                  className="min-h-[36px] rounded-lg bg-[#0B0D11] hover:bg-slate-800 text-[#F3D27A] text-[11px] font-bold"
                                >
                                  Entrar directo
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </section>
                  ) : (
                    <>
                      <section className="rounded-2xl bg-[#0B0D11] text-white p-5 flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[#F3D27A]">
                            Sesión Privada Activa · Código {activePlayer.accessCode}
                          </div>
                          <h2 className="font-display text-lg font-bold text-white mt-0.5 truncate">
                            #{activePlayer.number} {activePlayer.name}
                          </h2>
                          <p className="text-xs text-slate-300 mt-0.5">
                            {getPosObj(activePlayer.posCode).label} · {activePlayer.clinicalStatus}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="min-h-[40px] px-3.5 rounded-xl bg-white text-[#0B0D11] hover:bg-slate-100 text-xs font-bold flex items-center gap-1.5 shrink-0"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          Cerrar sesión
                        </button>
                      </section>

                      <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9A6B16]">
                              <ClipboardCheck className="w-4 h-4" />
                              Cuestionarios Médicos Conectados al Área Médica DT
                            </div>
                            <h2 className="font-display text-lg font-bold text-slate-900 mt-0.5">
                              Tests habilitados hoy ({formatShortDateEs(TODAY)})
                            </h2>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="font-mono text-xl font-bold text-slate-900 tabular-nums">
                              {scheduledToday.length - pendingToday.length}/{scheduledToday.length}
                            </div>
                            <div className="text-[11px] text-slate-500">Completados</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          {MEDICAL_INSTRUMENTS.map((inst) => {
                            const answered = hasPlayerAnsweredTestOnDate(
                              activePlayer,
                              inst.key,
                              TODAY
                            );
                            return (
                              <div
                                key={inst.key}
                                className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 flex flex-col justify-between gap-3"
                              >
                                <div>
                                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                                    <span className="font-display text-sm font-bold text-slate-900">
                                      {inst.shortName}
                                    </span>
                                    {answered ? (
                                      <span className="flex items-center gap-1 text-emerald-700">
                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                        Listo hoy
                                      </span>
                                    ) : (
                                      <span className="flex items-center gap-1 text-amber-700">
                                        <Clock className="w-3.5 h-3.5" />
                                        Pendiente
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-xs text-slate-600 mt-1">{inst.measures}</p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleOpenTest(inst.key, TODAY)}
                                  className={`min-h-[40px] w-full rounded-xl text-xs font-bold ${
                                    answered
                                      ? 'bg-white text-slate-800 border border-slate-200 hover:bg-slate-100'
                                      : 'bg-[#0B0D11] text-[#F3D27A] hover:bg-slate-800'
                                  }`}
                                >
                                  {answered ? 'Responder de nuevo' : 'Responder ahora'}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </section>

                      <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3">
                        <h2 className="font-display text-base font-bold text-slate-900">
                          Pestañas del Jugador Adaptadas a Móvil
                        </h2>
                        <div className="grid grid-cols-2 gap-2.5">
                          {TAB_GUIDE.map((tab) => {
                            const Icon = tab.icon;
                            const active = activeTab === tab.key;
                            return (
                              <button
                                key={tab.key}
                                type="button"
                                onClick={() => setActiveTab(tab.key)}
                                className={`p-3 rounded-xl border text-left flex items-start gap-3 ${
                                  active
                                    ? 'bg-[#0B0D11] text-white border-[#0B0D11]'
                                    : 'bg-slate-50 text-slate-800 border-slate-200/80 hover:border-slate-300'
                                }`}
                              >
                                <div
                                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                                    active
                                      ? 'bg-white/10 text-[#F3D27A]'
                                      : 'bg-white border border-slate-200 text-slate-700'
                                  }`}
                                >
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                  <div className="font-display text-xs font-bold truncate">
                                    {tab.title}
                                  </div>
                                  <p
                                    className={`text-[11px] mt-0.5 leading-snug ${
                                      active ? 'text-slate-300' : 'text-slate-500'
                                    }`}
                                  >
                                    {tab.subtitle}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </section>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* In-app confirmation modal to wipe Firestore cloud records */}
      {wipeModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-[#0F1218] border border-white/15 text-white p-5 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-rose-500/15 border border-rose-400/30 flex items-center justify-center shrink-0">
                  <Trash2 className="w-4 h-4 text-rose-300" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-white">
                    Vaciar base de datos en la nube
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Acción exclusiva del Administrador DT
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={wipingCloud}
                onClick={() => setWipeModalOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Esto eliminará definitivamente todos los entrenamientos, respuestas médicas, claves de jugadores y mensajes guardados en Firebase Firestore para dejar la nube en <strong>0 km</strong>. Tu cuenta <strong>Franco R López (DT)</strong> seguirá activa.
            </p>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                disabled={wipingCloud}
                onClick={() => setWipeModalOpen(false)}
                className="h-9 px-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-slate-200"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={wipingCloud}
                onClick={handleConfirmWipeCloud}
                className="h-9 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-60 text-xs font-bold text-white flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {wipingCloud ? 'Vaciando...' : 'Sí, vaciar nube'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
