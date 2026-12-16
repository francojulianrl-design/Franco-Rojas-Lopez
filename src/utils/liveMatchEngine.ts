import {
  ClubState,
  Player,
  ScheduledMatch,
  TODAY,
  TacticSlot,
  getPosObj,
} from '../data/clubData';

export const MOBILE_LIVE_SESSION_KEY = 'futbol_in_mobile_live_match_v1';

export type LivePeriod = 'PRE' | '1T' | 'HT' | '2T' | 'FT';
export type AttackDir = 'right' | 'left';
export type LiveEventPolarity = 'favor' | 'contra' | 'amber' | 'period';
export type StatsPeriodFilter = 'ALL' | '1T' | '2T';
export type HeatmapEventFilter =
  | 'ALL'
  | 'Recuperación'
  | 'Pérdida'
  | 'Falta'
  | 'Lateral'
  | 'SetPieces'
  | 'Remates';

export interface AnalysisZoneDef {
  id: string;
  label: string;
  short: string;
  third: 'Defensivo' | 'Medio Propio' | 'Medio Rival' | 'Ofensivo';
  lane: 'Izquierda' | 'Centro' | 'Derecha';
}

export const ANALYSIS_ZONES: AnalysisZoneDef[] = [
  { id: 'z_1_1', label: 'Salida Izquierda', short: 'Sal. Izq', third: 'Defensivo', lane: 'Izquierda' },
  { id: 'z_1_2', label: 'Construcción Izq.', short: 'Con. Izq', third: 'Medio Propio', lane: 'Izquierda' },
  { id: 'z_1_3', label: 'Creación Izquierda', short: 'Cre. Izq', third: 'Medio Rival', lane: 'Izquierda' },
  { id: 'z_1_4', label: 'Finalización Izq.', short: 'Fin. Izq', third: 'Ofensivo', lane: 'Izquierda' },
  { id: 'z_2_1', label: 'Área / Salida Cen.', short: 'Área Propia', third: 'Defensivo', lane: 'Centro' },
  { id: 'z_2_2', label: 'Base / Pivote Cen.', short: 'Base Cen.', third: 'Medio Propio', lane: 'Centro' },
  { id: 'z_2_3', label: 'Mediapunta Central', short: 'Mediapunta', third: 'Medio Rival', lane: 'Centro' },
  { id: 'z_2_4', label: 'Área Rival / Remate', short: 'Área Rival', third: 'Ofensivo', lane: 'Centro' },
  { id: 'z_3_1', label: 'Salida Derecha', short: 'Sal. Der', third: 'Defensivo', lane: 'Derecha' },
  { id: 'z_3_2', label: 'Construcción Der.', short: 'Con. Der', third: 'Medio Propio', lane: 'Derecha' },
  { id: 'z_3_3', label: 'Creación Derecha', short: 'Cre. Der', third: 'Medio Rival', lane: 'Derecha' },
  { id: 'z_3_4', label: 'Finalización Der.', short: 'Fin. Der', third: 'Ofensivo', lane: 'Derecha' },
];

export const LATERAL_COLUMNS = [
  { key: 'salida', label: 'Lat. Salida', short: 'Salida' },
  { key: 'constr', label: 'Lat. Constr.', short: 'Constr.' },
  { key: 'creac', label: 'Lat. Creac.', short: 'Creac.' },
  { key: 'final', label: 'Lat. Final.', short: 'Final.' },
] as const;

export interface RivalPlayerEntry {
  id: string;
  number?: number | null;
  name?: string;
}

export interface CustomStarterEntry {
  id: string;
  number?: number | null;
  name?: string;
}

export function formatRivalPlayerTag(
  rp?: { number?: number | null; name?: string | null } | null
): string {
  if (!rp) return '';
  const num = rp.number !== undefined && rp.number !== null && Number(rp.number) > 0 ? `#${Number(rp.number)}` : '';
  const name = String(rp.name || '').trim();
  if (num && name) return `${num} ${name}`;
  return num || name || '';
}

export interface LiveAnalysisEvent {
  id: string;
  timestampSec: number;
  minuteNum: number;
  timeDisplay: string;
  period: LivePeriod;
  category:
    | 'Período'
    | 'Recuperación'
    | 'Pérdida'
    | 'Falta'
    | 'Disparo al Arco'
    | 'Disparo Desviado'
    | 'Gol'
    | 'Córner'
    | 'Lateral'
    | 'Saque de Puerta'
    | 'Tarjeta Amarilla'
    | 'Tarjeta Roja'
    | 'Cambio';
  side: 'A Favor' | 'En Contra' | 'neutral';
  polarity: LiveEventPolarity;
  zoneId?: string;
  zoneLabel: string;
  third?: AnalysisZoneDef['third'];
  baseDetail?: string;
  detail: string;
  playerId?: number | null;
  playerNumber?: number | null;
  playerName?: string;
  rivalPlayerId?: string | null;
  rivalPlayerNumber?: number | null;
  rivalPlayerName?: string;
  scorerId?: number | null;
  assistId?: number | null;
  assistNumber?: number | null;
  assistName?: string;
  cardType?: 'Amarilla' | 'Roja';
  outId?: number | null;
  inId?: number | null;
}

export interface LiveMatchSession {
  scheduledId: string | null;
  date: string;
  competition: string;
  rival: string;
  venue: 'Local' | 'Visita';
  halfMinutes: number;
  dir1T: AttackDir;
  period: LivePeriod;
  elapsedSeconds: number;
  running: boolean;
  goalsFor: number;
  goalsAgainst: number;
  submittedCpSlots: TacticSlot[] | null;
  submittedSpSlots: TacticSlot[] | null;
  customStarters: CustomStarterEntry[];
  rivalPlayers: RivalPlayerEntry[];
  events: LiveAnalysisEvent[];
}

export interface LiveStatsSummary {
  recTotal: number;
  perTotal: number;
  recByThird: Record<AnalysisZoneDef['third'], number>;
  perByThird: Record<AnalysisZoneDef['third'], number>;
  shotOnFavor: number;
  shotOnContra: number;
  shotOffFavor: number;
  shotOffContra: number;
  foulFavor: number;
  foulContra: number;
  cornerFavor: number;
  cornerContra: number;
  latFavor: number;
  latContra: number;
  gkFavor: number;
  gkContra: number;
  yellowOurs: number;
  yellowRival: number;
  redOurs: number;
  redRival: number;
  subs: number;
  zoneCounts: Record<string, { rec: number; per: number; foul: number }>;
}

export interface PlayerVideoStats {
  rec: number;
  shotsOn: number;
  shotsOff: number;
  foulFavor: number;
  foulContra: number;
  zonesText: string;
}

export interface SavedMatchParticipant {
  playerId: number;
  posCode: string;
  isStarter: boolean;
  minutes: number;
  goals: number;
  assists: number;
  yellow: number;
  red: number;
  coachRating: number;
  videoStats: PlayerVideoStats;
}

export interface SavedPlayedMatchRecord {
  id: string;
  scheduledId?: string;
  date: string;
  competition: string;
  rival: string;
  venue: 'Local' | 'Visita';
  analysisType: 'analyzed';
  goalsFor: number;
  goalsAgainst: number;
  formationCP: string;
  formationSP: string;
  style: string;
  mentality: string;
  cpSlots: TacticSlot[];
  spSlots: TacticSlot[];
  events: {
    goals: { min: number; scorerId: number | string; assistId: number | string }[];
    cards: { min: number; type: 'Amarilla' | 'Roja'; playerId: number }[];
    subs: { min: number; outId: number; inId: number }[];
  };
  playerStats: SavedMatchParticipant[];
  customStarters?: CustomStarterEntry[];
  rivalPlayers?: RivalPlayerEntry[];
  notes: string;
  videoAnalysis: {
    stats: LiveStatsSummary;
    events: LiveAnalysisEvent[];
  };
}

export interface CombinedLineupEntry {
  entryIdx: number;
  playerId: number | null;
  cpSlotIdx: number | null;
  spSlotIdx: number | null;
  cpPos: string;
  spPos: string;
  cpRole: string;
  spRole: string;
  mode: 'both' | 'cp' | 'sp';
}

export function createDefaultMobileLiveSession(match?: ScheduledMatch | null): LiveMatchSession {
  return {
    scheduledId: match?.id || null,
    date: match?.date || TODAY,
    competition: match?.competition || 'Liga Nacional',
    rival: match?.rival || '',
    venue: match?.venue || 'Local',
    halfMinutes: 45,
    dir1T: 'right',
    period: 'PRE',
    elapsedSeconds: 0,
    running: false,
    goalsFor: 0,
    goalsAgainst: 0,
    submittedCpSlots: null,
    submittedSpSlots: null,
    customStarters: [],
    rivalPlayers: [],
    events: [],
  };
}

export function loadMobileLiveSession(): LiveMatchSession | null {
  try {
    const raw = localStorage.getItem(MOBILE_LIVE_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LiveMatchSession>;
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      ...createDefaultMobileLiveSession(),
      ...parsed,
      running: false, // always resume paused after full page reload
      customStarters: Array.isArray(parsed.customStarters) ? parsed.customStarters : [],
      rivalPlayers: Array.isArray(parsed.rivalPlayers) ? parsed.rivalPlayers : [],
      events: Array.isArray(parsed.events) ? parsed.events : [],
    };
  } catch {
    return null;
  }
}

export function saveMobileLiveSession(session: LiveMatchSession): void {
  try {
    localStorage.setItem(MOBILE_LIVE_SESSION_KEY, JSON.stringify(session));
  } catch {
    // ignore storage errors
  }
}

export function clearMobileLiveSession(): void {
  try {
    localStorage.removeItem(MOBILE_LIVE_SESSION_KEY);
  } catch {
    // ignore
  }
}

export function formatMatchClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export function getLiveMinuteNumber(sec: number, period: LivePeriod): number {
  const s = Math.max(0, Math.floor(sec || 0));
  if (s === 0 && period === 'PRE') return 0;
  return Math.floor(s / 60) + 1;
}

export function periodLabelText(period: LivePeriod): string {
  const map: Record<LivePeriod, string> = {
    PRE: 'Previa',
    '1T': '1er Tiempo',
    HT: 'Entretiempo',
    '2T': '2do Tiempo',
    FT: 'Finalizado',
  };
  return map[period] || period;
}

export function getActiveAttackDirection(session: Pick<LiveMatchSession, 'dir1T' | 'period'>): AttackDir {
  const d1 = session.dir1T || 'right';
  return session.period === '2T' || session.period === 'FT'
    ? d1 === 'right'
      ? 'left'
      : 'right'
    : d1;
}

export function detectFormationShape(slots: TacticSlot[] = []): string {
  const outfield = (slots || []).filter((s) => getPosObj(s.pos).line !== 'POR');
  const def = outfield.filter((s) => getPosObj(s.pos).line === 'DEF').length;
  const dm = outfield.filter((s) => getPosObj(s.pos).cat === 'DM').length;
  const cm = outfield.filter((s) => getPosObj(s.pos).cat === 'CM').length;
  const am = outfield.filter((s) => {
    const c = getPosObj(s.pos).cat;
    return c === 'AM_W' || c === 'AM_C';
  }).length;
  const st = outfield.filter((s) => getPosObj(s.pos).cat === 'ST').length;

  if (def + dm + cm + am + st === 0) return '4-3-3';
  const lines = [def, dm, cm, am, st].filter((n) => n > 0);
  if (lines.length <= 4) return lines.join('-');
  return `${def}-${dm + cm}-${am}-${st}`;
}

export function getCombinedLineupEntries(
  cpSlots: TacticSlot[] = [],
  spSlots: TacticSlot[] = []
): CombinedLineupEntry[] {
  const entries: CombinedLineupEntry[] = [];
  const usedSp = new Set<number>();

  (cpSlots || []).forEach((cp, idx) => {
    let spMatchIdx: number | null = null;
    if (cp.playerId) {
      const found = (spSlots || []).findIndex(
        (sp, sIdx) => !usedSp.has(sIdx) && sp.playerId === cp.playerId
      );
      if (found !== -1) spMatchIdx = found;
    }
    if (spMatchIdx === null && spSlots[idx] && !usedSp.has(idx)) {
      spMatchIdx = idx;
    }
    if (spMatchIdx !== null) {
      usedSp.add(spMatchIdx);
      const sp = spSlots[spMatchIdx];
      entries.push({
        entryIdx: entries.length,
        playerId: cp.playerId || sp.playerId || null,
        cpSlotIdx: idx,
        spSlotIdx: spMatchIdx,
        cpPos: cp.pos,
        spPos: sp.pos,
        cpRole: cp.role,
        spRole: sp.role,
        mode: 'both',
      });
    } else {
      entries.push({
        entryIdx: entries.length,
        playerId: cp.playerId || null,
        cpSlotIdx: idx,
        spSlotIdx: null,
        cpPos: cp.pos,
        spPos: cp.pos,
        cpRole: cp.role,
        spRole: cp.role,
        mode: 'cp',
      });
    }
  });

  (spSlots || []).forEach((sp, sIdx) => {
    if (usedSp.has(sIdx)) return;
    entries.push({
      entryIdx: entries.length,
      playerId: sp.playerId || null,
      cpSlotIdx: null,
      spSlotIdx: sIdx,
      cpPos: sp.pos,
      spPos: sp.pos,
      cpRole: sp.role,
      spRole: sp.role,
      mode: 'sp',
    });
  });

  return entries;
}

export function getSessionBaseSlots(
  session: LiveMatchSession,
  clubState: ClubState
): { cpSlots: TacticSlot[]; spSlots: TacticSlot[]; isSubmitted: boolean } {
  const hasCustom = Boolean(session.submittedCpSlots && session.submittedCpSlots.length > 0);
  return {
    cpSlots: hasCustom ? session.submittedCpSlots! : clubState.tactics.cpSlots || [],
    spSlots:
      session.submittedSpSlots && session.submittedSpSlots.length > 0
        ? session.submittedSpSlots
        : clubState.tactics.spSlots || [],
    isSubmitted: hasCustom,
  };
}

export function getLiveOnPitchPlayers(session: LiveMatchSession, clubState: ClubState): Player[] {
  const { cpSlots, spSlots } = getSessionBaseSlots(session, clubState);
  const starterIds = getCombinedLineupEntries(cpSlots, spSlots)
    .map((e) => e.playerId)
    .filter((id): id is number => Boolean(id));
  const currentIds = [...starterIds];

  [...(session.events || [])]
    .reverse()
    .filter((e) => e.category === 'Cambio' && e.outId && e.inId)
    .forEach((sb) => {
      const idx = currentIds.indexOf(sb.outId!);
      if (idx !== -1) currentIds[idx] = sb.inId!;
      else if (!currentIds.includes(sb.inId!)) currentIds.push(sb.inId!);
    });

  const resolved = currentIds
    .map((id) => clubState.squad.find((p) => p.id === id))
    .filter((p): p is Player => Boolean(p));

  return resolved.length > 0 ? resolved : clubState.squad;
}

export function computeLiveStats(
  events: LiveAnalysisEvent[] = [],
  periodFilter: StatsPeriodFilter = 'ALL'
): LiveStatsSummary {
  const list = (events || []).filter((e) => periodFilter === 'ALL' || e.period === periodFilter);
  const zoneCounts: Record<string, { rec: number; per: number; foul: number }> = {};
  ANALYSIS_ZONES.forEach((z) => {
    zoneCounts[z.id] = { rec: 0, per: 0, foul: 0 };
  });

  const s: LiveStatsSummary = {
    recTotal: 0,
    perTotal: 0,
    recByThird: { Defensivo: 0, 'Medio Propio': 0, 'Medio Rival': 0, Ofensivo: 0 },
    perByThird: { Defensivo: 0, 'Medio Propio': 0, 'Medio Rival': 0, Ofensivo: 0 },
    shotOnFavor: 0,
    shotOnContra: 0,
    shotOffFavor: 0,
    shotOffContra: 0,
    foulFavor: 0,
    foulContra: 0,
    cornerFavor: 0,
    cornerContra: 0,
    latFavor: 0,
    latContra: 0,
    gkFavor: 0,
    gkContra: 0,
    yellowOurs: 0,
    yellowRival: 0,
    redOurs: 0,
    redRival: 0,
    subs: 0,
    zoneCounts,
  };

  list.forEach((e) => {
    if (e.category === 'Recuperación') {
      s.recTotal++;
      if (e.zoneId && s.zoneCounts[e.zoneId]) s.zoneCounts[e.zoneId].rec++;
      if (e.third && s.recByThird[e.third] !== undefined) s.recByThird[e.third]++;
    } else if (e.category === 'Pérdida') {
      s.perTotal++;
      if (e.zoneId && s.zoneCounts[e.zoneId]) s.zoneCounts[e.zoneId].per++;
      if (e.third && s.perByThird[e.third] !== undefined) s.perByThird[e.third]++;
    } else if (e.category === 'Disparo al Arco') {
      if (e.side === 'A Favor') s.shotOnFavor++;
      else s.shotOnContra++;
    } else if (e.category === 'Disparo Desviado') {
      if (e.side === 'A Favor') s.shotOffFavor++;
      else s.shotOffContra++;
    } else if (e.category === 'Falta') {
      if (e.side === 'A Favor') s.foulFavor++;
      else s.foulContra++;
      if (e.zoneId && s.zoneCounts[e.zoneId]) s.zoneCounts[e.zoneId].foul++;
    } else if (e.category === 'Córner') {
      if (e.side === 'A Favor') s.cornerFavor++;
      else s.cornerContra++;
    } else if (e.category === 'Lateral') {
      if (e.side === 'A Favor') s.latFavor++;
      else s.latContra++;
    } else if (e.category === 'Saque de Puerta') {
      if (e.side === 'A Favor') s.gkFavor++;
      else s.gkContra++;
    } else if (e.category === 'Tarjeta Amarilla') {
      if (e.side === 'En Contra') s.yellowOurs++;
      else s.yellowRival++;
    } else if (e.category === 'Tarjeta Roja') {
      if (e.side === 'En Contra') s.redOurs++;
      else s.redRival++;
    } else if (e.category === 'Cambio') {
      s.subs++;
    }
  });

  return s;
}

export function computePlayerVideoStatsFromEvents(
  events: LiveAnalysisEvent[],
  playerId: number
): PlayerVideoStats {
  let rec = 0;
  let shotsOn = 0;
  let shotsOff = 0;
  let foulFavor = 0;
  let foulContra = 0;
  const zoneFreq = new Map<string, number>();

  (events || []).forEach((e) => {
    if (e.playerId !== playerId) return;
    if (e.category === 'Recuperación') rec++;
    else if (e.category === 'Disparo al Arco' && e.side === 'A Favor') shotsOn++;
    else if (e.category === 'Disparo Desviado' && e.side === 'A Favor') shotsOff++;
    else if (e.category === 'Falta' && e.side === 'A Favor') foulFavor++;
    else if (e.category === 'Falta' && e.side === 'En Contra') foulContra++;
    if (e.zoneId && e.zoneLabel) {
      zoneFreq.set(e.zoneLabel, (zoneFreq.get(e.zoneLabel) || 0) + 1);
    }
  });

  return {
    rec,
    shotsOn,
    shotsOff,
    foulFavor,
    foulContra,
    zonesText: [...zoneFreq.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map((z) => z[0])
      .join(', '),
  };
}

export interface HeatmapZoneCell extends AnalysisZoneDef {
  rec: number;
  per: number;
  foulF: number;
  foulC: number;
  shotOnF: number;
  shotOnC: number;
  shotOffF: number;
  shotOffC: number;
  goalF: number;
  goalC: number;
  count: number;
  pct: number;
}

export interface HeatmapResult {
  zones: HeatmapZoneCell[];
  latTop: { key: string; label: string; favor: number; contra: number; count: number }[];
  latBot: { key: string; label: string; favor: number; contra: number; count: number }[];
  corners: Record<string, number>;
  goalsBox: { 'Arco Propio': number; 'Arco Rival': number };
  maxZone: number;
  maxLat: number;
  maxSet: number;
  totalFiltered: number;
  topLabel: string;
  topCount: number;
  topPct: number;
  thirdPct: { Defensivo: number; 'Medio Propio': number; 'Medio Rival': number; Ofensivo: number };
  lanePct: { Izquierda: number; Centro: number; Derecha: number };
}

export function computeHeatmapData(
  events: LiveAnalysisEvent[],
  periodFilter: StatsPeriodFilter,
  eventFilter: HeatmapEventFilter
): HeatmapResult {
  const periodEvs = (events || []).filter((e) => periodFilter === 'ALL' || e.period === periodFilter);
  const zMap: Record<string, HeatmapZoneCell> = {};
  ANALYSIS_ZONES.forEach((z) => {
    zMap[z.id] = {
      ...z,
      rec: 0,
      per: 0,
      foulF: 0,
      foulC: 0,
      shotOnF: 0,
      shotOnC: 0,
      shotOffF: 0,
      shotOffC: 0,
      goalF: 0,
      goalC: 0,
      count: 0,
      pct: 0,
    };
  });

  const latZones = [
    { key: 'Lat. Salida Izq', label: 'Salida', wing: 'top' as const, favor: 0, contra: 0, count: 0 },
    { key: 'Lat. Constr. Izq', label: 'Constr.', wing: 'top' as const, favor: 0, contra: 0, count: 0 },
    { key: 'Lat. Creac. Izq', label: 'Creac.', wing: 'top' as const, favor: 0, contra: 0, count: 0 },
    { key: 'Lat. Final. Izq', label: 'Final.', wing: 'top' as const, favor: 0, contra: 0, count: 0 },
    { key: 'Lat. Salida Der', label: 'Salida', wing: 'bot' as const, favor: 0, contra: 0, count: 0 },
    { key: 'Lat. Constr. Der', label: 'Constr.', wing: 'bot' as const, favor: 0, contra: 0, count: 0 },
    { key: 'Lat. Creac. Der', label: 'Creac.', wing: 'bot' as const, favor: 0, contra: 0, count: 0 },
    { key: 'Lat. Final. Der', label: 'Final.', wing: 'bot' as const, favor: 0, contra: 0, count: 0 },
  ];

  const corners: Record<string, number> = {
    'Córner Defensivo (Izq)': 0,
    'Córner Ofensivo (Izq)': 0,
    'Córner Defensivo (Der)': 0,
    'Córner Ofensivo (Der)': 0,
  };
  const goalsBox = { 'Arco Propio': 0, 'Arco Rival': 0 };

  periodEvs.forEach((e) => {
    if (e.zoneId && zMap[e.zoneId]) {
      const z = zMap[e.zoneId];
      if (e.category === 'Recuperación') z.rec++;
      else if (e.category === 'Pérdida') z.per++;
      else if (e.category === 'Falta') {
        if (e.side === 'A Favor') z.foulF++;
        else z.foulC++;
      }
    } else if (
      e.category === 'Disparo al Arco' ||
      e.category === 'Disparo Desviado' ||
      e.category === 'Gol'
    ) {
      const zId = e.side === 'A Favor' ? 'z_2_4' : 'z_2_1';
      if (e.category === 'Disparo al Arco') {
        if (e.side === 'A Favor') zMap[zId].shotOnF++;
        else zMap[zId].shotOnC++;
      } else if (e.category === 'Disparo Desviado') {
        if (e.side === 'A Favor') zMap[zId].shotOffF++;
        else zMap[zId].shotOffC++;
      } else if (e.category === 'Gol') {
        if (e.side === 'A Favor') zMap[zId].goalF++;
        else zMap[zId].goalC++;
      }
    } else if (e.category === 'Lateral') {
      const lz = latZones.find((l) => l.key === e.zoneLabel);
      if (lz) {
        if (e.side === 'A Favor') lz.favor++;
        else lz.contra++;
      }
    } else if (e.category === 'Córner' && corners[e.zoneLabel] !== undefined) {
      corners[e.zoneLabel]++;
    } else if (
      e.category === 'Saque de Puerta' &&
      (e.zoneLabel === 'Arco Propio' || e.zoneLabel === 'Arco Rival')
    ) {
      goalsBox[e.zoneLabel]++;
    }
  });

  ANALYSIS_ZONES.forEach((az) => {
    const z = zMap[az.id];
    if (eventFilter === 'Recuperación') z.count = z.rec;
    else if (eventFilter === 'Pérdida') z.count = z.per;
    else if (eventFilter === 'Falta') z.count = z.foulF + z.foulC;
    else if (eventFilter === 'Remates')
      z.count = z.shotOnF + z.shotOnC + z.shotOffF + z.shotOffC + z.goalF + z.goalC;
    else if (eventFilter === 'Lateral' || eventFilter === 'SetPieces') z.count = 0;
    else
      z.count =
        z.rec +
        z.per +
        z.foulF +
        z.foulC +
        z.shotOnF +
        z.shotOnC +
        z.shotOffF +
        z.shotOffC +
        z.goalF +
        z.goalC;
  });

  latZones.forEach((lz) => {
    lz.count = eventFilter === 'ALL' || eventFilter === 'Lateral' ? lz.favor + lz.contra : 0;
  });

  const activeSetVal = (v: number) => (eventFilter === 'ALL' || eventFilter === 'SetPieces' ? v : 0);

  const zoneCountsArr = ANALYSIS_ZONES.map((az) => zMap[az.id].count);
  const latCountsArr = latZones.map((lz) => lz.count);
  const setCountsArr = [
    activeSetVal(corners['Córner Defensivo (Izq)']),
    activeSetVal(corners['Córner Ofensivo (Izq)']),
    activeSetVal(corners['Córner Defensivo (Der)']),
    activeSetVal(corners['Córner Ofensivo (Der)']),
    activeSetVal(goalsBox['Arco Propio']),
    activeSetVal(goalsBox['Arco Rival']),
  ];

  const maxZone = Math.max(0, ...zoneCountsArr);
  const maxLat = Math.max(0, ...latCountsArr);
  const maxSet = Math.max(0, ...setCountsArr);

  const totalZoneEvs = zoneCountsArr.reduce((a, b) => a + b, 0);
  const totalLatEvs = latCountsArr.reduce((a, b) => a + b, 0);
  const totalSetEvs = setCountsArr.reduce((a, b) => a + b, 0);
  const totalFiltered =
    eventFilter === 'Lateral'
      ? totalLatEvs
      : eventFilter === 'SetPieces'
        ? totalSetEvs
        : totalZoneEvs + (eventFilter === 'ALL' ? totalLatEvs + totalSetEvs : 0);

  ANALYSIS_ZONES.forEach((az) => {
    zMap[az.id].pct = totalZoneEvs ? Math.round((zMap[az.id].count / totalZoneEvs) * 100) : 0;
  });

  let topLabel = 'Sin eventos en filtro';
  let topCount = 0;
  if (eventFilter === 'Lateral') {
    latZones.forEach((l) => {
      if (l.count > topCount) {
        topCount = l.count;
        topLabel = l.key;
      }
    });
  } else if (eventFilter === 'SetPieces') {
    Object.entries(corners).forEach(([k, v]) => {
      if (v > topCount) {
        topCount = v;
        topLabel = k;
      }
    });
    Object.entries(goalsBox).forEach(([k, v]) => {
      if (v > topCount) {
        topCount = v;
        topLabel = k;
      }
    });
  } else {
    ANALYSIS_ZONES.forEach((az) => {
      const z = zMap[az.id];
      if (z.count > topCount) {
        topCount = z.count;
        topLabel = z.label;
      }
    });
  }
  const topPct = totalFiltered ? Math.round((topCount / totalFiltered) * 100) : 0;

  const thirdSums = { Defensivo: 0, 'Medio Propio': 0, 'Medio Rival': 0, Ofensivo: 0 };
  const laneSums = { Izquierda: 0, Centro: 0, Derecha: 0 };
  ANALYSIS_ZONES.forEach((az) => {
    const c = zMap[az.id].count;
    thirdSums[az.third] += c;
    laneSums[az.lane] += c;
  });

  const pctOf = (v: number, tot: number) => (tot ? Math.round((v / tot) * 100) : 0);
  const laneDenom = totalZoneEvs + (eventFilter === 'Lateral' ? totalLatEvs : 0);
  const izqTot =
    laneSums.Izquierda +
    (eventFilter === 'Lateral'
      ? latZones.filter((l) => l.wing === 'top').reduce((a, b) => a + b.count, 0)
      : 0);
  const derTot =
    laneSums.Derecha +
    (eventFilter === 'Lateral'
      ? latZones.filter((l) => l.wing === 'bot').reduce((a, b) => a + b.count, 0)
      : 0);

  return {
    zones: ANALYSIS_ZONES.map((az) => zMap[az.id]),
    latTop: latZones.filter((l) => l.wing === 'top'),
    latBot: latZones.filter((l) => l.wing === 'bot'),
    corners,
    goalsBox,
    maxZone,
    maxLat,
    maxSet,
    totalFiltered,
    topLabel,
    topCount,
    topPct,
    thirdPct: {
      Defensivo: pctOf(thirdSums.Defensivo, totalZoneEvs),
      'Medio Propio': pctOf(thirdSums['Medio Propio'], totalZoneEvs),
      'Medio Rival': pctOf(thirdSums['Medio Rival'], totalZoneEvs),
      Ofensivo: pctOf(thirdSums.Ofensivo, totalZoneEvs),
    },
    lanePct: {
      Izquierda: pctOf(izqTot, laneDenom),
      Centro: pctOf(laneSums.Centro, laneDenom),
      Derecha: pctOf(derTot, laneDenom),
    },
  };
}

export function buildSavedPlayedMatchRecord(
  session: LiveMatchSession,
  clubState: ClubState
): SavedPlayedMatchRecord {
  const dur = Math.max(
    90,
    getLiveMinuteNumber(session.elapsedSeconds, session.period),
    (Number(session.halfMinutes) || 45) * 2
  );
  const base = getSessionBaseSlots(session, clubState);
  const cpSlots: TacticSlot[] = JSON.parse(JSON.stringify(base.cpSlots));
  const spSlots: TacticSlot[] = JSON.parse(JSON.stringify(base.spSlots));
  const chronological = [...(session.events || [])].reverse();

  const goals = chronological
    .filter((e) => e.category === 'Gol' && e.side === 'A Favor')
    .map((e) => ({
      min: e.minuteNum || 1,
      scorerId: e.scorerId || e.playerId || '',
      assistId: e.assistId || '',
    }));

  const cards = chronological
    .filter(
      (e) =>
        (e.category === 'Tarjeta Amarilla' || e.category === 'Tarjeta Roja') &&
        e.side === 'En Contra' &&
        e.playerId
    )
    .map((e) => ({
      min: e.minuteNum || 1,
      type: (e.cardType || (e.category === 'Tarjeta Roja' ? 'Roja' : 'Amarilla')) as
        | 'Amarilla'
        | 'Roja',
      playerId: Number(e.playerId),
    }));

  const subs = chronological
    .filter((e) => e.category === 'Cambio' && e.outId && e.inId)
    .map((e) => ({
      min: e.minuteNum || 1,
      outId: Number(e.outId),
      inId: Number(e.inId),
    }));

  const map = new Map<number, Omit<SavedMatchParticipant, 'videoStats'>>();
  getCombinedLineupEntries(cpSlots, spSlots).forEach((e) => {
    if (!e.playerId) return;
    map.set(e.playerId, {
      playerId: e.playerId,
      posCode: e.cpPos || e.spPos || 'MC_C',
      isStarter: true,
      minutes: dur,
      goals: 0,
      assists: 0,
      yellow: 0,
      red: 0,
      coachRating: 7.0,
    });
  });

  subs.forEach((sub) => {
    const outP = map.get(sub.outId);
    const outPos =
      outP?.posCode || clubState.squad.find((x) => x.id === sub.inId)?.posCode || 'MC_C';
    if (outP) outP.minutes = Math.min(dur, Math.max(0, sub.min));
    if (sub.inId && !map.has(sub.inId)) {
      map.set(sub.inId, {
        playerId: sub.inId,
        posCode: outPos,
        isStarter: false,
        minutes: Math.max(0, dur - sub.min),
        goals: 0,
        assists: 0,
        yellow: 0,
        red: 0,
        coachRating: 6.8,
      });
    }
  });

  goals.forEach((g) => {
    if (g.scorerId && map.has(Number(g.scorerId))) {
      map.get(Number(g.scorerId))!.goals++;
    }
    if (g.assistId && map.has(Number(g.assistId))) {
      map.get(Number(g.assistId))!.assists++;
    }
  });

  cards.forEach((c) => {
    if (c.playerId && map.has(c.playerId)) {
      if (c.type === 'Amarilla') map.get(c.playerId)!.yellow++;
      else map.get(c.playerId)!.red++;
    }
  });

  const participants: SavedMatchParticipant[] = Array.from(map.values()).map((ps) => ({
    ...ps,
    videoStats: computePlayerVideoStatsFromEvents(session.events, ps.playerId),
  }));

  const st = computeLiveStats(session.events, 'ALL');
  const summaryNote = `Partido Analizado: Rec ${st.recTotal} / Pér ${st.perTotal} | Tiros Arco ${st.shotOnFavor}-${st.shotOnContra} | Desviados ${st.shotOffFavor}-${st.shotOffContra} | Córners ${st.cornerFavor}-${st.cornerContra} | Laterales ${st.latFavor}-${st.latContra} | Faltas ${st.foulFavor}-${st.foulContra}`;
  const matchId = `pm_${Date.now()}`;

  return {
    id: matchId,
    ...(session.scheduledId ? { scheduledId: session.scheduledId } : {}),
    date: session.date || TODAY,
    competition: session.competition.trim() || 'Liga Nacional',
    rival: session.rival.trim(),
    venue: session.venue || 'Local',
    analysisType: 'analyzed',
    goalsFor: Number(session.goalsFor) || 0,
    goalsAgainst: Number(session.goalsAgainst) || 0,
    formationCP: detectFormationShape(cpSlots),
    formationSP: detectFormationShape(spSlots),
    style: clubState.tactics.style || 'Juego de Posición',
    mentality: clubState.tactics.mentality || 'Equilibrada',
    cpSlots,
    spSlots,
    events: { goals, cards, subs },
    playerStats: participants,
    customStarters: JSON.parse(JSON.stringify(session.customStarters || [])),
    rivalPlayers: JSON.parse(JSON.stringify(session.rivalPlayers || [])),
    notes: summaryNote,
    videoAnalysis: {
      stats: st,
      events: JSON.parse(JSON.stringify(session.events || [])),
    },
  };
}

export function exportLiveMatchCsv(session: LiveMatchSession, clubState: ClubState): void {
  const chrono = [...(session.events || [])].reverse();
  const base = getSessionBaseSlots(session, clubState);
  const entries = getCombinedLineupEntries(base.cpSlots, base.spSlots);
  const sysCP = detectFormationShape(base.cpSlots);
  const sysSP = detectFormationShape(base.spSlots);
  const csvEsc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;

  const lines: string[] = [
    ['REPORTE FUTBOL IN - ANALISIS DE PARTIDO (MOVIL DT)'].map(csvEsc).join(','),
    [
      'Fecha',
      session.date || TODAY,
      'Competicion',
      session.competition || 'Liga Nacional',
      'Rival',
      session.rival || 'Rival',
      'Marcador',
      `${session.goalsFor} - ${session.goalsAgainst}`,
      'Sistema CP/SP',
      `${sysCP} / ${sysSP}`,
    ]
      .map(csvEsc)
      .join(','),
    '',
    ['ALINEACION TITULAR DEL PARTIDO'].map(csvEsc).join(','),
    ['Pos CP/SP', 'Dorsal', 'Titular', 'Rol CP', 'Rol SP'].map(csvEsc).join(','),
  ];

  entries.forEach((e) => {
    const p = clubState.squad.find((x) => x.id === e.playerId);
    const posLbl =
      e.mode === 'both'
        ? e.cpPos === e.spPos
          ? getPosObj(e.cpPos).short
          : `${getPosObj(e.cpPos).short}/${getPosObj(e.spPos).short}`
        : getPosObj(e.cpPos || e.spPos).short;
    lines.push(
      [posLbl, p ? `#${p.number}` : '-', p ? p.name : 'Sin asignar', e.cpRole || '-', e.spRole || '-']
        .map(csvEsc)
        .join(',')
    );
  });

  if ((session.rivalPlayers || []).length > 0) {
    lines.push(
      '',
      ['JUGADORES RIVALES REGISTRADOS (OPCIONAL)'].map(csvEsc).join(','),
      ['Dorsal', 'Nombre'].map(csvEsc).join(',')
    );
    (session.rivalPlayers || []).forEach((rp) => {
      lines.push(
        [rp.number ? `#${rp.number}` : '-', rp.name?.trim() || 'Sin nombre'].map(csvEsc).join(',')
      );
    });
  }

  lines.push(
    '',
    ['REGISTRO CRONOLOGICO DE EVENTOS'].map(csvEsc).join(','),
    ['Tiempo (Periodo)', 'Minuto', 'Reloj', 'Categoria', 'Bando', 'Zona', 'Dorsal', 'Jugador', 'Asistencia', 'Jugador Rival', 'Detalle']
      .map(csvEsc)
      .join(',')
  );

  chrono.forEach((e) => {
    const rivalTag = formatRivalPlayerTag({
      number: e.rivalPlayerNumber,
      name: e.rivalPlayerName,
    });
    lines.push(
      [
        periodLabelText(e.period),
        `${e.minuteNum}'`,
        e.timeDisplay,
        e.category,
        e.side || '-',
        e.zoneLabel || 'General',
        e.playerNumber ? `#${e.playerNumber}` : '-',
        e.playerName || '-',
        e.assistName ? `#${e.assistNumber} ${e.assistName}` : '-',
        rivalTag || '-',
        e.detail,
      ]
        .map(csvEsc)
        .join(',')
    );
  });

  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Reporte_FutbolIn_${(session.rival || 'Partido').replace(/[^a-zA-Z0-9_-]/g, '_')}_${session.date || TODAY}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
