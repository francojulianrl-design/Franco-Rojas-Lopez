import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowLeftRight,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Cloud,
  CloudOff,
  Download,
  Flame,
  ListOrdered,
  Lock,
  LogOut,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Save,
  Settings2,
  Shield,
  SlidersHorizontal,
  Trash2,
  Undo2,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import {
  ClubState,
  Player,
  ScheduledMatch,
  StaffAccount,
  TODAY,
  formatShortDateEs,
  getPosObj,
  getUpcomingUnplayedMatches,
} from '../data/clubData';
import {
  ANALYSIS_ZONES,
  AnalysisZoneDef,
  CustomStarterEntry,
  HeatmapEventFilter,
  LATERAL_COLUMNS,
  LiveAnalysisEvent,
  LiveMatchSession,
  RivalPlayerEntry,
  SavedPlayedMatchRecord,
  StatsPeriodFilter,
  buildSavedPlayedMatchRecord,
  clearMobileLiveSession,
  computeHeatmapData,
  computeLiveStats,
  createDefaultMobileLiveSession,
  detectFormationShape,
  exportLiveMatchCsv,
  formatMatchClock,
  formatRivalPlayerTag,
  getActiveAttackDirection,
  getCombinedLineupEntries,
  getLiveMinuteNumber,
  getLiveOnPitchPlayers,
  getSessionBaseSlots,
  loadMobileLiveSession,
  periodLabelText,
  saveMobileLiveSession,
} from '../utils/liveMatchEngine';
import { FutbolInLogo } from './FutbolInLogo';

type CoachTab = 'pitch' | 'heatmap' | 'stats' | 'events';

interface QuickRosterEntry {
  number: number;
  name: string;
}

const MOBILE_QUICK_ROSTER_KEY = 'futbol_in_mobile_quick_roster_v1';
const QUICK_DORSAL_NUMBERS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23,
];

function loadQuickRoster(): QuickRosterEntry[] {
  try {
    const raw = localStorage.getItem(MOBILE_QUICK_ROSTER_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface MobileCoachMatchAppProps {
  state: ClubState;
  coachAccount?: StaffAccount | null;
  toastMessage: string | null;
  cloudEmail?: string | null;
  cloudConnecting?: boolean;
  onConnectCloud?: () => void;
  onExit: () => void;
  onSaveMatch: (record: SavedPlayedMatchRecord, scheduledId: string | null) => void;
  onNotify: (msg: string) => void;
}

type QuickPlayerPrompt = {
  eventId: string;
  title: string;
  subtitle: string;
  mode: 'normal' | 'goal_scorer' | 'goal_assist';
  team?: 'ours' | 'rival';
  excludePlayerId?: number;
  excludeNumber?: number;
};

type ConfirmDialogState = {
  title: string;
  description: string;
  confirmLabel: string;
  tone: 'gold' | 'danger' | 'emerald';
  onConfirm: () => void;
};

function getHeatCellBg(count: number, maxCount: number, filterType: HeatmapEventFilter): string {
  if (!count || maxCount <= 0) return 'rgba(11, 13, 17, 0.28)';
  const r = Math.min(1, Math.max(0.25, count / maxCount));
  if (filterType === 'Recuperación') return `rgba(22, 163, 74, ${(0.32 + r * 0.56).toFixed(2)})`;
  if (filterType === 'Pérdida') return `rgba(220, 38, 38, ${(0.32 + r * 0.56).toFixed(2)})`;
  if (filterType === 'Falta') return `rgba(217, 119, 6, ${(0.32 + r * 0.56).toFixed(2)})`;
  if (filterType === 'Lateral') return `rgba(2, 132, 199, ${(0.28 + r * 0.52).toFixed(2)})`;
  if (filterType === 'SetPieces') return `rgba(197, 143, 36, ${(0.28 + r * 0.54).toFixed(2)})`;
  if (filterType === 'Remates') return `rgba(234, 88, 12, ${(0.34 + r * 0.54).toFixed(2)})`;
  if (r < 0.45) return `rgba(243, 210, 122, ${(0.36 + r * 0.44).toFixed(2)})`;
  if (r < 0.78) return `rgba(245, 158, 11, ${(0.48 + r * 0.34).toFixed(2)})`;
  return `rgba(220, 38, 38, ${(0.6 + r * 0.3).toFixed(2)})`;
}

export const MobileCoachMatchApp: React.FC<MobileCoachMatchAppProps> = ({
  state,
  coachAccount,
  toastMessage,
  cloudEmail,
  cloudConnecting,
  onConnectCloud,
  onExit,
  onSaveMatch,
  onNotify,
}) => {
  const upcomingMatches = useMemo(
    () => getUpcomingUnplayedMatches(state.scheduledMatches, state.playedMatches),
    [state.scheduledMatches, state.playedMatches]
  );

  const [session, setSession] = useState<LiveMatchSession>(() => {
    const saved = loadMobileLiveSession();
    if (saved) return saved;
    return createDefaultMobileLiveSession(upcomingMatches[0] || null);
  });

  const [activeTab, setActiveTab] = useState<CoachTab>('pitch');
  const [setupSheetOpen, setSetupSheetOpen] = useState<boolean>(false);
  const [rosterSheetOpen, setRosterSheetOpen] = useState<boolean>(false);
  const [rosterSheetTab, setRosterSheetTab] = useState<'starters' | 'rival'>('starters');
  const [rivalNumInput, setRivalNumInput] = useState<string>('');
  const [rivalNameInput, setRivalNameInput] = useState<string>('');
  const [customStarterNumInput, setCustomStarterNumInput] = useState<string>('');
  const [customStarterNameInput, setCustomStarterNameInput] = useState<string>('');
  const [selectedZone, setSelectedZone] = useState<AnalysisZoneDef | null>(null);
  const [lateralSheetWing, setLateralSheetWing] = useState<'top' | 'bottom' | null>(null);
  const [quickPlayerPrompt, setQuickPlayerPrompt] = useState<QuickPlayerPrompt | null>(null);
  const [showAllSquadInPicker, setShowAllSquadInPicker] = useState<boolean>(false);
  const [manualDorsalInput, setManualDorsalInput] = useState<string>('');
  const [manualNameInput, setManualNameInput] = useState<string>('');
  const [quickRoster, setQuickRoster] = useState<QuickRosterEntry[]>(() => loadQuickRoster());
  const [cardModalType, setCardModalType] = useState<'Amarilla' | 'Roja' | null>(null);
  const [cardTeam, setCardTeam] = useState<'En Contra' | 'A Favor'>('En Contra');
  const [cardPlayerId, setCardPlayerId] = useState<string>('');
  const [cardManualText, setCardManualText] = useState<string>('');
  const [cardRivalId, setCardRivalId] = useState<string>('');
  const [cardRivalManualText, setCardRivalManualText] = useState<string>('');
  const [cardMinute, setCardMinute] = useState<number>(1);
  const [subModalOpen, setSubModalOpen] = useState<boolean>(false);
  const [subOutId, setSubOutId] = useState<string>('');
  const [subInId, setSubInId] = useState<string>('');
  const [subOutManual, setSubOutManual] = useState<string>('');
  const [subInManual, setSubInManual] = useState<string>('');
  const [subMinute, setSubMinute] = useState<number>(1);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState | null>(null);

  const [statsPeriod, setStatsPeriod] = useState<StatsPeriodFilter>('ALL');
  const [heatmapPeriod, setHeatmapPeriod] = useState<StatsPeriodFilter>('ALL');
  const [heatmapFilter, setHeatmapFilter] = useState<HeatmapEventFilter>('ALL');
  const [savedBanner, setSavedBanner] = useState<{ rival: string; score: string } | null>(null);

  const isMatchFinalized = session.period === 'FT';
  const canEditRosters = session.period === 'PRE' || session.period === 'HT';

  // Persist live session automatically so accidental refreshes never lose tagged events
  useEffect(() => {
    saveMobileLiveSession(session);
  }, [session]);

  useEffect(() => {
    try {
      localStorage.setItem(MOBILE_QUICK_ROSTER_KEY, JSON.stringify(quickRoster));
    } catch {
      // ignore storage errors
    }
  }, [quickRoster]);

  // Auto-populate first upcoming match if session has no rival and no events yet
  useEffect(() => {
    if (!session.rival && session.events.length === 0 && upcomingMatches.length > 0) {
      const next = upcomingMatches[0];
      setSession((prev) =>
        !prev.rival && prev.events.length === 0
          ? {
              ...prev,
              scheduledId: next.id,
              date: next.date || TODAY,
              competition: next.competition || 'Liga Nacional',
              rival: next.rival || '',
              venue: next.venue || 'Local',
            }
          : prev
      );
    }
  }, [upcomingMatches, session.rival, session.events.length]);

  // Live 1-second match timer
  useEffect(() => {
    if (!session.running) return;
    const id = window.setInterval(() => {
      setSession((prev) =>
        prev.running ? { ...prev, elapsedSeconds: (prev.elapsedSeconds || 0) + 1 } : prev
      );
    }, 1000);
    return () => window.clearInterval(id);
  }, [session.running]);

  const activeDir = getActiveAttackDirection(session);
  const curMin = getLiveMinuteNumber(session.elapsedSeconds, session.period);
  const displayZones = useMemo(
    () => (activeDir === 'right' ? ANALYSIS_ZONES : [...ANALYSIS_ZONES].reverse()),
    [activeDir]
  );

  const pitchStats = useMemo(() => computeLiveStats(session.events, 'ALL'), [session.events]);
  const filteredStats = useMemo(
    () => computeLiveStats(session.events, statsPeriod),
    [session.events, statsPeriod]
  );
  const heatmapData = useMemo(
    () => computeHeatmapData(session.events, heatmapPeriod, heatmapFilter),
    [session.events, heatmapPeriod, heatmapFilter]
  );

  const onPitchPlayers = useMemo(() => getLiveOnPitchPlayers(session, state), [session, state]);
  const baseLineup = useMemo(() => getSessionBaseSlots(session, state), [session, state]);
  const lineupEntries = useMemo(
    () => getCombinedLineupEntries(baseLineup.cpSlots, baseLineup.spSlots),
    [baseLineup]
  );
  const formationCP = useMemo(() => detectFormationShape(baseLineup.cpSlots), [baseLineup.cpSlots]);
  const formationSP = useMemo(() => detectFormationShape(baseLineup.spSlots), [baseLineup.spSlots]);

  const pushEvent = (
    partial: Omit<LiveAnalysisEvent, 'id' | 'timestampSec' | 'minuteNum' | 'timeDisplay' | 'period'> & {
      minuteNum?: number;
      periodOverride?: LiveMatchSession['period'];
    },
    extraSessionPatch?: Partial<LiveMatchSession>
  ): LiveAnalysisEvent => {
    const sec = session.elapsedSeconds || 0;
    const effectivePeriod = partial.periodOverride || session.period;
    const newEv: LiveAnalysisEvent = {
      id: `lev_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      timestampSec: sec,
      minuteNum:
        partial.minuteNum !== undefined ? partial.minuteNum : getLiveMinuteNumber(sec, effectivePeriod),
      timeDisplay: formatMatchClock(sec),
      period: effectivePeriod,
      category: partial.category,
      side: partial.side,
      polarity: partial.polarity,
      zoneId: partial.zoneId,
      zoneLabel: partial.zoneLabel,
      third: partial.third,
      baseDetail: partial.baseDetail,
      detail: partial.detail,
      playerId: partial.playerId,
      playerNumber: partial.playerNumber,
      playerName: partial.playerName,
      rivalPlayerId: partial.rivalPlayerId,
      rivalPlayerNumber: partial.rivalPlayerNumber,
      rivalPlayerName: partial.rivalPlayerName,
      scorerId: partial.scorerId,
      assistId: partial.assistId,
      assistNumber: partial.assistNumber,
      assistName: partial.assistName,
      cardType: partial.cardType,
      outId: partial.outId,
      inId: partial.inId,
    };
    setSession((prev) => ({
      ...prev,
      ...(extraSessionPatch || {}),
      events: [newEv, ...prev.events],
    }));
    return newEv;
  };

  const guardNotFinalized = (): boolean => {
    if (isMatchFinalized) {
      onNotify('Partido finalizado: ya no se puede editar en el celular (solo en Modo DT)');
      return false;
    }
    return true;
  };

  const guardCanEditRosters = (): boolean => {
    if (!guardNotFinalized()) return false;
    if (!canEditRosters) {
      onNotify('Los titulares y rivales solo se editan al inicio (Previa) o en Entretiempo');
      return false;
    }
    return true;
  };

  const handleLoadScheduledMatch = (match: ScheduledMatch) => {
    if (!guardNotFinalized()) return;
    setSession((prev) => ({
      ...prev,
      scheduledId: match.id,
      date: match.date || TODAY,
      competition: match.competition || 'Liga Nacional',
      rival: match.rival || '',
      venue: match.venue || 'Local',
    }));
    setSavedBanner(null);
    onNotify(`Partido cargado: vs ${match.rival}`);
  };

  const handleAdvanceStage = () => {
    if (session.period === 'PRE') {
      const dirTxt = (session.dir1T || 'right') === 'right' ? 'Ataca Derecha' : 'Ataca Izquierda';
      const sec = 0;
      const ev: LiveAnalysisEvent = {
        id: `lev_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        timestampSec: sec,
        minuteNum: 1,
        timeDisplay: '00:00',
        period: '1T',
        category: 'Período',
        side: 'neutral',
        polarity: 'period',
        zoneLabel: 'General',
        detail: `Inicio 1er Tiempo (${dirTxt})`,
      };
      setSession((prev) => ({
        ...prev,
        elapsedSeconds: 0,
        period: '1T',
        running: true,
        events: [ev, ...prev.events],
      }));
      onNotify(`1er Tiempo iniciado (${dirTxt})`);
      return;
    }

    if (session.period === '1T') {
      setConfirmDialog({
        title: 'Cerrar 1er Tiempo',
        description: `Se pausará el minutero en ${formatMatchClock(session.elapsedSeconds)} y pasarás al Entretiempo.`,
        confirmLabel: 'Cerrar 1T',
        tone: 'gold',
        onConfirm: () => {
          pushEvent(
            {
              category: 'Período',
              side: 'neutral',
              polarity: 'period',
              zoneLabel: 'General',
              periodOverride: 'HT',
              detail: `Fin 1er Tiempo (${formatMatchClock(session.elapsedSeconds)})`,
            },
            { running: false, period: 'HT' }
          );
          onNotify('1er Tiempo cerrado · Entretiempo');
          setConfirmDialog(null);
        },
      });
      return;
    }

    if (session.period === 'HT') {
      const halfSec = Math.max(1, Number(session.halfMinutes) || 45) * 60;
      const nextSec = session.elapsedSeconds < halfSec ? halfSec : session.elapsedSeconds;
      const d2 = (session.dir1T || 'right') === 'right' ? 'left' : 'right';
      const dirTxt = d2 === 'right' ? 'Ataca Derecha' : 'Ataca Izquierda';
      const ev: LiveAnalysisEvent = {
        id: `lev_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        timestampSec: nextSec,
        minuteNum: getLiveMinuteNumber(nextSec, '2T'),
        timeDisplay: formatMatchClock(nextSec),
        period: '2T',
        category: 'Período',
        side: 'neutral',
        polarity: 'period',
        zoneLabel: 'General',
        detail: `Comienzo 2do Tiempo (${dirTxt})`,
      };
      setSession((prev) => ({
        ...prev,
        elapsedSeconds: nextSec,
        period: '2T',
        running: true,
        events: [ev, ...prev.events],
      }));
      onNotify(`2do Tiempo iniciado (${dirTxt})`);
      return;
    }

    if (session.period === '2T') {
      setConfirmDialog({
        title: 'Finalizar Partido',
        description: `Marcador actual: Mi Club ${session.goalsFor} - ${session.goalsAgainst} ${session.rival || 'Rival'}. Al finalizar se bloqueará la edición en el celular; solo podrás guardar el partido y completar datos post-partido en Modo DT.`,
        confirmLabel: 'Finalizar y Bloquear',
        tone: 'danger',
        onConfirm: () => {
          setSelectedZone(null);
          setLateralSheetWing(null);
          setQuickPlayerPrompt(null);
          setRosterSheetOpen(false);
          setSetupSheetOpen(false);
          setCardModalType(null);
          setSubModalOpen(false);
          pushEvent(
            {
              category: 'Período',
              side: 'neutral',
              polarity: 'period',
              zoneLabel: 'General',
              periodOverride: 'FT',
              detail: `Final del Partido (${session.goalsFor} - ${session.goalsAgainst})`,
            },
            { running: false, period: 'FT' }
          );
          onNotify('Partido finalizado · Bloqueado para edición en celular');
          setConfirmDialog(null);
        },
      });
    }
  };

  const handleToggleTimer = () => {
    if (session.period === 'PRE') {
      handleAdvanceStage();
      return;
    }
    if (session.period === 'HT' || session.period === 'FT') return;
    setSession((prev) => ({ ...prev, running: !prev.running }));
  };

  const handleNudgeClock = (deltaSec: number) => {
    if (!guardNotFinalized()) return;
    setSession((prev) => ({
      ...prev,
      elapsedSeconds: Math.max(0, (prev.elapsedSeconds || 0) + deltaSec),
    }));
  };

  const handleRecordEdgeEvent = (
    category: 'Córner' | 'Lateral' | 'Saque de Puerta',
    locationLabel: string,
    side: 'A Favor' | 'En Contra'
  ) => {
    if (!guardNotFinalized()) return;
    const polarity = side === 'A Favor' ? 'favor' : 'contra';
    const baseDetail = `${category} (${side}) • ${locationLabel}`;
    const ev = pushEvent({
      category,
      side,
      polarity,
      zoneLabel: locationLabel,
      baseDetail,
      detail: baseDetail,
    });
    onNotify(`${category} ${side} (${locationLabel}) · ${ev.minuteNum}'`);
  };

  const handleZoneAction = (
    zone: AnalysisZoneDef,
    action: 'Recuperación' | 'Pérdida' | 'Falta Favor' | 'Falta Contra'
  ) => {
    if (!guardNotFinalized()) return;
    setSelectedZone(null);
    if (action === 'Recuperación' || action === 'Pérdida') {
      const polarity = action === 'Recuperación' ? 'favor' : 'contra';
      const side = action === 'Recuperación' ? 'A Favor' : 'En Contra';
      const baseDetail = `${action} — ${zone.label}`;
      const ev = pushEvent({
        category: action,
        side,
        polarity,
        zoneId: zone.id,
        zoneLabel: zone.label,
        third: zone.third,
        baseDetail,
        detail: baseDetail,
      });
      if (action === 'Recuperación') {
        setShowAllSquadInPicker(false);
        setManualDorsalInput('');
        setManualNameInput('');
        setQuickPlayerPrompt({
          eventId: ev.id,
          title: '¿Quién recuperó el balón?',
          subtitle: `${zone.label} · ${ev.timeDisplay} (${ev.minuteNum}')`,
          mode: 'normal',
          team: 'ours',
        });
      } else {
        onNotify(`${action} (${zone.short}) · ${ev.minuteNum}'`);
      }
      return;
    }

    const side = action === 'Falta Favor' ? 'A Favor' : 'En Contra';
    const polarity = side === 'A Favor' ? 'favor' : 'contra';
    const baseDetail = `Falta (${side}) — ${zone.label}`;
    const ev = pushEvent({
      category: 'Falta',
      side,
      polarity,
      zoneId: zone.id,
      zoneLabel: zone.label,
      third: zone.third,
      baseDetail,
      detail: baseDetail,
    });
    setShowAllSquadInPicker(false);
    setManualDorsalInput('');
    setManualNameInput('');
    setQuickPlayerPrompt({
      eventId: ev.id,
      title: `Asignar Falta (${side})`,
      subtitle: `${zone.label} · ${ev.timeDisplay} (${ev.minuteNum}')`,
      mode: 'normal',
      team: 'ours',
    });
  };

  const handleQuickPadEvent = (
    category: 'Disparo al Arco' | 'Disparo Desviado',
    side: 'A Favor' | 'En Contra'
  ) => {
    if (!guardNotFinalized()) return;
    const polarity = side === 'A Favor' ? 'favor' : 'contra';
    const baseDetail = `${category} (${side})`;
    const ev = pushEvent({
      category,
      side,
      polarity,
      zoneLabel: 'Zona Ofensiva',
      baseDetail,
      detail: baseDetail,
    });
    if (side === 'A Favor') {
      setShowAllSquadInPicker(false);
      setManualDorsalInput('');
      setManualNameInput('');
      setQuickPlayerPrompt({
        eventId: ev.id,
        title: `¿Quién ejecutó el ${category}?`,
        subtitle: `${ev.timeDisplay} (${ev.minuteNum}')`,
        mode: 'normal',
        team: 'ours',
      });
    } else if ((session.rivalPlayers || []).length > 0) {
      setManualDorsalInput('');
      setManualNameInput('');
      setQuickPlayerPrompt({
        eventId: ev.id,
        title: `¿Qué rival ejecutó el ${category}? (Opcional)`,
        subtitle: `${session.rival || 'Rival'} · ${ev.timeDisplay} (${ev.minuteNum}')`,
        mode: 'normal',
        team: 'rival',
      });
    } else {
      onNotify(`${category} ${side} · ${ev.minuteNum}'`);
    }
  };

  const handleRecordGoal = (side: 'A Favor' | 'En Contra') => {
    if (!guardNotFinalized()) return;
    if (side === 'A Favor') {
      const baseDetail = 'Gol A Favor (Mi Club FC)';
      const ev = pushEvent(
        {
          category: 'Gol',
          side: 'A Favor',
          polarity: 'favor',
          zoneLabel: 'Área Rival',
          baseDetail,
          detail: baseDetail,
        },
        { goalsFor: (session.goalsFor || 0) + 1 }
      );
      setShowAllSquadInPicker(false);
      setManualDorsalInput('');
      setManualNameInput('');
      setQuickPlayerPrompt({
        eventId: ev.id,
        title: 'Gol A Favor — ¿Quién anotó?',
        subtitle: `${ev.timeDisplay} (${ev.minuteNum}') · Paso 1 de 2`,
        mode: 'goal_scorer',
        team: 'ours',
      });
    } else {
      const baseDetail = `Gol En Contra (${session.rival || 'Rival'})`;
      const ev = pushEvent(
        {
          category: 'Gol',
          side: 'En Contra',
          polarity: 'contra',
          zoneLabel: 'Área Propia',
          baseDetail,
          detail: baseDetail,
        },
        { goalsAgainst: (session.goalsAgainst || 0) + 1 }
      );
      if ((session.rivalPlayers || []).length > 0) {
        setManualDorsalInput('');
        setManualNameInput('');
        setQuickPlayerPrompt({
          eventId: ev.id,
          title: 'Gol En Contra — Jugador Rival (Opcional)',
          subtitle: `${session.rival || 'Rival'} · ${ev.timeDisplay} (${ev.minuteNum}')`,
          mode: 'normal',
          team: 'rival',
        });
      } else {
        onNotify(`Gol rival registrado · ${ev.minuteNum}'`);
      }
    }
  };

  const applyRivalExecutorToPrompt = (rivalExec: {
    id: string | null;
    number: number | null;
    name: string;
  }) => {
    if (!quickPlayerPrompt || !guardNotFinalized()) return;
    const tag = formatRivalPlayerTag({ number: rivalExec.number, name: rivalExec.name });
    if (!tag) {
      setQuickPlayerPrompt(null);
      return;
    }
    setSession((prev) => ({
      ...prev,
      events: prev.events.map((ev) =>
        ev.id === quickPlayerPrompt.eventId
          ? {
              ...ev,
              rivalPlayerId: rivalExec.id,
              rivalPlayerNumber: rivalExec.number,
              rivalPlayerName: rivalExec.name.trim(),
              detail: `${ev.baseDetail || ev.detail} • Rival ${tag}`,
            }
          : ev
      ),
    }));
    onNotify(`Asignado a rival ${tag}`);
    setQuickPlayerPrompt(null);
  };

  const applyExecutorToPrompt = (executor: {
    id: number | null;
    number: number | null;
    name: string;
  }) => {
    if (!quickPlayerPrompt || !guardNotFinalized()) return;
    const cleanName = executor.name.trim();
    const surname = cleanName ? cleanName.split(' ').slice(-1)[0] : '';
    const tagLabel =
      executor.number && surname
        ? `#${executor.number} ${surname}`
        : executor.number
          ? `#${executor.number}`
          : surname || 'Jugador';
    const fullName = cleanName || (executor.number ? `Dorsal #${executor.number}` : 'Jugador');

    if (quickPlayerPrompt.mode === 'goal_scorer') {
      setSession((prev) => ({
        ...prev,
        events: prev.events.map((ev) =>
          ev.id === quickPlayerPrompt.eventId
            ? {
                ...ev,
                playerId: executor.id,
                playerNumber: executor.number,
                playerName: fullName,
                scorerId: executor.id,
                detail: `Gol • ${tagLabel}`,
              }
            : ev
        ),
      }));
      setManualDorsalInput('');
      setManualNameInput('');
      setQuickPlayerPrompt({
        eventId: quickPlayerPrompt.eventId,
        title: '¿Quién dio la asistencia?',
        subtitle: `Gol de ${tagLabel} · Paso 2 de 2`,
        mode: 'goal_assist',
        team: 'ours',
        excludePlayerId: executor.id ?? undefined,
        excludeNumber: executor.number ?? undefined,
      });
      return;
    }

    if (quickPlayerPrompt.mode === 'goal_assist') {
      setSession((prev) => ({
        ...prev,
        events: prev.events.map((ev) => {
          if (ev.id !== quickPlayerPrompt.eventId) return ev;
          const scNum = ev.playerNumber ? `#${ev.playerNumber} ` : '';
          const scName = ev.playerName
            ? ev.playerName.replace(/^Dorsal #\d+$/i, '').trim().split(' ').slice(-1)[0]
            : '';
          const scorerTxt = `${scNum}${scName}`.trim() || 'Mi Club';
          return {
            ...ev,
            assistId: executor.id,
            assistNumber: executor.number,
            assistName: fullName,
            detail: `Gol • ${scorerTxt} (Asis: ${tagLabel})`,
          };
        }),
      }));
      onNotify(`Gol + asistencia de ${tagLabel}`);
      setQuickPlayerPrompt(null);
      return;
    }

    setSession((prev) => ({
      ...prev,
      events: prev.events.map((ev) =>
        ev.id === quickPlayerPrompt.eventId
          ? {
              ...ev,
              playerId: executor.id,
              playerNumber: executor.number,
              playerName: fullName,
              detail: `${ev.baseDetail || ev.detail} • ${tagLabel}`,
            }
          : ev
      ),
    }));
    onNotify(`Asignado a ${tagLabel}`);
    setQuickPlayerPrompt(null);
  };

  const handleAssignQuickPlayer = (player: Player) => {
    applyExecutorToPrompt({ id: player.id, number: player.number, name: player.name });
  };

  const handleAssignManualDorsal = (numVal: number | null, customName = '') => {
    const cleanNum = numVal && Number.isFinite(numVal) && numVal > 0 ? Math.trunc(numVal) : null;
    const cleanName = customName.trim();
    if (!cleanNum && !cleanName) {
      onNotify('Ingresa un dorsal o nombre para asignar');
      return;
    }
    if (quickPlayerPrompt?.team === 'rival') {
      const matchedRival = cleanNum
        ? (session.rivalPlayers || []).find((rp) => Number(rp.number) === cleanNum)
        : (session.rivalPlayers || []).find(
            (rp) => rp.name && rp.name.toLowerCase().includes(cleanName.toLowerCase())
          );
      applyRivalExecutorToPrompt({
        id: matchedRival?.id || null,
        number: cleanNum ?? matchedRival?.number ?? null,
        name: cleanName || matchedRival?.name || '',
      });
      return;
    }
    // Match against real squad if dorsal exists there
    const matchedSquad = cleanNum
      ? state.squad.find((p) => Number(p.number) === cleanNum)
      : state.squad.find((p) => p.name.toLowerCase().includes(cleanName.toLowerCase()));
    if (matchedSquad) {
      handleAssignQuickPlayer(matchedSquad);
      return;
    }
    if (cleanNum && cleanName) {
      setQuickRoster((prev) => {
        const next = prev.filter((r) => r.number !== cleanNum);
        return [{ number: cleanNum, name: cleanName }, ...next].slice(0, 25);
      });
    }
    applyExecutorToPrompt({ id: null, number: cleanNum, name: cleanName });
  };

  const openCardModal = (type: 'Amarilla' | 'Roja') => {
    if (!guardNotFinalized()) return;
    setCardModalType(type);
    setCardTeam('En Contra');
    setCardPlayerId('');
    setCardManualText('');
    setCardRivalId('');
    setCardRivalManualText('');
    setCardMinute(Math.max(1, curMin));
  };

  const handleConfirmCard = () => {
    if (!cardModalType || !guardNotFinalized()) return;
    const pid = cardTeam === 'En Contra' && cardPlayerId ? Number(cardPlayerId) : null;
    const p = pid ? state.squad.find((x) => x.id === pid) : null;
    const manualTxt = cardTeam === 'En Contra' ? cardManualText.trim() : '';
    const playerTag = p ? `#${p.number} ${p.name}` : manualTxt;

    const selectedRival =
      cardTeam === 'A Favor' && cardRivalId
        ? (session.rivalPlayers || []).find((rp) => rp.id === cardRivalId) || null
        : null;
    const rivalManual = cardTeam === 'A Favor' ? cardRivalManualText.trim() : '';
    const rivalTag = selectedRival
      ? formatRivalPlayerTag(selectedRival)
      : rivalManual;

    const detail =
      cardTeam === 'En Contra'
        ? `Tarjeta ${cardModalType} (Mi Club${playerTag ? `: ${playerTag}` : ''})`
        : `Tarjeta ${cardModalType} al Rival${rivalTag ? `: ${rivalTag}` : ''}`;

    pushEvent({
      category: cardModalType === 'Amarilla' ? 'Tarjeta Amarilla' : 'Tarjeta Roja',
      cardType: cardModalType,
      side: cardTeam,
      polarity: cardTeam === 'A Favor' ? 'amber' : 'contra',
      playerId: pid,
      playerNumber: p?.number || null,
      playerName: p?.name || manualTxt,
      rivalPlayerId: selectedRival?.id || null,
      rivalPlayerNumber: selectedRival?.number ?? null,
      rivalPlayerName: selectedRival?.name || rivalManual || undefined,
      zoneLabel: 'General',
      minuteNum: Math.max(1, cardMinute),
      detail,
    });
    onNotify(`Tarjeta ${cardModalType} registrada`);
    setCardModalType(null);
  };

  const openSubModal = () => {
    if (!guardNotFinalized()) return;
    const onPitchIds = new Set(onPitchPlayers.map((p) => p.id));
    const bench = state.squad.filter((p) => !onPitchIds.has(p.id));
    setSubOutId(String(onPitchPlayers[0]?.id || state.squad[0]?.id || ''));
    setSubInId(String(bench[0]?.id || state.squad[1]?.id || state.squad[0]?.id || ''));
    setSubOutManual('');
    setSubInManual('');
    setSubMinute(Math.max(1, curMin));
    setSubModalOpen(true);
  };

  const handleConfirmSub = () => {
    if (!guardNotFinalized()) return;
    if (state.squad.length === 0) {
      const outTxt = subOutManual.trim();
      const inTxt = subInManual.trim();
      if (!outTxt || !inTxt) {
        onNotify('Indica quién sale y quién entra');
        return;
      }
      pushEvent({
        category: 'Cambio',
        side: 'A Favor',
        polarity: 'favor',
        outId: null,
        inId: null,
        playerName: inTxt,
        zoneLabel: 'Banca',
        minuteNum: Math.max(1, subMinute),
        detail: `Cambio: Sale ${outTxt} -> Entra ${inTxt}`,
      });
      onNotify(`Cambio registrado (${subMinute}')`);
      setSubModalOpen(false);
      return;
    }
    const outId = Number(subOutId);
    const inId = Number(subInId);
    if (!outId || !inId) {
      onNotify('Selecciona el jugador que sale y el que entra');
      return;
    }
    const pOut = state.squad.find((x) => x.id === outId);
    const pIn = state.squad.find((x) => x.id === inId);
    pushEvent({
      category: 'Cambio',
      side: 'A Favor',
      polarity: 'favor',
      outId,
      inId,
      playerNumber: pIn?.number || null,
      playerName: pIn?.name || '',
      zoneLabel: 'Banca',
      minuteNum: Math.max(1, subMinute),
      detail: `Cambio: Sale #${pOut?.number ?? '-'} ${pOut?.name ?? '-'} -> Entra #${pIn?.number ?? '-'} ${pIn?.name ?? '-'}`,
    });
    onNotify(`Cambio registrado (${subMinute}')`);
    setSubModalOpen(false);
  };

  const handleDeleteEvent = (evId: string) => {
    if (!guardNotFinalized()) return;
    setSession((prev) => {
      const target = prev.events.find((e) => e.id === evId);
      let goalsFor = prev.goalsFor;
      let goalsAgainst = prev.goalsAgainst;
      if (target?.category === 'Gol') {
        if (target.side === 'A Favor') goalsFor = Math.max(0, goalsFor - 1);
        else goalsAgainst = Math.max(0, goalsAgainst - 1);
      }
      return {
        ...prev,
        goalsFor,
        goalsAgainst,
        events: prev.events.filter((e) => e.id !== evId),
      };
    });
    onNotify('Evento eliminado');
  };

  const handleUndoLast = () => {
    if (!guardNotFinalized()) return;
    if (session.events.length === 0) {
      onNotify('No hay eventos para deshacer');
      return;
    }
    handleDeleteEvent(session.events[0].id);
  };

  const handleAssignStarter = (entryIdx: number, newPidStr: string) => {
    if (!guardCanEditRosters()) return;
    const base = getSessionBaseSlots(session, state);
    const nextCp = JSON.parse(JSON.stringify(base.cpSlots));
    const nextSp = JSON.parse(JSON.stringify(base.spSlots));
    const entries = getCombinedLineupEntries(nextCp, nextSp);
    const entry = entries[entryIdx];
    if (!entry) return;
    const newPid = newPidStr ? Number(newPidStr) : null;
    const assignInArr = (arr: typeof nextCp, slotIdx: number | null) => {
      if (slotIdx === null || !arr[slotIdx]) return;
      if (newPid) {
        const dup = arr.find(
          (s: { playerId: number | null; slotIdx: number }) =>
            s.playerId === newPid && s.slotIdx !== slotIdx
        );
        if (dup) dup.playerId = arr[slotIdx].playerId;
      }
      arr[slotIdx].playerId = newPid;
    };
    assignInArr(nextCp, entry.cpSlotIdx);
    assignInArr(nextSp, entry.spSlotIdx);
    setSession((prev) => ({
      ...prev,
      submittedCpSlots: nextCp,
      submittedSpSlots: nextSp,
    }));
  };

  const handleToggleStarterPlayer = (playerId: number) => {
    if (!guardCanEditRosters()) return;
    const base = getSessionBaseSlots(session, state);
    const nextCp = JSON.parse(JSON.stringify(base.cpSlots));
    const nextSp = JSON.parse(JSON.stringify(base.spSlots));
    const entries = getCombinedLineupEntries(nextCp, nextSp);
    const existing = entries.find((e) => e.playerId === playerId);
    if (existing) {
      if (existing.cpSlotIdx !== null && nextCp[existing.cpSlotIdx]) {
        nextCp[existing.cpSlotIdx].playerId = null;
      }
      if (existing.spSlotIdx !== null && nextSp[existing.spSlotIdx]) {
        nextSp[existing.spSlotIdx].playerId = null;
      }
      setSession((prev) => ({ ...prev, submittedCpSlots: nextCp, submittedSpSlots: nextSp }));
      return;
    }
    const emptyEntry = entries.find((e) => !e.playerId);
    if (!emptyEntry) {
      onNotify('Ya tienes 11 titulares elegidos. Toca uno para sacarlo primero.');
      return;
    }
    if (emptyEntry.cpSlotIdx !== null && nextCp[emptyEntry.cpSlotIdx]) {
      nextCp[emptyEntry.cpSlotIdx].playerId = playerId;
    }
    if (emptyEntry.spSlotIdx !== null && nextSp[emptyEntry.spSlotIdx]) {
      nextSp[emptyEntry.spSlotIdx].playerId = playerId;
    }
    setSession((prev) => ({ ...prev, submittedCpSlots: nextCp, submittedSpSlots: nextSp }));
  };

  const handleAddCustomStarter = (numVal: number | null, nameVal: string) => {
    if (!guardCanEditRosters()) return;
    const cleanNum = numVal && Number.isFinite(numVal) && numVal > 0 ? Math.trunc(numVal) : null;
    const cleanName = nameVal.trim();
    if (!cleanNum && !cleanName) {
      onNotify('Ingresa al menos un dorsal o un nombre');
      return;
    }
    setSession((prev) => {
      const current = prev.customStarters || [];
      if (current.length >= 11 && !(cleanNum && current.some((x) => x.number === cleanNum))) {
        onNotify('Máximo 11 titulares');
        return prev;
      }
      if (cleanNum) {
        const idx = current.findIndex((x) => x.number === cleanNum);
        if (idx !== -1) {
          const updated = [...current];
          updated[idx] = { ...updated[idx], name: cleanName || updated[idx].name };
          return { ...prev, customStarters: updated };
        }
      }
      const nextItem: CustomStarterEntry = {
        id: `cs_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        number: cleanNum,
        name: cleanName,
      };
      return { ...prev, customStarters: [...current, nextItem] };
    });
    setCustomStarterNumInput('');
    setCustomStarterNameInput('');
  };

  const handleRemoveCustomStarter = (id: string) => {
    if (!guardCanEditRosters()) return;
    setSession((prev) => ({
      ...prev,
      customStarters: (prev.customStarters || []).filter((x) => x.id !== id),
    }));
  };

  const handleAddRivalPlayer = (numVal: number | null, nameVal: string) => {
    if (!guardCanEditRosters()) return;
    const cleanNum = numVal && Number.isFinite(numVal) && numVal > 0 ? Math.trunc(numVal) : null;
    const cleanName = nameVal.trim();
    if (!cleanNum && !cleanName) {
      onNotify('Puedes ingresar solo dorsal, solo nombre, ambos o dejar vacío');
      return;
    }
    setSession((prev) => {
      const current = prev.rivalPlayers || [];
      if (cleanNum) {
        const idx = current.findIndex((rp) => Number(rp.number) === cleanNum);
        if (idx !== -1) {
          const updated = [...current];
          updated[idx] = {
            ...updated[idx],
            name: cleanName || updated[idx].name || '',
          };
          return { ...prev, rivalPlayers: updated };
        }
      }
      const entry: RivalPlayerEntry = {
        id: `rp_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        number: cleanNum,
        name: cleanName,
      };
      return { ...prev, rivalPlayers: [...current, entry] };
    });
    setRivalNumInput('');
    setRivalNameInput('');
  };

  const handleUpdateRivalPlayerName = (id: string, name: string) => {
    if (!guardCanEditRosters()) return;
    setSession((prev) => ({
      ...prev,
      rivalPlayers: (prev.rivalPlayers || []).map((rp) =>
        rp.id === id ? { ...rp, name } : rp
      ),
    }));
  };

  const handleRemoveRivalPlayer = (id: string) => {
    if (!guardCanEditRosters()) return;
    setSession((prev) => ({
      ...prev,
      rivalPlayers: (prev.rivalPlayers || []).filter((rp) => rp.id !== id),
    }));
  };

  const handleRequestSaveMatch = () => {
    if (!session.rival.trim() && !isMatchFinalized) {
      setSetupSheetOpen(true);
      onNotify('Ingresa o elige el rival antes de guardar el partido');
      return;
    }
    const effectiveRival = session.rival.trim() || 'Rival';
    setConfirmDialog({
      title: 'Guardar Partido en Historial',
      description: `Se guardará Mi Club ${session.goalsFor} - ${session.goalsAgainst} ${effectiveRival} con ${session.events.length} eventos registrados y estadísticas completas para el portal DT.`,
      confirmLabel: 'Guardar Partido',
      tone: 'emerald',
      onConfirm: () => {
        const pausedSession: LiveMatchSession = {
          ...session,
          rival: effectiveRival,
          running: false,
        };
        const record = buildSavedPlayedMatchRecord(pausedSession, state);
        onSaveMatch(record, pausedSession.scheduledId);
        const remainingUpcoming = upcomingMatches.filter((m) => m.id !== pausedSession.scheduledId);
        clearMobileLiveSession();
        setSession(createDefaultMobileLiveSession(remainingUpcoming[0] || null));
        setSavedBanner({
          rival: record.rival,
          score: `${record.goalsFor} - ${record.goalsAgainst}`,
        });
        setConfirmDialog(null);
      },
    });
  };

  const handleRequestReset = () => {
    setConfirmDialog({
      title: 'Reiniciar Análisis en Vivo',
      description: 'Se borrará el reloj y todos los eventos de esta sesión sin guardarlos.',
      confirmLabel: 'Reiniciar',
      tone: 'danger',
      onConfirm: () => {
        clearMobileLiveSession();
        setSession(createDefaultMobileLiveSession(upcomingMatches[0] || null));
        setSavedBanner(null);
        onNotify('Sesión reiniciada');
        setConfirmDialog(null);
      },
    });
  };

  const renderCornerBtn = (endSide: 'left' | 'right', verticalPos: 'top' | 'bottom') => {
    const isAttackingEnd =
      (endSide === 'right' && activeDir === 'right') ||
      (endSide === 'left' && activeDir === 'left');
    const side: 'A Favor' | 'En Contra' = isAttackingEnd ? 'A Favor' : 'En Contra';
    const wing =
      activeDir === 'right'
        ? verticalPos === 'top'
          ? 'Izq'
          : 'Der'
        : verticalPos === 'top'
          ? 'Der'
          : 'Izq';
    const zoneLabel = `${isAttackingEnd ? 'Córner Ofensivo' : 'Córner Defensivo'} (${wing})`;
    return (
      <button
        type="button"
        disabled={isMatchFinalized}
        onClick={() => handleRecordEdgeEvent('Córner', zoneLabel, side)}
        className={`min-h-[44px] px-2 rounded-xl border text-[11px] font-bold flex flex-col items-center justify-center leading-tight active:scale-[0.97] transition-transform disabled:opacity-40 disabled:pointer-events-none ${
          isAttackingEnd
            ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200 hover:bg-emerald-500/25'
            : 'bg-rose-500/15 border-rose-400/40 text-rose-200 hover:bg-rose-500/25'
        }`}
      >
        <span className="text-[9px] uppercase tracking-wider opacity-80">
          {isAttackingEnd ? 'Of.' : 'Def.'} {wing}
        </span>
        <span>Córner {isAttackingEnd ? '+' : '-'}</span>
      </button>
    );
  };

  const renderLateralTrigger = (verticalPos: 'top' | 'bottom') => {
    const wingName =
      activeDir === 'right'
        ? verticalPos === 'top'
          ? 'Izquierda'
          : 'Derecha'
        : verticalPos === 'top'
          ? 'Derecha'
          : 'Izquierda';
    return (
      <button
        type="button"
        disabled={isMatchFinalized}
        onClick={() => {
          if (!guardNotFinalized()) return;
          setLateralSheetWing(verticalPos);
        }}
        className="min-h-[44px] px-2.5 rounded-xl bg-[#161B26] border border-white/15 hover:border-[#F3D27A]/50 text-slate-100 text-[11px] font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform disabled:opacity-40 disabled:pointer-events-none"
      >
        <ArrowLeftRight className="w-3.5 h-3.5 text-[#F3D27A] shrink-0" />
        <span className="truncate">Lateral Banda {wingName}</span>
      </button>
    );
  };

  const renderGoalKickBtn = (endSide: 'left' | 'right') => {
    const isRivalGoal =
      (endSide === 'right' && activeDir === 'right') ||
      (endSide === 'left' && activeDir === 'left');
    if (isRivalGoal) {
      return (
        <button
          type="button"
          disabled={isMatchFinalized}
          onClick={() => handleRecordEdgeEvent('Saque de Puerta', 'Arco Rival', 'En Contra')}
          className="min-h-[44px] rounded-xl bg-rose-500/12 border border-rose-400/35 text-rose-200 text-xs font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none"
        >
          <span>Saque Puerta Rival (-)</span>
        </button>
      );
    }
    return (
      <button
        type="button"
        disabled={isMatchFinalized}
        onClick={() => handleRecordEdgeEvent('Saque de Puerta', 'Arco Propio', 'A Favor')}
        className="min-h-[44px] rounded-xl bg-emerald-500/12 border border-emerald-400/35 text-emerald-200 text-xs font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none"
      >
        <span>Saque Puerta Propio (+)</span>
      </button>
    );
  };

  const lateralModalCols =
    activeDir === 'right' ? LATERAL_COLUMNS : [...LATERAL_COLUMNS].reverse();
  const lateralModalWingShort =
    lateralSheetWing === null
      ? ''
      : activeDir === 'right'
        ? lateralSheetWing === 'top'
          ? 'Izq'
          : 'Der'
        : lateralSheetWing === 'top'
          ? 'Der'
          : 'Izq';

  const lastEvent = session.events[0] || null;
  const onPitchIdSet = useMemo(() => new Set(onPitchPlayers.map((p) => p.id)), [onPitchPlayers]);
  const benchPlayers = useMemo(
    () => state.squad.filter((p) => !onPitchIdSet.has(p.id)),
    [state.squad, onPitchIdSet]
  );

  const stageLabel =
    session.period === 'PRE'
      ? 'Iniciar 1T'
      : session.period === '1T'
        ? 'Terminar 1T'
        : session.period === 'HT'
          ? `Iniciar 2T (${session.halfMinutes}:00)`
          : session.period === '2T'
            ? 'Finalizar'
            : 'Guardar Partido';

  const starterIdSet = useMemo(
    () =>
      new Set(
        lineupEntries.map((e) => e.playerId).filter((id): id is number => Boolean(id))
      ),
    [lineupEntries]
  );
  const startersCount =
    state.squad.length > 0 ? starterIdSet.size : (session.customStarters || []).length;
  const rivalPlayersCount = (session.rivalPlayers || []).length;

  return (
    <div className="flex flex-col h-full w-full bg-[#090B10] text-slate-100 relative overflow-hidden">
      {/* Compact Sticky Top Header (48px) */}
      <header className="h-12 px-3 bg-[#0B0D11] border-b border-white/10 flex items-center justify-between gap-2 shrink-0 z-20">
        <div className="flex items-center gap-2 min-w-0">
          <FutbolInLogo className="h-6 w-auto shrink-0" uid="mob_coach_hdr" />
          <div className="min-w-0">
            <div className="text-xs font-display font-bold text-[#F3D27A] truncate leading-tight">
              {coachAccount ? `${coachAccount.role} · ${coachAccount.fullName}` : 'DT · Partido en Vivo'}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {!isMatchFinalized && (
            <button
              type="button"
              onClick={() => setSetupSheetOpen(true)}
              aria-label="Configurar partido"
              className="min-h-[38px] min-w-[38px] px-2 rounded-lg bg-white/8 hover:bg-white/14 text-slate-200 text-[11px] font-semibold flex items-center justify-center gap-1 whitespace-nowrap"
            >
              <Settings2 className="w-3.5 h-3.5 text-[#F3D27A]" />
              <span>Partido</span>
            </button>
          )}
          <button
            type="button"
            onClick={onExit}
            aria-label="Salir del modo cuerpo técnico"
            className="min-h-[38px] px-2.5 rounded-lg bg-white/8 hover:bg-white/14 text-slate-300 hover:text-white text-[11px] font-semibold flex items-center gap-1 whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Salir</span>
          </button>
        </div>
      </header>

      {/* Scrollable Main Content */}
      <main className="flex-1 overflow-y-auto px-3 pt-3 pb-20 space-y-3">
        {/* Saved confirmation banner */}
        {savedBanner && (
          <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/35 px-3 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-emerald-200 min-w-0">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="truncate">
                Guardado: <strong>vs {savedBanner.rival}</strong> ({savedBanner.score}) en Historial
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSavedBanner(null)}
              className="text-emerald-300 p-1"
              aria-label="Cerrar aviso"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Strict Lock Banner once Match is Finalized (FT) */}
        {isMatchFinalized && (
          <div className="rounded-2xl bg-[#C58F24]/15 border border-[#F3D27A]/50 p-3 space-y-2">
            <div className="flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-[#F3D27A] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <div className="text-xs font-display font-bold text-[#F3D27A]">
                  Partido Finalizado · Bloqueado en Celular
                </div>
                <p className="text-[11px] text-slate-200 leading-snug mt-0.5">
                  Ya no se pueden editar datos ni eventos en el celular. Guarda el partido para completar o editar datos post-partido en Modo DT.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRequestSaveMatch}
              className="w-full min-h-[44px] rounded-xl bg-[#C58F24] hover:bg-[#d69d2c] text-[#07080B] font-display text-xs font-extrabold flex items-center justify-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              Guardar Partido en Historial
            </button>
          </div>
        )}

        {/* Live Scoreboard & Timer Card */}
        <section className="rounded-2xl bg-[#11151D] border border-white/10 p-3 space-y-2.5">
          {/* Match header line */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={isMatchFinalized}
              onClick={() => setSetupSheetOpen(true)}
              className="flex items-center gap-1.5 text-left min-w-0 group disabled:pointer-events-none"
            >
              <Calendar className="w-3.5 h-3.5 text-[#F3D27A] shrink-0" />
              <span className="text-[11px] text-slate-300 truncate group-hover:text-white">
                {session.competition || 'Liga Nacional'} · {session.venue} ·{' '}
                {formatShortDateEs(session.date || TODAY)}
              </span>
            </button>
            {isMatchFinalized ? (
              <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 shrink-0">
                <Lock className="w-3 h-3 text-[#F3D27A]" />
                Solo lectura
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setSetupSheetOpen(true)}
                className="text-[11px] font-bold text-[#F3D27A] whitespace-nowrap shrink-0"
              >
                Cambiar →
              </button>
            )}
          </div>

          {/* Score + Clock */}
          <div className="flex items-center justify-between gap-2 py-1 border-y border-white/[0.08]">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Marcador en Vivo
              </div>
              <div className="flex items-baseline gap-1.5 mt-0.5 flex-wrap">
                <span className="text-xs font-semibold text-slate-200">Mi Club</span>
                <span className="font-mono tabular-nums text-2xl font-extrabold text-white tracking-tight">
                  {session.goalsFor} - {session.goalsAgainst}
                </span>
                <span className="text-xs font-semibold text-[#F3D27A] truncate max-w-[115px]">
                  {session.rival || 'Sin rival'}
                </span>
              </div>
            </div>

            <div className="text-right shrink-0">
              <div
                className={`font-mono tabular-nums text-2xl font-extrabold leading-none ${
                  session.running ? 'text-emerald-400' : 'text-white'
                }`}
              >
                {formatMatchClock(session.elapsedSeconds)}
              </div>
              <div className="text-[11px] font-semibold text-slate-400 mt-1 font-mono tabular-nums">
                {periodLabelText(session.period)} · Min {curMin}'
              </div>
            </div>
          </div>

          {/* Clock Controls */}
          <div className="flex items-center gap-1.5">
            {(session.period === '1T' || session.period === '2T') && (
              <button
                type="button"
                onClick={handleToggleTimer}
                className="min-h-[44px] px-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                {session.running ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-amber-300" />
                    Pausar
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
                    Reanudar
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={session.period === 'FT' ? handleRequestSaveMatch : handleAdvanceStage}
              className={`flex-1 min-h-[44px] px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 whitespace-nowrap active:scale-[0.98] transition-transform ${
                session.period === 'PRE'
                  ? 'bg-emerald-500 hover:bg-emerald-400 text-[#07080B]'
                  : session.period === '1T'
                    ? 'bg-[#C58F24] hover:bg-[#d69d2c] text-[#07080B]'
                    : session.period === 'HT'
                      ? 'bg-sky-500 hover:bg-sky-400 text-[#07080B]'
                      : session.period === '2T'
                        ? 'bg-rose-500 hover:bg-rose-400 text-white'
                        : 'bg-[#C58F24] hover:bg-[#d69d2c] text-[#07080B]'
              }`}
            >
              {session.period === 'FT' && <Save className="w-3.5 h-3.5" />}
              <span>{stageLabel}</span>
            </button>

            <button
              type="button"
              disabled={isMatchFinalized}
              onClick={() => handleNudgeClock(-60)}
              className="min-h-[44px] min-w-[42px] rounded-xl bg-white/6 hover:bg-white/12 text-slate-300 font-mono text-[11px] font-bold disabled:opacity-35 disabled:pointer-events-none"
              title="Restar 1 minuto"
            >
              -1m
            </button>
            <button
              type="button"
              disabled={isMatchFinalized}
              onClick={() => handleNudgeClock(60)}
              className="min-h-[44px] min-w-[42px] rounded-xl bg-white/6 hover:bg-white/12 text-slate-300 font-mono text-[11px] font-bold disabled:opacity-35 disabled:pointer-events-none"
              title="Sumar 1 minuto"
            >
              +1m
            </button>
          </div>
        </section>

        {/* ================= TAB 1: CANCHA (LIVE TAGGER) ================= */}
        {activeTab === 'pitch' && (
          <div className="space-y-3">
            {/* Pre-Match & Halftime Starters + Rival Roster Bar */}
            {!isMatchFinalized && (
              <div
                className={`rounded-xl px-3 py-2.5 border flex items-center justify-between gap-2 ${
                  canEditRosters
                    ? 'bg-[#C58F24]/12 border-[#F3D27A]/40'
                    : 'bg-[#11151D] border-white/10'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                    <UserCheck className="w-3.5 h-3.5 text-[#F3D27A] shrink-0" />
                    <span className="truncate">
                      Titulares ({startersCount}/11) · Rival ({rivalPlayersCount})
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 truncate mt-0.5">
                    {canEditRosters
                      ? session.period === 'PRE'
                        ? 'Inicio: elige tus titulares y rival (nº/nombre opcional)'
                        : 'Entretiempo: puedes ajustar titulares o datos rivales'
                      : 'Solo editable en Previa o Entretiempo'}
                  </div>
                </div>
                {canEditRosters ? (
                  <button
                    type="button"
                    onClick={() => {
                      setRosterSheetTab('starters');
                      setRosterSheetOpen(true);
                    }}
                    className="min-h-[38px] px-3 rounded-lg bg-[#C58F24] text-[#07080B] text-[11px] font-extrabold whitespace-nowrap shrink-0 active:scale-[0.97]"
                  >
                    Configurar
                  </button>
                ) : (
                  <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 shrink-0">
                    <Lock className="w-3 h-3" />
                    En juego
                  </span>
                )}
              </div>
            )}

            {/* Attack Direction Strip */}
            <div className="rounded-xl bg-[#11151D] border border-white/10 px-3 py-2 flex items-center justify-between gap-2 text-[11px]">
              <span
                className={`font-bold ${activeDir === 'right' ? 'text-emerald-400' : 'text-rose-400'}`}
              >
                {activeDir === 'right' ? '← Defendemos' : '← Atacamos'}
              </span>
              <button
                type="button"
                disabled={isMatchFinalized}
                onClick={() => {
                  if (!guardNotFinalized()) return;
                  const nextDir = session.dir1T === 'right' ? 'left' : 'right';
                  setSession((prev) => ({ ...prev, dir1T: nextDir }));
                  onNotify(
                    `1T: ${nextDir === 'right' ? 'Ataca Derecha' : 'Ataca Izquierda'} · 2T automático invertido`
                  );
                }}
                className="px-2 py-1 rounded-lg bg-white/8 hover:bg-white/14 text-[#F3D27A] font-semibold flex items-center gap-1 whitespace-nowrap disabled:opacity-40 disabled:pointer-events-none"
              >
                <ArrowLeftRight className="w-3 h-3" />
                <span>
                  {activeDir === 'right' ? 'Ataca Der' : 'Ataca Izq'} (
                  {session.period === '2T' || session.period === 'FT' ? '2T Auto' : '1T'})
                </span>
              </button>
              <span
                className={`font-bold ${activeDir === 'right' ? 'text-rose-400' : 'text-emerald-400'}`}
              >
                {activeDir === 'right' ? 'Atacamos →' : 'Defendemos →'}
              </span>
            </div>

            {/* Interactive Tactical Pitch + Edges */}
            <section className="rounded-2xl bg-[#11151D] border border-white/10 p-2.5 space-y-2">
              {/* Top Edge: Corners + Top Lateral Band */}
              <div className="grid grid-cols-[1fr_1.6fr_1fr] gap-1.5">
                {renderCornerBtn('left', 'top')}
                {renderLateralTrigger('top')}
                {renderCornerBtn('right', 'top')}
              </div>

              {/* 12 Tactical Pitch Zones (4 cols x 3 rows) */}
              <div className="relative rounded-xl overflow-hidden bg-gradient-to-b from-[#166534] via-[#15803D] to-[#166534] border-2 border-white/40 p-1.5">
                {/* Subtle Pitch Lines SVG */}
                <svg
                  viewBox="0 0 400 240"
                  className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <line x1="200" y1="0" x2="200" y2="240" stroke="white" strokeWidth="2" />
                  <circle cx="200" cy="120" r="36" fill="none" stroke="white" strokeWidth="2" />
                  <rect x="0" y="55" width="54" height="130" fill="none" stroke="white" strokeWidth="2" />
                  <rect x="346" y="55" width="54" height="130" fill="none" stroke="white" strokeWidth="2" />
                </svg>

                <div className="relative grid grid-cols-4 gap-1">
                  {displayZones.map((z) => {
                    const zc = pitchStats.zoneCounts[z.id] || { rec: 0, per: 0, foul: 0 };
                    const totalZ = zc.rec + zc.per + zc.foul;
                    return (
                      <button
                        key={z.id}
                        type="button"
                        disabled={isMatchFinalized}
                        onClick={() => {
                          if (!guardNotFinalized()) return;
                          setSelectedZone(z);
                        }}
                        className={`min-h-[62px] rounded-lg px-1 py-1.5 border text-center flex flex-col items-center justify-between active:scale-[0.96] transition-all disabled:opacity-55 disabled:pointer-events-none ${
                          totalZ > 0
                            ? 'bg-black/45 border-[#F3D27A]/70 text-white'
                            : 'bg-black/25 border-white/25 text-white/95 hover:bg-black/40'
                        }`}
                      >
                        <span className="text-[10px] font-bold leading-tight line-clamp-2">
                          {z.short}
                        </span>
                        <div className="flex items-center justify-center gap-1 font-mono tabular-nums text-[9px] font-bold mt-1">
                          <span className={zc.rec ? 'text-emerald-300' : 'text-white/50'}>
                            R{zc.rec}
                          </span>
                          <span className={zc.per ? 'text-rose-300' : 'text-white/50'}>
                            P{zc.per}
                          </span>
                          <span className={zc.foul ? 'text-amber-300' : 'text-white/50'}>
                            F{zc.foul}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Edge: Corners + Bottom Lateral Band */}
              <div className="grid grid-cols-[1fr_1.6fr_1fr] gap-1.5">
                {renderCornerBtn('left', 'bottom')}
                {renderLateralTrigger('bottom')}
                {renderCornerBtn('right', 'bottom')}
              </div>

              {/* Goal Kicks */}
              <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                {renderGoalKickBtn('left')}
                {renderGoalKickBtn('right')}
              </div>
            </section>

            {/* Quick Action Pad (Shots, Goals, Cards, Subs) */}
            <section className="grid grid-cols-2 gap-2">
              {/* Shot on Target */}
              <div className="rounded-2xl bg-[#11151D] border border-white/10 p-2.5 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-slate-200">Tiro al Arco</span>
                  <span className="font-mono tabular-nums text-[#F3D27A]">
                    {pitchStats.shotOnFavor}-{pitchStats.shotOnContra}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    disabled={isMatchFinalized}
                    onClick={() => handleQuickPadEvent('Disparo al Arco', 'A Favor')}
                    className="min-h-[44px] rounded-xl bg-emerald-500/18 border border-emerald-400/40 text-emerald-200 text-xs font-bold active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none"
                  >
                    Favor
                  </button>
                  <button
                    type="button"
                    disabled={isMatchFinalized}
                    onClick={() => handleQuickPadEvent('Disparo al Arco', 'En Contra')}
                    className="min-h-[44px] rounded-xl bg-rose-500/18 border border-rose-400/40 text-rose-200 text-xs font-bold active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none"
                  >
                    Contra
                  </button>
                </div>
              </div>

              {/* Shot Off Target */}
              <div className="rounded-2xl bg-[#11151D] border border-white/10 p-2.5 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-slate-200">Desviado</span>
                  <span className="font-mono tabular-nums text-[#F3D27A]">
                    {pitchStats.shotOffFavor}-{pitchStats.shotOffContra}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    disabled={isMatchFinalized}
                    onClick={() => handleQuickPadEvent('Disparo Desviado', 'A Favor')}
                    className="min-h-[44px] rounded-xl bg-emerald-500/18 border border-emerald-400/40 text-emerald-200 text-xs font-bold active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none"
                  >
                    Favor
                  </button>
                  <button
                    type="button"
                    disabled={isMatchFinalized}
                    onClick={() => handleQuickPadEvent('Disparo Desviado', 'En Contra')}
                    className="min-h-[44px] rounded-xl bg-rose-500/18 border border-rose-400/40 text-rose-200 text-xs font-bold active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none"
                  >
                    Contra
                  </button>
                </div>
              </div>

              {/* Goals */}
              <div className="rounded-2xl bg-[#11151D] border border-white/10 p-2.5 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-slate-200">Gol (+ Asist.)</span>
                  <span className="font-mono tabular-nums text-[#F3D27A]">
                    {session.goalsFor}-{session.goalsAgainst}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    disabled={isMatchFinalized}
                    onClick={() => handleRecordGoal('A Favor')}
                    className="min-h-[44px] rounded-xl bg-emerald-500 text-[#07080B] text-xs font-extrabold active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none"
                  >
                    + Gol
                  </button>
                  <button
                    type="button"
                    disabled={isMatchFinalized}
                    onClick={() => handleRecordGoal('En Contra')}
                    className="min-h-[44px] rounded-xl bg-rose-500 text-white text-xs font-extrabold active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none"
                  >
                    Rival
                  </button>
                </div>
              </div>

              {/* Cards & Subs */}
              <div className="rounded-2xl bg-[#11151D] border border-white/10 p-2.5 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="text-slate-200">Tarj. / Cambio</span>
                  <span className="font-mono tabular-nums text-slate-400">{pitchStats.subs} cb</span>
                </div>
                <div className="grid grid-cols-3 gap-1">
                  <button
                    type="button"
                    disabled={isMatchFinalized}
                    onClick={() => openCardModal('Amarilla')}
                    className="min-h-[44px] rounded-xl bg-amber-400/20 border border-amber-400/45 text-amber-200 text-[11px] font-bold active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none"
                  >
                    Ama.
                  </button>
                  <button
                    type="button"
                    disabled={isMatchFinalized}
                    onClick={() => openCardModal('Roja')}
                    className="min-h-[44px] rounded-xl bg-rose-500/20 border border-rose-400/45 text-rose-200 text-[11px] font-bold active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none"
                  >
                    Roja
                  </button>
                  <button
                    type="button"
                    disabled={isMatchFinalized}
                    onClick={openSubModal}
                    className="min-h-[44px] rounded-xl bg-sky-500/20 border border-sky-400/45 text-sky-200 text-[11px] font-bold active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none"
                  >
                    Camb.
                  </button>
                </div>
              </div>
            </section>

            {/* Latest Event + Undo Bar */}
            <div className="rounded-xl bg-[#11151D] border border-white/10 px-3 py-2 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Último evento ({session.events.length})
                </div>
                <div className="text-xs font-semibold text-white truncate">
                  {lastEvent
                    ? `${lastEvent.minuteNum}' · ${lastEvent.detail}`
                    : 'Toca cualquier zona de la cancha para registrar'}
                </div>
              </div>
              <button
                type="button"
                disabled={!lastEvent || isMatchFinalized}
                onClick={handleUndoLast}
                className="min-h-[40px] px-2.5 rounded-lg bg-white/8 hover:bg-white/14 disabled:opacity-35 disabled:pointer-events-none text-slate-200 text-xs font-bold flex items-center gap-1 shrink-0"
              >
                <Undo2 className="w-3.5 h-3.5" />
                Deshacer
              </button>
            </div>
          </div>
        )}

        {/* ================= TAB 2: MAPA DE CALOR EN VIVO ================= */}
        {activeTab === 'heatmap' && (
          <div className="space-y-3">
            {/* Period Filter */}
            <div className="grid grid-cols-3 gap-1.5 bg-[#11151D] p-1 rounded-xl border border-white/10">
              {(['ALL', '1T', '2T'] as StatsPeriodFilter[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setHeatmapPeriod(p)}
                  className={`min-h-[40px] rounded-lg text-xs font-bold transition-colors ${
                    heatmapPeriod === p
                      ? 'bg-[#C58F24] text-[#07080B]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {p === 'ALL' ? 'Completo' : p === '1T' ? '1er Tiempo' : '2do Tiempo'}
                </button>
              ))}
            </div>

            {/* Event Type Filter */}
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {(
                [
                  { k: 'ALL', l: 'Impacto Total' },
                  { k: 'Recuperación', l: 'Recuperaciones' },
                  { k: 'Pérdida', l: 'Pérdidas' },
                  { k: 'Falta', l: 'Faltas' },
                  { k: 'Lateral', l: 'Laterales' },
                  { k: 'SetPieces', l: 'Córners/Saques' },
                  { k: 'Remates', l: 'Remates/Goles' },
                ] as { k: HeatmapEventFilter; l: string }[]
              ).map((f) => (
                <button
                  key={f.k}
                  type="button"
                  onClick={() => setHeatmapFilter(f.k)}
                  className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap border ${
                    heatmapFilter === f.k
                      ? 'bg-[#F3D27A] text-[#07080B] border-[#F3D27A]'
                      : 'bg-[#11151D] text-slate-300 border-white/10'
                  }`}
                >
                  {f.l}
                </button>
              ))}
            </div>

            {/* Key Insights */}
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-[#11151D] border border-white/10 p-3">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">
                  Eventos Filtrados
                </div>
                <div className="font-mono tabular-nums text-lg font-bold text-white mt-0.5">
                  {heatmapData.totalFiltered} acciones
                </div>
              </div>
              <div className="rounded-xl bg-[#11151D] border border-white/10 p-3">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">
                  Mayor Impacto
                </div>
                <div className="text-xs font-bold text-[#F3D27A] mt-1 truncate">
                  {heatmapData.topLabel}
                  {heatmapData.topCount > 0
                    ? ` (${heatmapData.topCount} · ${heatmapData.topPct}%)`
                    : ''}
                </div>
              </div>
              <div className="rounded-xl bg-[#11151D] border border-white/10 p-3">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">
                  Tercios (Def / MP / MR / Of)
                </div>
                <div className="font-mono tabular-nums text-xs font-bold text-slate-100 mt-1">
                  {heatmapData.thirdPct.Defensivo}% · {heatmapData.thirdPct['Medio Propio']}% ·{' '}
                  {heatmapData.thirdPct['Medio Rival']}% · {heatmapData.thirdPct.Ofensivo}%
                </div>
              </div>
              <div className="rounded-xl bg-[#11151D] border border-white/10 p-3">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">
                  Carriles (Izq / Cen / Der)
                </div>
                <div className="font-mono tabular-nums text-xs font-bold text-slate-100 mt-1">
                  {heatmapData.lanePct.Izquierda}% · {heatmapData.lanePct.Centro}% ·{' '}
                  {heatmapData.lanePct.Derecha}%
                </div>
              </div>
            </div>

            {/* Normalized Pitch Heatmap */}
            <section className="rounded-2xl bg-[#11151D] border border-white/10 p-2.5 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-300 px-1">
                <span className="text-emerald-400">← Defendemos</span>
                <span>Normalizado (1T+2T)</span>
                <span className="text-rose-400">Atacamos →</span>
              </div>

              <div className="grid grid-cols-4 gap-1 rounded-xl bg-[#14532D] border border-white/30 p-1.5">
                {heatmapData.zones.map((z) => {
                  const isHot = z.count > 0 && z.count === heatmapData.maxZone;
                  return (
                    <div
                      key={z.id}
                      style={{
                        backgroundColor: getHeatCellBg(z.count, heatmapData.maxZone, heatmapFilter),
                      }}
                      className={`min-h-[68px] rounded-lg p-1.5 border flex flex-col items-center justify-between text-center ${
                        isHot ? 'border-[#F3D27A] ring-1 ring-[#F3D27A]/60' : 'border-white/20'
                      }`}
                    >
                      <span className="text-[9px] font-semibold text-white/90 leading-tight">
                        {z.short}
                      </span>
                      <span className="font-mono tabular-nums text-base font-extrabold text-white">
                        {z.count}
                      </span>
                      <span className="font-mono tabular-nums text-[9px] text-white/80">
                        {z.pct}%
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-1.5 text-[11px] pt-1">
                <div className="rounded-lg bg-white/5 px-2.5 py-2 flex items-center justify-between">
                  <span className="text-slate-400">Córners Of. / Def.</span>
                  <span className="font-mono tabular-nums font-bold text-white">
                    {heatmapData.corners['Córner Ofensivo (Izq)'] +
                      heatmapData.corners['Córner Ofensivo (Der)']}{' '}
                    /{' '}
                    {heatmapData.corners['Córner Defensivo (Izq)'] +
                      heatmapData.corners['Córner Defensivo (Der)']}
                  </span>
                </div>
                <div className="rounded-lg bg-white/5 px-2.5 py-2 flex items-center justify-between">
                  <span className="text-slate-400">Saques Prop / Riv</span>
                  <span className="font-mono tabular-nums font-bold text-white">
                    {heatmapData.goalsBox['Arco Propio']} / {heatmapData.goalsBox['Arco Rival']}
                  </span>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================= TAB 3: ESTADÍSTICAS Y TITULARES ================= */}
        {activeTab === 'stats' && (
          <div className="space-y-3">
            {/* Period Filter */}
            <div className="grid grid-cols-3 gap-1.5 bg-[#11151D] p-1 rounded-xl border border-white/10">
              {(['ALL', '1T', '2T'] as StatsPeriodFilter[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setStatsPeriod(p)}
                  className={`min-h-[40px] rounded-lg text-xs font-bold transition-colors ${
                    statsPeriod === p
                      ? 'bg-[#C58F24] text-[#07080B]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {p === 'ALL' ? 'Todo' : p === '1T' ? '1er Tiempo' : '2do Tiempo'}
                </button>
              ))}
            </div>

            {/* Stat Grid */}
            <section className="grid grid-cols-2 gap-2">
              {[
                { label: 'Recuperaciones', val: `${filteredStats.recTotal}`, accent: 'text-emerald-400' },
                { label: 'Pérdidas', val: `${filteredStats.perTotal}`, accent: 'text-rose-400' },
                {
                  label: 'Tiros al Arco (F/C)',
                  val: `${filteredStats.shotOnFavor} / ${filteredStats.shotOnContra}`,
                  accent: 'text-white',
                },
                {
                  label: 'Desviados (F/C)',
                  val: `${filteredStats.shotOffFavor} / ${filteredStats.shotOffContra}`,
                  accent: 'text-white',
                },
                {
                  label: 'Córners (F/C)',
                  val: `${filteredStats.cornerFavor} / ${filteredStats.cornerContra}`,
                  accent: 'text-white',
                },
                {
                  label: 'Laterales (F/C)',
                  val: `${filteredStats.latFavor} / ${filteredStats.latContra}`,
                  accent: 'text-white',
                },
                {
                  label: 'Saque Puerta (F/C)',
                  val: `${filteredStats.gkFavor} / ${filteredStats.gkContra}`,
                  accent: 'text-white',
                },
                {
                  label: 'Faltas (F/C)',
                  val: `${filteredStats.foulFavor} / ${filteredStats.foulContra}`,
                  accent: 'text-white',
                },
                {
                  label: 'Amarillas (M/R)',
                  val: `${filteredStats.yellowOurs} / ${filteredStats.yellowRival}`,
                  accent: 'text-amber-300',
                },
                {
                  label: 'Rojas (M/R)',
                  val: `${filteredStats.redOurs} / ${filteredStats.redRival}`,
                  accent: 'text-rose-400',
                },
              ].map((tile) => (
                <div
                  key={tile.label}
                  className="rounded-xl bg-[#11151D] border border-white/10 px-3 py-2.5 flex items-center justify-between gap-2"
                >
                  <span className="text-[11px] text-slate-400 font-medium">{tile.label}</span>
                  <span className={`font-mono tabular-nums text-base font-bold ${tile.accent}`}>
                    {tile.val}
                  </span>
                </div>
              ))}
            </section>

            {/* Active Starting Lineup */}
            <section className="rounded-2xl bg-[#11151D] border border-white/10 p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-sm font-bold text-white flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#F3D27A]" />
                    Alineación Titular
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    CP {formationCP} · SP {formationSP} ·{' '}
                    {canEditRosters
                      ? 'Editable en Previa / Entretiempo'
                      : isMatchFinalized
                        ? 'Bloqueado (editar en Modo DT)'
                        : 'Solo editable en Previa / Entretiempo'}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-xs font-bold text-[#F3D27A]">
                    {startersCount}/11
                  </span>
                  {canEditRosters && (
                    <button
                      type="button"
                      onClick={() => {
                        setRosterSheetTab('starters');
                        setRosterSheetOpen(true);
                      }}
                      className="min-h-[34px] px-2.5 rounded-lg bg-[#C58F24] text-[#07080B] text-[11px] font-extrabold"
                    >
                      Elegir
                    </button>
                  )}
                </div>
              </div>

              {state.squad.length === 0 ? (
                (session.customStarters || []).length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {(session.customStarters || []).map((cs) => (
                      <span
                        key={cs.id}
                        className="px-2.5 py-1 rounded-lg bg-[#090B10] border border-white/12 text-xs text-white font-semibold"
                      >
                        {formatRivalPlayerTag(cs)}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="text-xs text-slate-400 py-2 text-center">
                    No hay jugadores cargados en la plantilla aún.
                  </div>
                )
              ) : (
                <div className="divide-y divide-white/[0.06]">
                  {lineupEntries.map((entry) => {
                    const posRef = entry.cpPos || entry.spPos || 'MC_C';
                    const posShort = getPosObj(posRef).short;
                    return (
                      <div
                        key={entry.entryIdx}
                        className="py-2 flex items-center justify-between gap-2"
                      >
                        <span className="w-11 text-center font-mono text-[11px] font-bold text-[#F3D27A] bg-white/6 rounded-md py-1 shrink-0">
                          {posShort}
                        </span>
                        <select
                          value={entry.playerId ?? ''}
                          disabled={!canEditRosters}
                          onChange={(e) => handleAssignStarter(entry.entryIdx, e.target.value)}
                          className="flex-1 min-h-[40px] px-2.5 rounded-lg bg-[#090B10] border border-white/12 text-xs text-white focus:outline-none focus:border-[#F3D27A] disabled:opacity-55"
                        >
                          <option value="">-- Sin titular --</option>
                          {state.squad
                            .slice()
                            .sort((a, b) => a.number - b.number)
                            .map((p) => (
                              <option key={p.id} value={p.id}>
                                #{p.number} {p.name} ({getPosObj(p.posCode).short})
                              </option>
                            ))}
                        </select>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Rival Players Registered (Optional) */}
            <section className="rounded-2xl bg-[#11151D] border border-white/10 p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-sm font-bold text-white flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-rose-400" />
                    Jugadores Rivales (Opcional)
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    {canEditRosters
                      ? 'Solo nº, nombre o vacío · Editable en Previa / Entretiempo'
                      : isMatchFinalized
                        ? 'Completa o edita estos datos post-partido en Modo DT'
                        : 'Solo editable en Previa o Entretiempo'}
                  </p>
                </div>
                {canEditRosters && (
                  <button
                    type="button"
                    onClick={() => {
                      setRosterSheetTab('rival');
                      setRosterSheetOpen(true);
                    }}
                    className="min-h-[34px] px-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-[#F3D27A] text-[11px] font-bold shrink-0"
                  >
                    + Rival
                  </button>
                )}
              </div>

              {rivalPlayersCount === 0 ? (
                <div className="text-xs text-slate-400 py-2">
                  Sin datos de jugadores rivales (opcional). Puedes analizar el partido sin cargarlos o completarlos después en Modo DT.
                </div>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {(session.rivalPlayers || []).map((rp) => (
                    <span
                      key={rp.id}
                      className="px-2.5 py-1 rounded-lg bg-rose-500/12 border border-rose-400/30 text-xs font-semibold text-rose-100"
                    >
                      {formatRivalPlayerTag(rp)}
                    </span>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* ================= TAB 4: EVENTOS Y GUARDAR PARTIDO ================= */}
        {activeTab === 'events' && (
          <div className="space-y-3">
            {/* Save / Export / Reset Actions */}
            <section className="rounded-2xl bg-[#11151D] border border-white/10 p-3 space-y-2.5">
              <button
                type="button"
                onClick={handleRequestSaveMatch}
                className="w-full min-h-[48px] rounded-xl bg-[#C58F24] hover:bg-[#d69d2c] active:scale-[0.99] text-[#07080B] font-display text-sm font-bold flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Guardar Partido en Historial</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    exportLiveMatchCsv(session, state);
                    onNotify('Reporte CSV descargado');
                  }}
                  className="min-h-[44px] rounded-xl bg-white/8 hover:bg-white/14 text-slate-100 text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5 text-[#F3D27A]" />
                  Exportar CSV
                </button>
                <button
                  type="button"
                  onClick={handleRequestReset}
                  className="min-h-[44px] rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-rose-200 text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Nuevo / Reiniciar
                </button>
              </div>
            </section>

            {/* Chronological Event Timeline */}
            <section className="rounded-2xl bg-[#11151D] border border-white/10 p-3 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-bold text-white">
                  Línea de Tiempo ({session.events.length})
                </h3>
                {session.events.length > 0 && !isMatchFinalized && (
                  <button
                    type="button"
                    onClick={handleUndoLast}
                    className="text-xs font-semibold text-[#F3D27A] flex items-center gap-1"
                  >
                    <Undo2 className="w-3.5 h-3.5" />
                    Deshacer último
                  </button>
                )}
                {isMatchFinalized && (
                  <span className="text-[10px] font-semibold text-slate-400 flex items-center gap-1">
                    <Lock className="w-3 h-3 text-[#F3D27A]" />
                    Solo lectura
                  </span>
                )}
              </div>

              {session.events.length === 0 ? (
                <div className="py-6 text-center text-xs text-slate-400">
                  Aún no hay eventos registrados en este partido.
                </div>
              ) : (
                <div className="space-y-1.5">
                  {session.events.map((ev) => {
                    const dotColor =
                      ev.polarity === 'favor'
                        ? 'bg-emerald-400'
                        : ev.polarity === 'contra'
                          ? 'bg-rose-400'
                          : ev.polarity === 'amber'
                            ? 'bg-amber-400'
                            : 'bg-[#F3D27A]';
                    return (
                      <div
                        key={ev.id}
                        className="rounded-xl bg-[#090B10] border border-white/8 px-3 py-2.5 flex items-center justify-between gap-2"
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${dotColor}`} />
                          <div className="min-w-0">
                            <div className="font-mono tabular-nums text-[10px] text-slate-400">
                              {ev.period} · {ev.timeDisplay} ({ev.minuteNum}')
                            </div>
                            <div className="text-xs font-semibold text-white leading-snug">
                              {ev.detail}
                            </div>
                          </div>
                        </div>
                        {!isMatchFinalized && (
                          <button
                            type="button"
                            onClick={() => handleDeleteEvent(ev.id)}
                            aria-label="Eliminar evento"
                            className="min-w-[38px] min-h-[38px] rounded-lg hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 flex items-center justify-center shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Recently Saved Matches Reference */}
            {(state.playedMatches || []).length > 0 && (
              <section className="rounded-2xl bg-[#11151D] border border-white/10 p-3 space-y-2">
                <h3 className="font-display text-xs font-bold uppercase tracking-wider text-slate-400">
                  Partidos Guardados en Historial ({state.playedMatches!.length})
                </h3>
                <div className="divide-y divide-white/[0.06]">
                  {state.playedMatches!.slice(0, 5).map((pm) => (
                    <div
                      key={pm.id}
                      className="py-2 flex items-center justify-between text-xs gap-2"
                    >
                      <span className="text-white font-semibold truncate">vs {pm.rival}</span>
                      <span className="text-slate-400 font-mono text-[11px] shrink-0">
                        {formatShortDateEs(pm.date)}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      {/* Fixed Bottom Navigation Bar (56px, Thumb Zone) */}
      <nav className="h-14 bg-[#0B0D11]/95 backdrop-blur-md border-t border-white/10 grid grid-cols-4 items-center shrink-0 z-20">
        {(
          [
            { key: 'pitch', label: 'Cancha', icon: Shield },
            { key: 'heatmap', label: 'Mapa', icon: Flame },
            { key: 'stats', label: 'Stats', icon: Activity },
            { key: 'events', label: `Eventos (${session.events.length})`, icon: ListOrdered },
          ] as { key: CoachTab; label: string; icon: React.ComponentType<{ className?: string }> }[]
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
                active ? 'text-[#F3D27A]' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-semibold tracking-tight whitespace-nowrap">
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="pointer-events-none absolute top-14 left-3 right-3 z-50 flex justify-center">
          <div className="px-3.5 py-2 rounded-xl bg-[#0B0D11]/95 border border-[#F3D27A]/40 text-white text-xs font-semibold shadow-xl flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-[#F3D27A] shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </div>
        </div>
      )}

      {/* ================= BOTTOM SHEET: SETUP & PRÓXIMOS PARTIDOS ================= */}
      {setupSheetOpen && !isMatchFinalized && (
        <div
          className="absolute inset-0 z-40 bg-black/65 backdrop-blur-xs flex items-end"
          onClick={() => setSetupSheetOpen(false)}
        >
          <div
            className="w-full max-h-[85%] overflow-y-auto rounded-t-3xl bg-[#11151D] border-t border-white/15 p-4 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-white/20 mx-auto" />
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-white flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#F3D27A]" />
                Configurar Partido a Analizar
              </h2>
              <button
                type="button"
                onClick={() => setSetupSheetOpen(false)}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-white/8 text-slate-300 flex items-center justify-center"
                aria-label="Cerrar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Upcoming Scheduled Matches Picker */}
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#F3D27A]">
                Próximos Partidos Agendados ({upcomingMatches.length})
              </div>
              {upcomingMatches.length === 0 ? (
                <div className="rounded-xl bg-[#090B10] border border-white/10 p-3 text-xs text-slate-400">
                  No hay próximos partidos pendientes en agenda. Puedes escribir los datos del rival manualmente abajo.
                </div>
              ) : (
                <div className="space-y-1.5">
                  {upcomingMatches.map((m) => {
                    const selected = session.scheduledId === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handleLoadScheduledMatch(m)}
                        className={`w-full min-h-[54px] rounded-xl px-3 py-2.5 border text-left flex items-center justify-between gap-2 transition-colors ${
                          selected
                            ? 'bg-[#C58F24]/18 border-[#F3D27A] text-white'
                            : 'bg-[#090B10] border-white/10 text-slate-200 hover:border-white/25'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate">vs {m.rival}</div>
                          <div className="text-[11px] text-slate-400 truncate">
                            {formatShortDateEs(m.date)} · {m.time || '18:00'} · {m.competition} ({m.venue})
                          </div>
                        </div>
                        {selected ? (
                          <CheckCircle2 className="w-4 h-4 text-[#F3D27A] shrink-0" />
                        ) : (
                          <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Manual Match Details */}
            <div className="grid grid-cols-2 gap-2.5 pt-1 border-t border-white/10">
              <div className="col-span-2">
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Rival</label>
                <input
                  type="text"
                  value={session.rival}
                  placeholder="Ej. Real Sporting"
                  onChange={(e) =>
                    setSession((prev) => ({
                      ...prev,
                      rival: e.target.value,
                    }))
                  }
                  className="w-full min-h-[44px] px-3 rounded-xl bg-[#090B10] border border-white/12 text-sm text-white focus:outline-none focus:border-[#F3D27A]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Competición
                </label>
                <input
                  type="text"
                  value={session.competition}
                  onChange={(e) =>
                    setSession((prev) => ({ ...prev, competition: e.target.value }))
                  }
                  className="w-full min-h-[44px] px-3 rounded-xl bg-[#090B10] border border-white/12 text-xs text-white focus:outline-none focus:border-[#F3D27A]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Fecha</label>
                <input
                  type="date"
                  value={session.date}
                  onChange={(e) => setSession((prev) => ({ ...prev, date: e.target.value }))}
                  className="w-full min-h-[44px] px-3 rounded-xl bg-[#090B10] border border-white/12 text-xs text-white focus:outline-none focus:border-[#F3D27A]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Condición
                </label>
                <select
                  value={session.venue}
                  onChange={(e) =>
                    setSession((prev) => ({
                      ...prev,
                      venue: e.target.value === 'Visita' ? 'Visita' : 'Local',
                    }))
                  }
                  className="w-full min-h-[44px] px-3 rounded-xl bg-[#090B10] border border-white/12 text-xs text-white focus:outline-none focus:border-[#F3D27A]"
                >
                  <option value="Local">Local</option>
                  <option value="Visita">Visita</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Min / Tiempo
                </label>
                <input
                  type="number"
                  min={5}
                  max={60}
                  value={session.halfMinutes}
                  onChange={(e) =>
                    setSession((prev) => ({
                      ...prev,
                      halfMinutes: Math.max(5, Math.min(60, Number(e.target.value) || 45)),
                    }))
                  }
                  className="w-full min-h-[44px] px-3 rounded-xl bg-[#090B10] border border-white/12 font-mono text-sm text-white focus:outline-none focus:border-[#F3D27A]"
                />
              </div>
            </div>

            {/* Attack Direction 1T */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-semibold text-slate-300">
                Dirección de Ataque 1er Tiempo (2T se invierte automático)
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSession((prev) => ({ ...prev, dir1T: 'left' }))}
                  className={`min-h-[44px] rounded-xl text-xs font-bold border ${
                    session.dir1T === 'left'
                      ? 'bg-[#C58F24] text-[#07080B] border-[#F3D27A]'
                      : 'bg-[#090B10] text-slate-300 border-white/12'
                  }`}
                >
                  ← Ataca Izquierda
                </button>
                <button
                  type="button"
                  onClick={() => setSession((prev) => ({ ...prev, dir1T: 'right' }))}
                  className={`min-h-[44px] rounded-xl text-xs font-bold border ${
                    session.dir1T === 'right'
                      ? 'bg-[#C58F24] text-[#07080B] border-[#F3D27A]'
                      : 'bg-[#090B10] text-slate-300 border-white/12'
                  }`}
                >
                  Ataca Derecha →
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSetupSheetOpen(false)}
              className="w-full min-h-[48px] rounded-xl bg-[#C58F24] text-[#07080B] font-display text-sm font-bold"
            >
              Listo · Volver a la Cancha
            </button>
          </div>
        </div>
      )}

      {/* ================= BOTTOM SHEET: ZONE ACTION TAGGER ================= */}
      {selectedZone && !isMatchFinalized && (
        <div
          className="absolute inset-0 z-40 bg-black/65 backdrop-blur-xs flex items-end"
          onClick={() => setSelectedZone(null)}
        >
          <div
            className="w-full rounded-t-3xl bg-[#11151D] border-t border-white/15 p-4 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-white/20 mx-auto" />
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono text-[#F3D27A]">
                  {selectedZone.third} · Carril {selectedZone.lane} · Min {curMin}'
                </div>
                <h3 className="font-display text-base font-bold text-white">
                  {selectedZone.label}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedZone(null)}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-white/8 text-slate-300 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleZoneAction(selectedZone, 'Recuperación')}
                className="min-h-[54px] rounded-2xl bg-emerald-500 text-[#07080B] font-display text-sm font-extrabold active:scale-[0.98]"
              >
                Recuperación
              </button>
              <button
                type="button"
                onClick={() => handleZoneAction(selectedZone, 'Pérdida')}
                className="min-h-[54px] rounded-2xl bg-rose-500 text-white font-display text-sm font-extrabold active:scale-[0.98]"
              >
                Pérdida
              </button>
              <button
                type="button"
                onClick={() => handleZoneAction(selectedZone, 'Falta Favor')}
                className="min-h-[50px] rounded-2xl bg-emerald-500/18 border border-emerald-400/45 text-emerald-200 text-xs font-bold active:scale-[0.98]"
              >
                Falta A Favor (F+)
              </button>
              <button
                type="button"
                onClick={() => handleZoneAction(selectedZone, 'Falta Contra')}
                className="min-h-[50px] rounded-2xl bg-amber-500/18 border border-amber-400/45 text-amber-200 text-xs font-bold active:scale-[0.98]"
              >
                Falta En Contra (F-)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= BOTTOM SHEET: LATERALES POR ZONA ================= */}
      {lateralSheetWing && !isMatchFinalized && (
        <div
          className="absolute inset-0 z-40 bg-black/65 backdrop-blur-xs flex items-end"
          onClick={() => setLateralSheetWing(null)}
        >
          <div
            className="w-full rounded-t-3xl bg-[#11151D] border-t border-white/15 p-4 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-white/20 mx-auto" />
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] font-mono text-[#F3D27A]">Min {curMin}'</div>
                <h3 className="font-display text-base font-bold text-white">
                  Lateral — Banda {lateralModalWingShort === 'Izq' ? 'Izquierda' : 'Derecha'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLateralSheetWing(null)}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-white/8 text-slate-300 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {lateralModalCols.map((col) => (
                <div
                  key={col.key}
                  className="rounded-xl bg-[#090B10] border border-white/10 p-2 flex items-center justify-between gap-2"
                >
                  <span className="text-xs font-bold text-white pl-1.5">
                    {col.label} ({lateralModalWingShort})
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        handleRecordEdgeEvent(
                          'Lateral',
                          `${col.label} ${lateralModalWingShort}`,
                          'A Favor'
                        );
                        setLateralSheetWing(null);
                      }}
                      className="min-h-[42px] px-3.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold"
                    >
                      Favor
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleRecordEdgeEvent(
                          'Lateral',
                          `${col.label} ${lateralModalWingShort}`,
                          'En Contra'
                        );
                        setLateralSheetWing(null);
                      }}
                      className="min-h-[42px] px-3.5 rounded-xl bg-rose-500/20 border border-rose-400/40 text-rose-200 text-xs font-bold"
                    >
                      Contra
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= BOTTOM SHEET: QUICK DORSAL PICKER ================= */}
      {quickPlayerPrompt && !isMatchFinalized && (
        <div
          className="absolute inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-end"
          onClick={() => setQuickPlayerPrompt(null)}
        >
          <div
            className="w-full max-h-[86%] overflow-y-auto rounded-t-3xl bg-[#11151D] border-t border-white/15 p-4 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-white/20 mx-auto" />
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-[#F3D27A]">
                  {quickPlayerPrompt.subtitle}
                </div>
                <h3 className="font-display text-base font-bold text-white">
                  {quickPlayerPrompt.title}
                </h3>
              </div>
              {quickPlayerPrompt.team !== 'rival' &&
                state.squad.length > onPitchPlayers.length &&
                onPitchPlayers.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowAllSquadInPicker((v) => !v)}
                    className="min-h-[36px] px-2.5 rounded-lg bg-white/8 text-[11px] font-semibold text-[#F3D27A] whitespace-nowrap shrink-0"
                  >
                    {showAllSquadInPicker ? 'Solo cancha' : 'Todo plantel'}
                  </button>
                )}
            </div>

            {quickPlayerPrompt.team === 'rival' ? (
              <div className="space-y-2.5">
                {(session.rivalPlayers || []).length > 0 && (
                  <div className="grid grid-cols-3 gap-2">
                    {(session.rivalPlayers || []).map((rp) => (
                      <button
                        key={rp.id}
                        type="button"
                        onClick={() =>
                          applyRivalExecutorToPrompt({
                            id: rp.id,
                            number: rp.number ?? null,
                            name: rp.name || '',
                          })
                        }
                        className="min-h-[54px] rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/40 p-2 flex flex-col items-center justify-center active:scale-[0.97]"
                      >
                        {rp.number ? (
                          <span className="font-mono text-sm font-extrabold text-rose-200">
                            #{rp.number}
                          </span>
                        ) : null}
                        <span className="text-[11px] font-semibold text-white truncate max-w-full">
                          {rp.name?.trim() || (rp.number ? 'Rival' : 'Jugador')}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                <div>
                  <div className="text-[11px] text-slate-400 mb-1.5">
                    O toca el dorsal rival (opcional):
                  </div>
                  <div className="grid grid-cols-6 gap-1.5">
                    {QUICK_DORSAL_NUMBERS.map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => handleAssignManualDorsal(num)}
                        className="min-h-[42px] rounded-xl bg-[#090B10] hover:bg-rose-500/20 border border-white/12 hover:border-rose-400/50 font-mono text-sm font-extrabold text-rose-200 flex items-center justify-center active:scale-[0.95]"
                      >
                        #{num}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : state.squad.length > 0 ? (
              <div className="grid grid-cols-3 gap-2">
                {(showAllSquadInPicker ? state.squad : onPitchPlayers)
                  .filter((p) => p.id !== quickPlayerPrompt.excludePlayerId)
                  .slice()
                  .sort((a, b) => a.number - b.number)
                  .map((p) => {
                    const surname = p.name.trim().split(' ').slice(-1)[0];
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => handleAssignQuickPlayer(p)}
                        className="min-h-[56px] rounded-xl bg-[#090B10] hover:bg-[#C58F24]/20 border border-white/12 hover:border-[#F3D27A] p-2 flex flex-col items-center justify-center active:scale-[0.97]"
                      >
                        <span className="font-mono text-sm font-extrabold text-[#F3D27A]">
                          #{p.number}
                        </span>
                        <span className="text-[11px] font-semibold text-white truncate max-w-full">
                          {surname}
                        </span>
                      </button>
                    );
                  })}
              </div>
            ) : (
              <div className="space-y-2.5">
                {/* Custom starters if coach added any */}
                {(session.customStarters || []).length > 0 && (
                  <div className="grid grid-cols-3 gap-1.5">
                    {(session.customStarters || [])
                      .filter((cs) => cs.number !== quickPlayerPrompt.excludeNumber)
                      .map((cs) => (
                        <button
                          key={cs.id}
                          type="button"
                          onClick={() =>
                            handleAssignManualDorsal(cs.number ?? null, cs.name || '')
                          }
                          className="min-h-[52px] rounded-xl bg-emerald-500/15 border border-emerald-400/45 p-1.5 flex flex-col items-center justify-center active:scale-[0.97]"
                        >
                          {cs.number ? (
                            <span className="font-mono text-sm font-extrabold text-emerald-300">
                              #{cs.number}
                            </span>
                          ) : null}
                          <span className="text-[11px] font-semibold text-white truncate max-w-full">
                            {cs.name || 'Titular'}
                          </span>
                        </button>
                      ))}
                  </div>
                )}

                {/* Saved quick custom dorsals if coach named any earlier */}
                {quickRoster.filter((r) => r.number !== quickPlayerPrompt.excludeNumber).length >
                  0 && (
                  <div className="grid grid-cols-3 gap-1.5">
                    {quickRoster
                      .filter((r) => r.number !== quickPlayerPrompt.excludeNumber)
                      .map((r) => (
                        <button
                          key={r.number}
                          type="button"
                          onClick={() => handleAssignManualDorsal(r.number, r.name)}
                          className="min-h-[52px] rounded-xl bg-[#C58F24]/15 border border-[#F3D27A]/45 p-1.5 flex flex-col items-center justify-center active:scale-[0.97]"
                        >
                          <span className="font-mono text-sm font-extrabold text-[#F3D27A]">
                            #{r.number}
                          </span>
                          <span className="text-[11px] font-semibold text-white truncate max-w-full">
                            {r.name}
                          </span>
                        </button>
                      ))}
                  </div>
                )}

                {/* 1-Tap Dorsal Keypad (#1-#23) */}
                <div>
                  <div className="text-[11px] text-slate-400 mb-1.5">
                    Toca el dorsal del jugador (1 toque):
                  </div>
                  <div className="grid grid-cols-6 gap-1.5">
                    {QUICK_DORSAL_NUMBERS.filter(
                      (n) => n !== quickPlayerPrompt.excludeNumber
                    ).map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => handleAssignManualDorsal(num)}
                        className="min-h-[44px] rounded-xl bg-[#090B10] hover:bg-[#C58F24]/25 border border-white/12 hover:border-[#F3D27A] font-mono text-sm font-extrabold text-[#F3D27A] flex items-center justify-center active:scale-[0.95]"
                      >
                        #{num}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Cloud Sync shortcut if not connected */}
                {!cloudEmail && onConnectCloud && (
                  <button
                    type="button"
                    disabled={cloudConnecting}
                    onClick={onConnectCloud}
                    className="w-full min-h-[42px] rounded-xl bg-[#090B10] border border-white/12 px-3 py-2 flex items-center justify-between text-xs font-semibold text-slate-200"
                  >
                    <span className="flex items-center gap-2">
                      <CloudOff className="w-4 h-4 text-[#F3D27A]" />
                      {cloudConnecting
                        ? 'Conectando nube...'
                        : 'Traer nombres del plantel desde tu PC'}
                    </span>
                    <span className="text-[#F3D27A] font-bold">Nube →</span>
                  </button>
                )}
                {cloudEmail && (
                  <div className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                    <Cloud className="w-3.5 h-3.5 shrink-0" />
                    <span>Nube conectada ({cloudEmail})</span>
                  </div>
                )}
              </div>
            )}

            {/* Manual Dorsal + Name Quick Entry (always available) */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAssignManualDorsal(
                  manualDorsalInput ? Number(manualDorsalInput) : null,
                  manualNameInput
                );
              }}
              className="pt-2 border-t border-white/10 flex items-center gap-1.5"
            >
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={99}
                placeholder="Nº"
                value={manualDorsalInput}
                onChange={(e) => setManualDorsalInput(e.target.value)}
                className="w-16 min-h-[44px] px-2.5 rounded-xl bg-[#090B10] border border-white/12 font-mono text-sm text-white text-center focus:outline-none focus:border-[#F3D27A]"
              />
              <input
                type="text"
                placeholder="Nombre / Apellido (opcional)"
                value={manualNameInput}
                onChange={(e) => setManualNameInput(e.target.value)}
                className="flex-1 min-w-0 min-h-[44px] px-3 rounded-xl bg-[#090B10] border border-white/12 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#F3D27A]"
              />
              <button
                type="submit"
                className="min-h-[44px] px-3 rounded-xl bg-[#C58F24] text-[#07080B] text-xs font-extrabold whitespace-nowrap shrink-0"
              >
                Asignar
              </button>
            </form>

            <button
              type="button"
              onClick={() => setQuickPlayerPrompt(null)}
              className="w-full min-h-[44px] rounded-xl bg-white/8 hover:bg-white/14 text-slate-200 text-xs font-bold"
            >
              {quickPlayerPrompt.mode === 'goal_assist'
                ? 'Sin Asistencia · Confirmar Gol'
                : quickPlayerPrompt.team === 'rival'
                  ? 'Omitir (sin datos del rival)'
                  : 'Omitir / Sin dorsal'}
            </button>
          </div>
        </div>
      )}

      {/* ================= BOTTOM SHEET: TITULARES Y PLANTEL RIVAL (PRE / HT) ================= */}
      {rosterSheetOpen && canEditRosters && (
        <div
          className="absolute inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-end"
          onClick={() => setRosterSheetOpen(false)}
        >
          <div
            className="w-full max-h-[88%] overflow-y-auto rounded-t-3xl bg-[#11151D] border-t border-white/15 p-4 space-y-3.5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-white/20 mx-auto" />
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-[#F3D27A]">
                  {session.period === 'PRE' ? 'Inicio del Partido (Previa)' : 'Entretiempo (Medio Tiempo)'}
                </div>
                <h2 className="font-display text-base font-bold text-white">
                  Titulares y Plantel Rival
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setRosterSheetOpen(false)}
                className="min-w-[40px] min-h-[40px] rounded-xl bg-white/8 text-slate-300 flex items-center justify-center shrink-0"
                aria-label="Cerrar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Sub-tabs: Titulares vs Rival */}
            <div className="grid grid-cols-2 gap-1.5 bg-[#090B10] p-1 rounded-xl border border-white/10">
              <button
                type="button"
                onClick={() => setRosterSheetTab('starters')}
                className={`min-h-[40px] rounded-lg text-xs font-bold transition-colors ${
                  rosterSheetTab === 'starters'
                    ? 'bg-[#C58F24] text-[#07080B]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Titulares ({startersCount}/11)
              </button>
              <button
                type="button"
                onClick={() => setRosterSheetTab('rival')}
                className={`min-h-[40px] rounded-lg text-xs font-bold transition-colors ${
                  rosterSheetTab === 'rival'
                    ? 'bg-rose-500 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Rival · Opcional ({rivalPlayersCount})
              </button>
            </div>

            {rosterSheetTab === 'starters' ? (
              <div className="space-y-3">
                {state.squad.length > 0 ? (
                  <>
                    <p className="text-[11px] text-slate-400">
                      Toca a tus jugadores para marcar los 11 titulares que comienzan.
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {state.squad
                        .slice()
                        .sort((a, b) => a.number - b.number)
                        .map((p) => {
                          const isStarter = starterIdSet.has(p.id);
                          return (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => handleToggleStarterPlayer(p.id)}
                              className={`min-h-[52px] px-2.5 py-2 rounded-xl border text-left flex items-center justify-between gap-2 active:scale-[0.98] transition-colors ${
                                isStarter
                                  ? 'bg-emerald-500/20 border-emerald-400 text-white'
                                  : 'bg-[#090B10] border-white/10 text-slate-300'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-bold truncate">
                                  <span className="font-mono text-[#F3D27A] mr-1">#{p.number}</span>
                                  {p.name}
                                </div>
                                <div className="text-[10px] text-slate-400">
                                  {getPosObj(p.posCode).short}
                                </div>
                              </div>
                              {isStarter && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                    </div>
                  </>
                ) : (
                  <div className="space-y-3">
                    <p className="text-[11px] text-slate-400">
                      Agrega dorsales y/o nombres de tus titulares (opcional). Puedes dejarlo vacío o completarlo después en Modo DT.
                    </p>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleAddCustomStarter(
                          customStarterNumInput ? Number(customStarterNumInput) : null,
                          customStarterNameInput
                        );
                      }}
                      className="flex items-center gap-1.5"
                    >
                      <input
                        type="number"
                        inputMode="numeric"
                        min={1}
                        max={99}
                        placeholder="Nº"
                        value={customStarterNumInput}
                        onChange={(e) => setCustomStarterNumInput(e.target.value)}
                        className="w-16 min-h-[44px] px-2 rounded-xl bg-[#090B10] border border-white/12 font-mono text-sm text-white text-center focus:outline-none focus:border-[#F3D27A]"
                      />
                      <input
                        type="text"
                        placeholder="Nombre (opcional)"
                        value={customStarterNameInput}
                        onChange={(e) => setCustomStarterNameInput(e.target.value)}
                        className="flex-1 min-w-0 min-h-[44px] px-3 rounded-xl bg-[#090B10] border border-white/12 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#F3D27A]"
                      />
                      <button
                        type="submit"
                        className="min-h-[44px] px-3 rounded-xl bg-emerald-500 text-[#07080B] text-xs font-extrabold flex items-center gap-1 shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Titular
                      </button>
                    </form>

                    {(session.customStarters || []).length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {(session.customStarters || []).map((cs) => (
                          <span
                            key={cs.id}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/35 text-xs font-semibold text-white"
                          >
                            {formatRivalPlayerTag(cs)}
                            <button
                              type="button"
                              onClick={() => handleRemoveCustomStarter(cs.id)}
                              className="text-emerald-200 hover:text-white"
                              aria-label="Quitar titular"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-[11px] text-slate-400">
                  100% opcional: carga número y nombre, <strong className="text-slate-200">solo número</strong>, o déjalo vacío. Podrás completar los nombres después en Modo DT.
                </p>

                {/* Add Rival Player Form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleAddRivalPlayer(
                      rivalNumInput ? Number(rivalNumInput) : null,
                      rivalNameInput
                    );
                  }}
                  className="flex items-center gap-1.5"
                >
                  <input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={99}
                    placeholder="Nº"
                    value={rivalNumInput}
                    onChange={(e) => setRivalNumInput(e.target.value)}
                    className="w-16 min-h-[44px] px-2 rounded-xl bg-[#090B10] border border-white/12 font-mono text-sm text-white text-center focus:outline-none focus:border-rose-400"
                  />
                  <input
                    type="text"
                    placeholder="Nombre rival (opcional)"
                    value={rivalNameInput}
                    onChange={(e) => setRivalNameInput(e.target.value)}
                    className="flex-1 min-w-0 min-h-[44px] px-3 rounded-xl bg-[#090B10] border border-white/12 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-rose-400"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] px-3 rounded-xl bg-rose-500 text-white text-xs font-extrabold flex items-center gap-1 shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Agregar
                  </button>
                </form>

                {/* Quick 1-Tap Rival Dorsals (#1-#23) */}
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                    Toque rápido solo por dorsal rival:
                  </div>
                  <div className="grid grid-cols-6 gap-1.5">
                    {QUICK_DORSAL_NUMBERS.map((num) => {
                      const already = (session.rivalPlayers || []).some(
                        (rp) => Number(rp.number) === num
                      );
                      return (
                        <button
                          key={num}
                          type="button"
                          onClick={() => {
                            if (already) {
                              const found = (session.rivalPlayers || []).find(
                                (rp) => Number(rp.number) === num
                              );
                              if (found) handleRemoveRivalPlayer(found.id);
                            } else {
                              handleAddRivalPlayer(num, '');
                            }
                          }}
                          className={`min-h-[40px] rounded-xl font-mono text-xs font-extrabold border active:scale-[0.95] ${
                            already
                              ? 'bg-rose-500/25 border-rose-400 text-white'
                              : 'bg-[#090B10] border-white/12 text-slate-300'
                          }`}
                        >
                          #{num}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Registered Rival Players List (inline editable name) */}
                {(session.rivalPlayers || []).length > 0 && (
                  <div className="space-y-1.5 pt-1 border-t border-white/10">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Rivales anotados ({rivalPlayersCount}) — nombre opcional:
                    </div>
                    {(session.rivalPlayers || []).map((rp) => (
                      <div
                        key={rp.id}
                        className="flex items-center gap-2 rounded-xl bg-[#090B10] border border-white/10 px-2.5 py-1.5"
                      >
                        <span className="font-mono text-xs font-extrabold text-rose-300 w-9 text-center shrink-0">
                          {rp.number ? `#${rp.number}` : '—'}
                        </span>
                        <input
                          type="text"
                          value={rp.name || ''}
                          placeholder="Sin nombre (opcional)"
                          onChange={(e) => handleUpdateRivalPlayerName(rp.id, e.target.value)}
                          className="flex-1 min-w-0 bg-transparent text-xs text-white placeholder:text-slate-500 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveRivalPlayer(rp.id)}
                          className="min-w-[34px] min-h-[34px] rounded-lg text-slate-400 hover:text-rose-300 flex items-center justify-center shrink-0"
                          aria-label="Eliminar jugador rival"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => setRosterSheetOpen(false)}
              className="w-full min-h-[46px] rounded-xl bg-[#C58F24] text-[#07080B] font-display text-sm font-bold"
            >
              Listo · Volver al Partido
            </button>
          </div>
        </div>
      )}

      {/* ================= BOTTOM SHEET: TARJETAS ================= */}
      {cardModalType && !isMatchFinalized && (
        <div
          className="absolute inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-end"
          onClick={() => setCardModalType(null)}
        >
          <div
            className="w-full rounded-t-3xl bg-[#11151D] border-t border-white/15 p-4 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-white/20 mx-auto" />
            <h3 className="font-display text-base font-bold text-white">
              Registrar Tarjeta {cardModalType}
            </h3>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Equipo Amonestado
                </label>
                <select
                  value={cardTeam}
                  onChange={(e) =>
                    setCardTeam(e.target.value === 'A Favor' ? 'A Favor' : 'En Contra')
                  }
                  className="w-full min-h-[44px] px-2.5 rounded-xl bg-[#090B10] border border-white/12 text-xs text-white"
                >
                  <option value="En Contra">Mi Club FC</option>
                  <option value="A Favor">Rival</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Minuto
                </label>
                <input
                  type="number"
                  min={1}
                  max={130}
                  value={cardMinute}
                  onChange={(e) => setCardMinute(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full min-h-[44px] px-3 rounded-xl bg-[#090B10] border border-white/12 font-mono text-sm text-white"
                />
              </div>
            </div>

            {cardTeam === 'En Contra' ? (
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Jugador (Opcional)
                </label>
                {state.squad.length > 0 ? (
                  <select
                    value={cardPlayerId}
                    onChange={(e) => setCardPlayerId(e.target.value)}
                    className="w-full min-h-[44px] px-2.5 rounded-xl bg-[#090B10] border border-white/12 text-xs text-white"
                  >
                    <option value="">-- Ninguno / Opcional --</option>
                    {state.squad.map((p) => (
                      <option key={p.id} value={p.id}>
                        #{p.number} {p.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    placeholder="Ej. #5 Pérez"
                    value={cardManualText}
                    onChange={(e) => setCardManualText(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl bg-[#090B10] border border-white/12 text-xs text-white"
                  />
                )}
              </div>
            ) : (
              <div className="space-y-2">
                <label className="block text-[11px] font-semibold text-slate-300">
                  Jugador Rival (Opcional)
                </label>
                {(session.rivalPlayers || []).length > 0 && (
                  <select
                    value={cardRivalId}
                    onChange={(e) => setCardRivalId(e.target.value)}
                    className="w-full min-h-[44px] px-2.5 rounded-xl bg-[#090B10] border border-white/12 text-xs text-white"
                  >
                    <option value="">-- Sin elegir / Escribir abajo --</option>
                    {(session.rivalPlayers || []).map((rp) => (
                      <option key={rp.id} value={rp.id}>
                        {formatRivalPlayerTag(rp)}
                      </option>
                    ))}
                  </select>
                )}
                {!cardRivalId && (
                  <input
                    type="text"
                    placeholder="Ej. #9 o #9 Gómez (opcional)"
                    value={cardRivalManualText}
                    onChange={(e) => setCardRivalManualText(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl bg-[#090B10] border border-white/12 text-xs text-white placeholder:text-slate-500"
                  />
                )}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setCardModalType(null)}
                className="min-h-[46px] rounded-xl bg-white/8 text-slate-200 text-xs font-bold"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmCard}
                className="min-h-[46px] rounded-xl bg-[#C58F24] text-[#07080B] text-xs font-extrabold"
              >
                Confirmar Tarjeta
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= BOTTOM SHEET: CAMBIO ================= */}
      {subModalOpen && !isMatchFinalized && (
        <div
          className="absolute inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-end"
          onClick={() => setSubModalOpen(false)}
        >
          <div
            className="w-full rounded-t-3xl bg-[#11151D] border-t border-white/15 p-4 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-white/20 mx-auto" />
            <h3 className="font-display text-base font-bold text-white">
              Registrar Cambio Táctico
            </h3>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">Minuto</label>
              <input
                type="number"
                min={1}
                max={130}
                value={subMinute}
                onChange={(e) => setSubMinute(Math.max(1, Number(e.target.value) || 1))}
                className="w-full min-h-[44px] px-3 rounded-xl bg-[#090B10] border border-white/12 font-mono text-sm text-white"
              />
            </div>

            {state.squad.length > 0 ? (
              <>
                <div>
                  <label className="block text-[11px] font-semibold text-rose-300 mb-1">Sale</label>
                  <select
                    value={subOutId}
                    onChange={(e) => setSubOutId(e.target.value)}
                    className="w-full min-h-[44px] px-2.5 rounded-xl bg-[#090B10] border border-white/12 text-xs text-white"
                  >
                    {(onPitchPlayers.length ? onPitchPlayers : state.squad).map((p) => (
                      <option key={p.id} value={p.id}>
                        #{p.number} {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-emerald-300 mb-1">
                    Entra
                  </label>
                  <select
                    value={subInId}
                    onChange={(e) => setSubInId(e.target.value)}
                    className="w-full min-h-[44px] px-2.5 rounded-xl bg-[#090B10] border border-white/12 text-xs text-white"
                  >
                    {(benchPlayers.length ? benchPlayers : state.squad).map((p) => (
                      <option key={p.id} value={p.id}>
                        #{p.number} {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-[11px] font-semibold text-rose-300 mb-1">
                    Sale (Dorsal / Nombre)
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. #8 Silva"
                    value={subOutManual}
                    onChange={(e) => setSubOutManual(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl bg-[#090B10] border border-white/12 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-emerald-300 mb-1">
                    Entra (Dorsal / Nombre)
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. #16 Rojas"
                    value={subInManual}
                    onChange={(e) => setSubInManual(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-xl bg-[#090B10] border border-white/12 text-xs text-white"
                  />
                </div>
              </>
            )}

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setSubModalOpen(false)}
                className="min-h-[46px] rounded-xl bg-white/8 text-slate-200 text-xs font-bold"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmSub}
                className="min-h-[46px] rounded-xl bg-sky-500 text-[#07080B] text-xs font-extrabold"
              >
                Confirmar Cambio
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= CONFIRMATION DIALOG ================= */}
      {confirmDialog && (
        <div
          className="absolute inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setConfirmDialog(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-[#11151D] border border-white/15 p-4 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-base font-bold text-white">{confirmDialog.title}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{confirmDialog.description}</p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="min-h-[44px] rounded-xl bg-white/8 text-slate-200 text-xs font-bold"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={confirmDialog.onConfirm}
                className={`min-h-[44px] rounded-xl text-xs font-extrabold ${
                  confirmDialog.tone === 'danger'
                    ? 'bg-rose-500 text-white'
                    : confirmDialog.tone === 'emerald'
                      ? 'bg-emerald-500 text-[#07080B]'
                      : 'bg-[#C58F24] text-[#07080B]'
                }`}
              >
                {confirmDialog.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
