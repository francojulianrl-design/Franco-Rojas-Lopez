export const STORAGE_KEY = 'futbol_in_mobile_player_v2_clean';
export const MULTI_STORAGE_KEY = 'fm24_multi_workspaces_v1';
export const DEFAULT_CLUB_ID = 'mi-club-fc';
export const SOLO_WORKSPACE_ID = 'solo-players';
export const LEGACY_STORAGE_KEYS = [
  'fm24_coach_suite_v6',
  'futbol_in_mobile_player_v1',
  'futbol_in_mobile_v1',
];
export const TODAY = '2026-12-09';

export type WorkspaceMode = 'team' | 'solo';

export interface WorkspaceSummary {
  id: string;
  mode: WorkspaceMode;
  clubName: string;
  clubCrest: string;
  dtName: string;
  squadCount: number;
}

export type PlayerTabKey =
  | 'overview'
  | 'training'
  | 'tests'
  | 'nextmatch'
  | 'messages'
  | 'performance';

export type MedicalInstrumentKey = 'hooper' | 'tqr' | 'srpe' | 'restq36';

export type ClinicalStatus =
  | 'Óptimo'
  | 'Molestia'
  | 'Sobrecarga'
  | 'Probable Lesión'
  | 'Lesión';

export interface PositionDef {
  code: string;
  short: string;
  label: string;
  line: 'POR' | 'DEF' | 'MED' | 'DEL';
  side: 'C' | 'I' | 'D';
  cat: 'GK' | 'CB' | 'DF_LAT' | 'WB' | 'DM' | 'CM' | 'AM_W' | 'AM_C' | 'ST';
  coord: { x: number; y: number };
}

export interface RoleDef {
  name: string;
  abbr: string;
  desc: string;
}

export interface TrainingActivity {
  type: string;
  exercise: string;
  description: string;
  load: string;
  measureType: string;
  measureValue: string;
  videoUrl?: string;
}

export interface TrainingSession {
  id: string;
  date: string;
  turn: string;
  title: string;
  load: string;
  media?: { type: string; url: string; label: string; fileName: string };
  activities: TrainingActivity[];
  notes: string;
  completed?: boolean;
  completedAt?: string;
  playerGrades?: Record<string, number>;
  completedBy?: Record<string, string>;
}

export interface GroupTrainingGradeSummary {
  avg: number | null;
  avgText: string;
  count: number;
  label: string;
  tone: 'great' | 'good' | 'warn' | 'alert' | 'empty';
  entries: Array<{
    sessionId: string;
    date: string;
    title: string;
    turn: string;
    grade: number;
  }>;
}

export function getPlayerGradeInGroupSession(
  session: TrainingSession,
  playerId: number
): number | null {
  const grades = session.playerGrades;
  if (!grades || typeof grades !== 'object') return null;
  const raw = grades[String(playerId)];
  if (raw === undefined || raw === null || (raw as unknown) === '') return null;
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0 || n > 7) return null;
  return Math.round(n * 10) / 10;
}

export function computePlayerGroupTrainingGrade(
  playerId: number,
  groupTrainings: TrainingSession[]
): GroupTrainingGradeSummary {
  const entries: GroupTrainingGradeSummary['entries'] = [];
  (groupTrainings || []).forEach((s) => {
    const g = getPlayerGradeInGroupSession(s, playerId);
    if (g !== null) {
      entries.push({
        sessionId: s.id,
        date: s.date,
        title: s.title,
        turn: s.turn,
        grade: g,
      });
    }
  });
  entries.sort((a, b) => b.date.localeCompare(a.date));
  if (entries.length === 0) {
    return {
      avg: null,
      avgText: '—',
      count: 0,
      label: 'Sin notas',
      tone: 'empty',
      entries: [],
    };
  }
  const avg =
    Math.round((entries.reduce((acc, e) => acc + e.grade, 0) / entries.length) * 10) / 10;
  const tone: GroupTrainingGradeSummary['tone'] =
    avg >= 6.0 ? 'great' : avg >= 5.0 ? 'good' : avg >= 4.0 ? 'warn' : 'alert';
  const label =
    avg >= 6.0 ? 'Sobresaliente' : avg >= 5.0 ? 'Bueno' : avg >= 4.0 ? 'Regular' : 'A mejorar';
  return {
    avg,
    avgText: avg.toFixed(1),
    count: entries.length,
    label,
    tone,
    entries,
  };
}

export interface KinesioSession {
  id: string;
  date: string;
  turn: string;
  phase: string;
  title: string;
  load: string;
  painPre: number;
  painPost: number;
  kinesiologist: string;
  media?: { type: string; url: string; label: string; fileName: string };
  activities: TrainingActivity[];
  notes: string;
  completed?: boolean;
  completedAt?: string;
  completedBy?: Record<string, string>;
}

export function sanitizeVideoUrl(raw?: string): string {
  const s = String(raw || '').trim();
  if (!s) return '';
  if (/^(javascript|data|vbscript):/i.test(s)) return '';
  const candidate = /^https?:\/\//i.test(s) ? s : `https://${s}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
    return parsed.href;
  } catch {
    return '';
  }
}

export function extractYouTubeVideoId(urlStr: string): string | null {
  try {
    const u = new URL(urlStr);
    const host = u.hostname.replace(/^www\./i, '').toLowerCase();
    if (host === 'youtu.be') {
      const id = u.pathname.split('/').filter(Boolean)[0] || '';
      return /^[A-Za-z0-9_-]{6,15}$/.test(id) ? id : null;
    }
    if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
      const vParam = u.searchParams.get('v');
      if (vParam && /^[A-Za-z0-9_-]{6,15}$/.test(vParam)) return vParam;
      const pathMatch = u.pathname.match(/^\/(?:embed|shorts|live|v)\/([A-Za-z0-9_-]{6,15})/i);
      if (pathMatch) return pathMatch[1];
    }
  } catch {
    // fallback to regex below
  }
  const fallback = urlStr.match(
    /(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,15})/i
  );
  return fallback ? fallback[1] : null;
}

export function getVideoEmbedInfo(
  raw?: string
): { kind: 'iframe' | 'video' | 'link'; src: string; original: string } | null {
  const clean = sanitizeVideoUrl(raw);
  if (!clean) return null;
  const ytId = extractYouTubeVideoId(clean);
  if (ytId) {
    return {
      kind: 'iframe',
      src: `https://www.youtube.com/embed/${ytId}?rel=0&playsinline=1`,
      original: clean,
    };
  }
  const vmMatch = clean.match(/vimeo\.com\/(?:video\/)?(\d{5,12})/i);
  if (vmMatch) {
    return { kind: 'iframe', src: `https://player.vimeo.com/video/${vmMatch[1]}`, original: clean };
  }
  const gdMatch = clean.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/i);
  if (gdMatch) {
    return { kind: 'iframe', src: `https://drive.google.com/file/d/${gdMatch[1]}/preview`, original: clean };
  }
  if (/\.(mp4|webm|ogg)(\?|$)/i.test(clean)) {
    return { kind: 'video', src: clean, original: clean };
  }
  return { kind: 'link', src: clean, original: clean };
}

export interface HooperEntry {
  id: string;
  date: string;
  time: string;
  sleep: number;
  fatigue: number;
  stress: number;
  doms: number;
  total: number;
}

export interface TqrEntry {
  id: string;
  date: string;
  time: string;
  score: number;
}

export interface SrpeEntry {
  id: string;
  date: string;
  time: string;
  rpe: number;
  minutes: number;
  ua: number;
}

export interface RestqEntry {
  id: string;
  date: string;
  time: string;
  stressAvg: number;
  recoveryAvg: number;
  balance: number;
  stVals: number[];
  rcVals: number[];
}

export type PhysicalTestCategory =
  | 'standard'
  | 'force_platform'
  | 'fv_sprint'
  | 'nordbord'
  | 'forceframe'
  | 'wblt_ankle'
  | 'hip_mobility'
  | 'hamstring_ext'
  | 'thoracic_mob';

export const STAFF_ONLY_PHYSICAL_CATEGORIES: ReadonlySet<string> = new Set([
  'wblt_ankle',
  'hip_mobility',
  'hamstring_ext',
  'thoracic_mob',
]);

export function isStaffOnlyPhysicalTestName(testName = ''): boolean {
  const n = String(testName || '').toLowerCase();
  return (
    n.includes('wblt') ||
    n.includes('tobillo') ||
    n.includes('dorsiflex') ||
    n.includes('estocada') ||
    n.includes('thomas') ||
    n.includes('bkfo') ||
    n.includes('fall out') ||
    n.includes('ri/re') ||
    n.includes('cadera clínica') ||
    n.includes('rotación interna') ||
    n.includes('ake') ||
    n.includes('90-90') ||
    n.includes('slr') ||
    n.includes('extensibilidad') ||
    n.includes('pierna recta') ||
    n.includes('torácic') ||
    n.includes('toracic') ||
    n.includes('lumbar locked') ||
    n.includes('t1-t2')
  );
}

export function isStaffOnlyPhysicalEntry(
  entry?: { staffOnly?: boolean; category?: string; testName?: string; protocolLabel?: string } | null
): boolean {
  if (!entry) return false;
  if (entry.staffOnly) return true;
  if (entry.category && STAFF_ONLY_PHYSICAL_CATEGORIES.has(entry.category)) return true;
  if (entry.testName && isStaffOnlyPhysicalTestName(entry.testName)) return true;
  if (entry.protocolLabel && isStaffOnlyPhysicalTestName(entry.protocolLabel)) return true;
  return false;
}

export interface ForcePlatformData {
  cmjFlightS: number;
  cmjHeightCm: number;
  cmjContrTimeS: number;
  rsiMod: number;
  rfdDeltaF: number;
  rfdDeltaMs: number;
  rfdNs: number;
  excLeftN: number;
  excRightN: number;
  excAsymPct: number;
  excDom: string;
  concLeftN: number;
  concRightN: number;
  concAsymPct: number;
  concDom: string;
  djDropCm: number;
  djContactS: number;
  djFlightS: number;
  djHeightCm: number;
  djRsi: number;
  djRsiRatio?: number;
  status: string;
}

export interface FvSprintData {
  massKg: number;
  heightCm: number;
  t10: number;
  t20: number;
  t30: number;
  v010: number;
  v1020: number;
  v2030: number;
  v0: number;
  tau: number;
  a0: number;
  f0N: number;
  f0Rel: number;
  pmaxW: number;
  pmaxRel: number;
  sfv: number;
  fvImbPct: number;
  deficit: string;
  recommendation: string;
}

export interface NordBordData {
  massKg: number;
  leftN: number;
  rightN: number;
  avgN: number;
  minN: number;
  relLeft: number;
  relRight: number;
  relAvg: number;
  asymPct: number;
  domSide: string;
  status: string;
  interpretation: string;
}

export interface ForceFrameAngleData {
  adL: number;
  adR: number;
  abL: number;
  abR: number;
  adAvg: number;
  abAvg: number;
  adRel: number;
  adAsymPct: number;
  adDom: string;
  abAsymPct: number;
  abDom: string;
  ratioL: number;
  ratioR: number;
  ratioAvg: number;
  status: string;
}

export interface ForceFrameData {
  massKg: number;
  deg45: ForceFrameAngleData | null;
  deg60: ForceFrameAngleData | null;
  status: string;
  interpretation: string;
}

export interface PhysicalTestEntry {
  id?: string;
  date: string;
  evaluator: string;
  category?: PhysicalTestCategory;
  protocolLabel?: string;
  summaryLine?: string;
  staffOnly?: boolean;
  sprint30: number;
  yoyo: number;
  cmj: number;
  agility: number;
  fat: number;
  extras: { name: string; value: string; unit: string }[];
  notes: string;
  forcePlatform?: ForcePlatformData;
  fvSprint?: FvSprintData;
  nordBord?: NordBordData;
  forceFrame?: ForceFrameData;
  wbltAnkle?: Record<string, unknown>;
  hipMobility?: Record<string, unknown>;
  hamstringExt?: Record<string, unknown>;
  thoracicMob?: Record<string, unknown>;
}

export interface MatchLogEntry {
  id: string | number;
  matchId?: string;
  date: string;
  competition: string;
  opponent: string;
  posCode: string;
  minutes: number;
  goals: number;
  assists: number;
  yellow: number;
  red: number;
  coachRating: number;
  analysisType?: 'analyzed' | 'basic';
  videoStats?: {
    rec: number;
    shotsOn: number;
    shotsOff: number;
    foulFavor: number;
    foulContra: number;
    zonesText: string;
  };
  notes?: string;
}

export interface Player {
  id: number;
  clubId?: string;
  playerMode?: WorkspaceMode;
  name: string;
  number: number;
  accessCode: string;
  posCode: string;
  positions: Record<string, 'Natural' | 'Eficaz' | 'Competente'>;
  roleCP: string;
  roleSP: string;
  age: number;
  nat: string;
  height: number;
  weight: number;
  foot: string;
  phone: string;
  personality: string;
  photo?: string;
  availability: {
    status: 'Disponible' | 'No disponible';
    reason: string;
    until: string;
    note: string;
  };
  clinicalStatus: ClinicalStatus;
  injuryData: {
    diagnosis: string;
    severity: string;
    startDate: string;
    daysOut: number;
    returnDate: string;
    notes: string;
  };
  trainingProfile: {
    workload: string;
    objective: string;
    notes: string;
  };
  individualTrainings: TrainingSession[];
  kinesioSessions: KinesioSession[];
  medicalAssessments: {
    hooper: HooperEntry[];
    tqr: TqrEntry[];
    srpe: SrpeEntry[];
    restq36: RestqEntry[];
  };
  emergency: {
    name: string;
    relation: string;
    phone: string;
    notes: string;
  };
  medical: {
    status: string;
    blood: string;
    allergies: string;
    lastCheck: string;
    notes: string;
  };
  stats: {
    tecnico: Record<string, number>;
    mental: Record<string, number>;
    fisico: Record<string, number>;
  };
  matchLogs: MatchLogEntry[];
  physicalTests: PhysicalTestEntry[];
  nutrition?: PlayerNutrition;
  psychology?: PlayerPsychology;
}

export interface NutritionDayPreset {
  label: string;
  choGkg: number;
  protGkg: number;
  fatGkg: number;
  plate: { carb: number; prot: number; veg: number };
  summary: string;
  preTip: string;
  duringTip: string;
  postTip: string;
}

export interface HydrationLogEntry {
  id: string;
  date: string;
  weightPre: number;
  weightPost: number;
  lossKg: number;
  sweatLossPct: number;
  litersToReplace: number;
  urineScore?: number;
  status: string;
  notes?: string;
}

export interface SupplementEntry {
  id: string;
  name: string;
  dose: string;
  timing: string;
  status: 'Activo' | 'Pausado';
  notes?: string;
}

export interface BodyCompEntry {
  id: string;
  date: string;
  weightKg: number;
  fatPct: number;
  musclePct: number;
  sum6FoldsMm: number;
  bmi: number;
  fatKg: number;
  leanKg: number;
  muscleKg: number;
  notes?: string;
}

export interface PlayerNutrition {
  dayType: string;
  hydrationGoalL: number;
  electrolytes: string;
  playerTip: string;
  hydrationLogs: HydrationLogEntry[];
  supplements: SupplementEntry[];
  bodyCompLogs: BodyCompEntry[];
}

export interface MentalLoadLogEntry {
  id: string;
  date: string;
  stress: number;
  confidence: number;
  focus: number;
  context: string;
  staffNotes?: string;
}

export interface RehabAdherence {
  adherencePct: number;
  mood: string;
  weeklyGoal: string;
  lastUpdate: string;
  notes?: string;
}

export interface PlayerPsychology {
  focusRoutine: string;
  playerFocusTip: string;
  mentalLogs: MentalLoadLogEntry[];
  rehabAdherence: RehabAdherence;
}

export interface TeamNutritionPlan {
  dayType: string;
  hydrationGoalL: number;
  preTip: string;
  duringTip: string;
  postTip: string;
  notes: string;
}

export const NUTRITION_DAY_PRESETS: Record<string, NutritionDayPreset> = {
  Descanso: {
    label: 'Descanso / Regeneración',
    choGkg: 3.5,
    protGkg: 1.8,
    fatGkg: 1.0,
    plate: { carb: 25, prot: 30, veg: 45 },
    summary: 'Más verduras, frutas y proteína para reparar el músculo sin exceso calórico.',
    preTip: 'Desayuno liviano con fruta, avena o pan integral + huevo o yogur.',
    duringTip: 'Agua fresca a sorbos durante el día (sin bebidas azucaradas).',
    postTip: 'Cena rica en proteína magra, verduras variadas y grasas saludables (palta/oliva).',
  },
  'Carga Baja/Media': {
    label: 'Entreno Carga Baja / Media',
    choGkg: 5.0,
    protGkg: 1.8,
    fatGkg: 1.0,
    plate: { carb: 35, prot: 30, veg: 35 },
    summary: 'Plato equilibrado: energía suficiente para entrenar bien y recuperar rápido.',
    preTip: '2–3 h antes: arroz, pasta o pan con proteína liviana (pollo, atún o huevo) + fruta.',
    duringTip: 'Agua en pausas; si entrenas más de 60 min, suma 1 fruta o isotónica.',
    postTip: 'Dentro de 30–60 min: leche/yogur con fruta o sándwich con proteína.',
  },
  'Carga Alta': {
    label: 'Entreno Carga Alta / Doble Turno',
    choGkg: 6.5,
    protGkg: 2.0,
    fatGkg: 1.0,
    plate: { carb: 50, prot: 25, veg: 25 },
    summary: 'Medio plato de carbohidratos para llenar el tanque de energía y evitar fatiga.',
    preTip: '2–3 h antes: plato fuerte de pasta, arroz o papa + proteína magra; 45 min antes: plátano.',
    duringTip: 'Hidratación constante (500–750 ml/h) + bebida isotónica con electrolitos.',
    postTip: 'Recuperación rápida (primeros 30 min): carbohidrato + proteína (ej. batido o arroz con pollo).',
  },
  'Pre-Partido (MD-1)': {
    label: 'Pre-Partido (MD-1 · Carga de Glucógeno)',
    choGkg: 7.0,
    protGkg: 1.8,
    fatGkg: 0.9,
    plate: { carb: 55, prot: 25, veg: 20 },
    summary: 'Llenar los depósitos de energía antes del partido, evitando frituras y salsas pesadas.',
    preTip: 'Comidas basadas en arroz, fideos, papas o pan blanco/suave + proteína magra.',
    duringTip: 'Tomar agua con regularidad durante todo el día hasta que la orina salga clara.',
    postTip: 'Cena pre-partido fácil de digerir (pasta/arroz + pollo/pescado) y dormir bien.',
  },
  'Día de Partido (MD)': {
    label: 'Día de Partido (MD)',
    choGkg: 7.5,
    protGkg: 1.8,
    fatGkg: 0.8,
    plate: { carb: 60, prot: 25, veg: 15 },
    summary: 'Energía rápida y digestión liviana: cero frituras ni comidas nuevas antes de jugar.',
    preTip: '3–4 h antes: carbohidratos simples/medios + poca fibra; 60 min antes: plátano o barra.',
    duringTip: 'Agua e isotónica en calentamiento, entretiempo y pausas de hidratación.',
    postTip: 'Primeros 30 min post-partido: reponer líquido + carbohidratos y proteína.',
  },
  'Post-Partido (MD+1)': {
    label: 'Post-Partido (MD+1 · Recuperación)',
    choGkg: 5.5,
    protGkg: 2.0,
    fatGkg: 1.0,
    plate: { carb: 40, prot: 30, veg: 30 },
    summary: 'Reconstruir fibras musculares, bajar inflamación y recuperar electrolitos.',
    preTip: 'Desayuno completo con proteína, fruta rica en antioxidantes y carbohidratos.',
    duringTip: 'Reponer líquidos y sales minerales durante la mañana y sesión regenerativa.',
    postTip: 'Almuerzo y cena con proteína de calidad, frutos rojos/verduras y pescado o aceite de oliva.',
  },
};

export const DEFAULT_TEAM_NUTRITION_PLAN: TeamNutritionPlan = {
  dayType: 'Carga Baja/Media',
  hydrationGoalL: 2.5,
  preTip: NUTRITION_DAY_PRESETS['Carga Baja/Media'].preTip,
  duringTip: NUTRITION_DAY_PRESETS['Carga Baja/Media'].duringTip,
  postTip: NUTRITION_DAY_PRESETS['Carga Baja/Media'].postTip,
  notes: '',
};

export function getEffectiveNutritionPlan(
  player: Player,
  teamPlan?: TeamNutritionPlan
): {
  dayType: string;
  preset: NutritionDayPreset;
  hydrationGoalL: number;
  electrolytes: string;
  preTip: string;
  duringTip: string;
  postTip: string;
  playerTip: string;
} {
  const team = teamPlan || DEFAULT_TEAM_NUTRITION_PLAN;
  const pn = player.nutrition;
  const dayType =
    pn?.dayType && pn.dayType !== 'Auto' && NUTRITION_DAY_PRESETS[pn.dayType]
      ? pn.dayType
      : NUTRITION_DAY_PRESETS[team.dayType]
        ? team.dayType
        : 'Carga Baja/Media';
  const preset = NUTRITION_DAY_PRESETS[dayType] || NUTRITION_DAY_PRESETS['Carga Baja/Media'];
  const weightKg = Number(player.weight) || 70;
  const hydrationGoalL =
    Number(pn?.hydrationGoalL) > 0
      ? Number(pn?.hydrationGoalL)
      : Number(team.hydrationGoalL) ||
        Number(Math.max(2.0, Math.min(4.0, weightKg * 0.038)).toFixed(1));
  return {
    dayType,
    preset,
    hydrationGoalL,
    electrolytes: pn?.electrolytes || '500 ml isotónica en sesiones > 60 min',
    preTip: team.preTip || preset.preTip,
    duringTip: team.duringTip || preset.duringTip,
    postTip: team.postTip || preset.postTip,
    playerTip: pn?.playerTip || team.notes || preset.summary,
  };
}

export interface ScheduledMedTest {
  id: string;
  instrument: MedicalInstrumentKey;
  frequency: 'Diario' | 'Semanal' | 'Quincenal' | 'Mensual' | 'Única vez';
  target: 'ALL' | number;
  startDate: string;
  time: string;
}

export interface ScheduledPhysicalTest {
  id: string;
  testName: string;
  frequency: 'Diario' | 'Semanal' | 'Quincenal' | 'Mensual' | 'Única vez';
  target: 'ALL' | number;
  startDate: string;
  time: string;
  evaluator: string;
  notes: string;
  staffOnly?: boolean;
}

export interface ScheduledMatch {
  id: string;
  date: string;
  time: string;
  competition: string;
  rival: string;
  venue: 'Local' | 'Visita';
  notes: string;
}

export interface TacticSlot {
  slotIdx: number;
  playerId: number | null;
  row: number;
  col: number;
  pos: string;
  role: string;
}

export interface MessageThreadItem {
  author: string;
  mine: boolean;
  time: string;
  text: string;
}

export interface ClubMessage {
  id: number | string;
  folder: 'inbox' | 'sent';
  type: 'alert' | 'individual' | 'group';
  unread: boolean;
  playerId?: number;
  sender: string;
  recipients: string;
  date: string;
  subject: string;
  thread: MessageThreadItem[];
}

export interface StaffContact {
  id: string;
  fullName: string;
  role: string;
}

export interface PlayedMatchRef {
  id: string;
  scheduledId?: string;
  date: string;
  rival: string;
}

export interface StaffAccount {
  id: string;
  clubId?: string;
  fullName: string;
  role: string;
  password: string;
  active: boolean;
}

export interface ClubState {
  clubId?: string;
  workspaceMode?: WorkspaceMode;
  clubName?: string;
  clubCrest?: string;
  squad: Player[];
  messages: ClubMessage[];
  staffContacts: StaffContact[];
  staffAccounts?: StaffAccount[];
  tactics: {
    style: string;
    mentality: string;
    cpSlots: TacticSlot[];
    spSlots: TacticSlot[];
    subs: number[];
  };
  scheduledMatches: ScheduledMatch[];
  playedMatches?: PlayedMatchRef[];
  groupTrainings: TrainingSession[];
  groupRecoverySessions: KinesioSession[];
  scheduledMedTests: ScheduledMedTest[];
  scheduledPhysicalTests: ScheduledPhysicalTest[];
  teamNutritionPlan?: TeamNutritionPlan;
}

export const POSITIONS_CATALOG: PositionDef[] = [
  { code: 'POR_C', short: 'POR', label: 'Portero', line: 'POR', side: 'C', cat: 'GK', coord: { x: 10, y: 50 } },
  { code: 'DF_D', short: 'LD', label: 'Lateral Derecho', line: 'DEF', side: 'D', cat: 'DF_LAT', coord: { x: 24, y: 80 } },
  { code: 'DF_I', short: 'LI', label: 'Lateral Izquierdo', line: 'DEF', side: 'I', cat: 'DF_LAT', coord: { x: 24, y: 20 } },
  { code: 'DF_C', short: 'DFC', label: 'Defensa Central', line: 'DEF', side: 'C', cat: 'CB', coord: { x: 24, y: 50 } },
  { code: 'CR_D', short: 'CRD', label: 'Carrilero Derecho', line: 'DEF', side: 'D', cat: 'WB', coord: { x: 37, y: 83 } },
  { code: 'CR_I', short: 'CRI', label: 'Carrilero Izquierdo', line: 'DEF', side: 'I', cat: 'WB', coord: { x: 37, y: 17 } },
  { code: 'MCD_D', short: 'MCDD', label: 'Mediocentro Derecho', line: 'MED', side: 'D', cat: 'DM', coord: { x: 43, y: 69 } },
  { code: 'MCD_I', short: 'MCDI', label: 'Mediocentro Izquierdo', line: 'MED', side: 'I', cat: 'DM', coord: { x: 43, y: 31 } },
  { code: 'MCD_C', short: 'MCD', label: 'Mediocentro Defensivo', line: 'MED', side: 'C', cat: 'DM', coord: { x: 43, y: 50 } },
  { code: 'MC_D', short: 'MD', label: 'Interior Derecho', line: 'MED', side: 'D', cat: 'CM', coord: { x: 58, y: 74 } },
  { code: 'MC_I', short: 'MI', label: 'Interior Izquierdo', line: 'MED', side: 'I', cat: 'CM', coord: { x: 58, y: 26 } },
  { code: 'MC_C', short: 'MC', label: 'Mediocampista Central', line: 'MED', side: 'C', cat: 'CM', coord: { x: 58, y: 50 } },
  { code: 'MP_D', short: 'ED', label: 'Extremo Derecho', line: 'DEL', side: 'D', cat: 'AM_W', coord: { x: 75, y: 80 } },
  { code: 'MP_I', short: 'EI', label: 'Extremo Izquierdo', line: 'DEL', side: 'I', cat: 'AM_W', coord: { x: 75, y: 20 } },
  { code: 'MP_C', short: 'MP', label: 'Mediapunta', line: 'DEL', side: 'C', cat: 'AM_C', coord: { x: 74, y: 50 } },
  { code: 'DL_C', short: 'DC', label: 'Delantero Centro', line: 'DEL', side: 'C', cat: 'ST', coord: { x: 89, y: 50 } },
];

export const MEDICAL_INSTRUMENTS: {
  key: MedicalInstrumentKey;
  shortName: string;
  name: string;
  measures: string;
  scale: string;
  when: string;
  defaultFrequency: ScheduledMedTest['frequency'];
  ref: string;
}[] = [
  {
    key: 'hooper',
    shortName: 'Hooper',
    name: 'Índice de Hooper',
    measures: 'Sueño, fatiga, estrés y dolor muscular (DOMS)',
    scale: '1 a 7 por ítem · suma 4–28',
    when: '~30 min antes de entrenar',
    defaultFrequency: 'Diario',
    ref: 'Hooper y Mackinnon (1995)',
  },
  {
    key: 'tqr',
    shortName: 'TQR',
    name: 'TQR (Total Quality Recovery)',
    measures: 'Recuperación percibida global',
    scale: '6 a 20 · 13+ adecuada',
    when: 'Antes de la primera sesión',
    defaultFrequency: 'Diario',
    ref: 'Kenttä y Hassmén (1998)',
  },
  {
    key: 'srpe',
    shortName: 's-RPE',
    name: 's-RPE (Borg CR-10)',
    measures: 'Intensidad global y carga interna',
    scale: '0 a 10 × minutos = UA',
    when: '~15–30 min post-sesión',
    defaultFrequency: 'Diario',
    ref: 'Foster et al. (2001)',
  },
  {
    key: 'restq36',
    shortName: 'RESTQ-36',
    name: 'RESTQ-Sport-36',
    measures: 'Estrés y recuperación general/deportiva',
    scale: '12 escalas · 0 a 6',
    when: 'Control quincenal / semanal',
    defaultFrequency: 'Quincenal',
    ref: 'Kellmann y Kallus (2016)',
  },
];

export const RESTQ_SCALES = {
  stress: [
    'Estrés General',
    'Estrés Emocional',
    'Estrés Social',
    'Conflictos / Presión',
    'Fatiga',
    'Falta de Energía / Lesiones',
  ],
  recovery: [
    'Éxito Deportivo',
    'Recuperación Social',
    'Recuperación Física',
    'Bienestar General',
    'Calidad de Sueño',
    'Autorregulación y Eficacia',
  ],
};

const LEGACY_ROLE_NAME_MAP: Record<string, string> = {
  'Portero (GK)': 'Portero',
  'Portero con toque (BPGK)': 'Portero con toque',
  'Portero práctico (NNGK)': 'Portero práctico',
  'Portero cierre (SK)': 'Portero cierre',
  'Portero de línea (LHGK)': 'Portero de línea',
  'Defensa central (CB)': 'Defensa central',
  'Central con toque (BPCB)': 'Central con toque',
  'Central práctico (NNCB)': 'Central práctico',
  'Central adelantado (ACB)': 'Central adelantado',
  'Central marcador / agresivo': 'Central marcador',
  'Medio cierre (Halfback) (Centro)': 'Medio cierre',
  'Mediocentro que se incrusta (Dropping DM) (Centro)': 'Mediocentro de cierre',
  'Mediapunta (AM) (Centro)': 'Mediapunta',
  'Rol libre (Free Role) (Centro)': 'Rol libre',
  'Delantero sorpresa (Shadow Striker)': 'Delantero sorpresa',
  'Desmarque central (AM) (Centro)': 'Desmarque central',
  'Desmarque a bandas (AM) (Izq. / Der.)': 'Desmarque a bandas',
  'Delantero centro (CF)': 'Delantero centro',
  'Ariete (Poacher)': 'Ariete',
  'Delantero de ruptura — Izquierda': 'Delantero de ruptura izquierdo',
  'Delantero de ruptura — Derecha': 'Delantero de ruptura derecho',
  'Falso 9 (False 9)': 'Falso 9',
  'Delantero objetivo (Target Forward)': 'Delantero objetivo',
  'Delantero de seguimiento (Tracking CF)': 'Delantero de seguimiento',
  'Referencia de contra — Izquierda': 'Referencia de contra izquierda',
  'Referencia de contra — Derecha': 'Referencia de contra derecha',
};

export function normalizeRoleName(roleName: string | undefined, posCode = ''): string {
  if (!roleName || typeof roleName !== 'string') return '';
  const trimmed = roleName.trim();
  if (LEGACY_ROLE_NAME_MAP[trimmed]) return LEGACY_ROLE_NAME_MAP[trimmed];
  if (trimmed === 'Mediocentro presionante (Pressing)' && posCode === 'MP_C') return 'Mediapunta presionante';
  const cleaned = trimmed
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s*[—–-]\s*(Izquierda|Derecha|Centro)\s*$/i, '')
    .trim();
  if (cleaned === 'Mediocentro / Centrocampista') return 'Mediocentro';
  if (cleaned === 'Organizador de mediocampo') return 'Organizador';
  if (cleaned === 'Centrocampista abierto') return 'Interior abierto';
  if (cleaned === 'Centrocampista de pasillo') return 'Interior de pasillo';
  if (cleaned === 'Centrocampista interceptor') return 'Mediocentro interceptor';
  if (cleaned === 'Mediocentro que se incrusta') return 'Mediocentro de cierre';
  if (cleaned === 'Extremo / MP de seguimiento') return 'Extremo de seguimiento';
  if (cleaned === 'Extremo / MP estándar') return 'Extremo posicional';
  if (cleaned === 'Central marcador / agresivo') return 'Central marcador';
  return cleaned;
}

export const ROLE_DESCRIPTIONS_CP: Record<string, string> = {
  Portero: 'Distribuye en corto o medio alcance de forma segura y equilibrada.',
  'Portero con toque': 'Actúa como hombre libre en salida, atrae presión rival y busca pases progresivos.',
  'Portero práctico': 'Despeja en largo sin asumir riesgos ante presión alta.',
  'Defensa central': 'Circulación limpia y segura sin aventurarse en exceso.',
  'Central con toque': 'Conduce hacia adelante y filtra pases verticales rompiendo líneas.',
  'Central práctico': 'Prioriza despejar rápido y evitar pérdidas en zonas sensibles.',
  'Central adelantado': 'Avanza a la zona de mediocentros para generar superioridad.',
  'Central abierto': 'En línea de 3, se abre por banda y se proyecta por el carril exterior.',
  Lateral: 'Ofrece apoyo por banda manteniendo equilibrio posicional.',
  'Lateral interior': 'Se cierra por dentro como tercer central en salida de balón.',
  Carrilero: 'Sube constantemente por su carril para dar amplitud y centrar.',
  'Carrilero inverso': 'Se mete hacia el mediocampo desde la banda para asociarse por dentro.',
  'Carrilero adelantado': 'Actúa casi como extremo por su banda con alta proyección ofensiva.',
  'Carrilero organizador': 'Genera juego desde la banda con centros tempranos, diagonales y pases filtrados.',
  Mediocentro: 'Apoyo posicional equilibrado para conectar defensa y ataque.',
  'Pivote organizador': 'Se ofrece en la base para marcar el ritmo y distribuir en corto y largo.',
  'Medio cierre': 'Se incrusta entre centrales formando línea de 3 en la salida.',
  Organizador: 'Sube con el balón, pide apoyos constantes y filtra pases ofensivos.',
  Todocampista: 'Recorre área a área aportando volumen, conducción y llegada a segunda línea.',
  'Organizador todoterreno': 'Se mueve libremente por la medular pidiendo el balón y creando juego.',
  'Interior abierto': 'Cubre el pasillo exterior e interior dando equilibrio.',
  'Interior de pasillo': 'Ataca el espacio intermedio entre lateral y central rival.',
  Extremo: 'Mantiene amplitud pegado a la banda, encara y busca centrar.',
  'Extremo interior': 'Parte desde la banda y recorta hacia dentro liberando el carril.',
  'Extremo organizador': 'Se cierra desde la banda para crear juego y filtrar el último pase.',
  'Delantero interior': 'Busca diagonales agresivas hacia el área desde la banda para finalizar.',
  'Delantero de pasillo': 'Ataca espacios libres en el área desde su banda para finalizar.',
  Mediapunta: 'Se ubica entre líneas para enlazar mediocentros y delanteros.',
  'Rol libre': 'Libertad de movimiento para buscar balón y generar ventajas.',
  'Delantero sorpresa': 'Llega con fuerza al área aprovechando los espacios que libera el punta.',
  'Delantero centro': 'Referencia integral: combina apoyos, juego de espaldas y desmarques.',
  Ariete: 'Juega al límite del fuera de juego enfocado en rematar dentro del área.',
  'Delantero de ruptura central': 'Ataca continuamente el espacio a la espalda de los centrales por el carril central.',
  'Delantero de ruptura izquierdo': 'Cae hacia el canal izquierdo para estirar la defensa y atacar el espacio.',
  'Delantero de ruptura derecho': 'Cae hacia el canal derecho para estirar la defensa y atacar el espacio.',
  'Falso 9': 'Retrocede a zonas intermedias para atraer centrales y generar superioridad interior.',
  'Delantero objetivo': 'Fija centrales, disputa balones largos y descarga de cara.',
};

export const ROLE_DESCRIPTIONS_SP: Record<string, string> = {
  Portero: 'Defensa estándar de portería y salidas controladas.',
  'Portero cierre': 'Adelanta su posición para cortar balones largos a la espalda defensiva.',
  'Portero de línea': 'Permanece cerca de la línea de gol para responder en bloques bajos.',
  'Defensa central': 'Mantiene la alineación y defiende su zona con equilibrio.',
  'Central marcador': 'Salta de la línea para presionar y chocar con el rival que recibe.',
  'Central de cobertura': 'Retrocede unos metros para vigilar la espalda de centrales que saltan.',
  Lateral: 'Defiende su sector manteniendo la estructura defensiva.',
  'Lateral de contención': 'Prioriza conservar la posición en su costado antes que saltar a presionar.',
  'Lateral presionante': 'Salta alto por su banda para encimar al portador o extremo rival.',
  'Carrilero de contención': 'Repliega rápido a la línea defensiva en bloque medio o bajo.',
  'Carrilero presionante': 'Presiona arriba por la banda para dificultar la salida rival.',
  Mediocentro: 'Cubre su carril y bascula de forma equilibrada.',
  'Mediocentro de pantalla': 'Protege el frontal del área y corta líneas de pase sin salir de zona.',
  'Mediocentro presionante': 'Salta hacia adelante con intensidad para recuperar en presión alta.',
  'Mediocentro de cierre': 'En bloque bajo se mete entre centrales para reforzar el área.',
  'Mediocentro interceptor': 'Baja a la zona de pivote para frenar recepciones rivales entre líneas.',
  'Medio de cobertura': 'Bascula hacia su sector para cubrir subidas del lateral.',
  'Extremo de seguimiento': 'Repliega por la banda para ayudar al lateral y cerrar líneas.',
  'Extremo posicional': 'Mantiene altura media en la banda para presionar la salida rival.',
  'Desmarque abierto': 'Se queda descolgado en banda al perder el balón para lanzar contras.',
  'Desmarque interior': 'Se mantiene arriba cerrándose hacia el carril central.',
  'Desmarque central': 'Queda libre por el centro a espaldas de los medios rivales.',
  'Desmarque a bandas': 'Se abre hacia los costados libres al robar para iniciar transiciones.',
  'Mediapunta presionante': 'Acosa la salida rival entre líneas y presiona tras pérdida.',
  'Delantero centro': 'Presión equilibrada sobre los centrales y salida rival.',
  'Delantero de seguimiento': 'Acosa intensamente la salida rival y baja a tapar al pivote.',
  'Referencia de contra central': 'Permanece adelantado en el carril central buscando ganar la espalda.',
  'Referencia de contra izquierda': 'En bloque bajo cae hacia el sector izquierdo para recibir al espacio.',
  'Referencia de contra derecha': 'En bloque bajo cae hacia el sector derecho para recibir al espacio.',
};

const ROLE_ABBR_MAP: Record<string, string> = {
  Portero: 'POR',
  'Portero con toque': 'PJP',
  'Portero práctico': 'PPR',
  'Portero cierre': 'PCI',
  'Portero de línea': 'PLI',
  'Defensa central': 'DFC',
  'Central con toque': 'CCT',
  'Central práctico': 'CPR',
  'Central adelantado': 'CAD',
  'Central abierto': 'CAB',
  'Central marcador': 'CMA',
  'Central de cobertura': 'CC',
  Lateral: 'LAT',
  'Lateral interior': 'LAI',
  'Lateral de contención': 'LCO',
  'Lateral presionante': 'LPR',
  Carrilero: 'CRR',
  'Carrilero inverso': 'CRI',
  'Carrilero adelantado': 'LOA',
  'Carrilero organizador': 'CRO',
  'Carrilero de contención': 'CCO',
  'Carrilero presionante': 'CPR',
  Mediocentro: 'MC',
  'Pivote organizador': 'PVO',
  'Medio cierre': 'MCI',
  Organizador: 'OM',
  Todocampista: 'CTD',
  'Organizador todoterreno': 'CO',
  'Interior abierto': 'CAB',
  'Interior de pasillo': 'CPA',
  'Mediocentro de pantalla': 'MCC',
  'Mediocentro presionante': 'MCP',
  'Mediocentro de cierre': 'MIC',
  'Mediocentro interceptor': 'CIN',
  'Medio de cobertura': 'MCO',
  Extremo: 'EXT',
  'Extremo interior': 'EXI',
  'Extremo organizador': 'EXO',
  'Delantero interior': 'DLI',
  'Delantero de pasillo': 'EPD',
  'Extremo de seguimiento': 'EXM',
  'Extremo posicional': 'EXS',
  'Desmarque abierto': 'DAB',
  'Desmarque interior': 'DIN',
  Mediapunta: 'MP',
  'Rol libre': 'LIB',
  'Delantero sorpresa': 'DLS',
  'Desmarque central': 'DCE',
  'Desmarque a bandas': 'DBA',
  'Mediapunta presionante': 'MCP',
  'Delantero centro': 'DLC',
  Ariete: 'ARI',
  'Delantero de ruptura central': 'DRU',
  'Delantero de ruptura izquierdo': 'DRI',
  'Delantero de ruptura derecho': 'DRD',
  'Falso 9': 'F9',
  'Delantero objetivo': 'DOB',
  'Delantero de seguimiento': 'DCM',
  'Referencia de contra central': 'RCC',
  'Referencia de contra izquierda': 'RCI',
  'Referencia de contra derecha': 'RCD',
};

export function getRoleShortAbbr(roleName: string): string {
  const normalized = normalizeRoleName(roleName);
  return ROLE_ABBR_MAP[normalized] || normalized.slice(0, 3).toUpperCase();
}

export function getPosObj(code: string): PositionDef {
  return POSITIONS_CATALOG.find((p) => p.code === code) || POSITIONS_CATALOG[8];
}

export const ATTR_SCHEMA = {
  tecnico: [
    'Cabeceo',
    'Centros',
    'Control',
    'Entradas',
    'Marcaje',
    'Pases',
    'Penaltis',
    'Regate',
    'Remate',
    'Saques largos',
    'Técnica',
    'Tiros lejanos',
    'Tiros libres',
  ],
  mental: [
    'Agresividad',
    'Anticipación',
    'Colocación',
    'Concentración',
    'Decisiones',
    'Desmarques',
    'Determinación',
    'Juego en equipo',
    'Liderazgo',
    'Sacrificio',
    'Serenidad',
    'Talento',
    'Valentía',
    'Visión',
  ],
  fisico: [
    'Aceleración',
    'Agilidad',
    'Alcance de salto',
    'Equilibrio',
    'Fuerza',
    'Recup. física',
    'Resistencia',
    'Velocidad',
  ],
};

export const KEY_ATTRS_BY_LINE: Record<string, string[]> = {
  POR: ['Alcance de salto', 'Agilidad', 'Anticipación', 'Colocación', 'Concentración', 'Decisiones', 'Serenidad'],
  DEF: ['Cabeceo', 'Entradas', 'Marcaje', 'Anticipación', 'Colocación', 'Concentración', 'Decisiones', 'Fuerza', 'Alcance de salto'],
  MED: ['Control', 'Entradas', 'Pases', 'Técnica', 'Anticipación', 'Colocación', 'Decisiones', 'Juego en equipo', 'Sacrificio', 'Serenidad', 'Visión', 'Equilibrio'],
  DEL: ['Cabeceo', 'Control', 'Regate', 'Remate', 'Anticipación', 'Desmarques', 'Serenidad', 'Aceleración', 'Velocidad'],
};

const MONTH_NAMES_SHORT = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
const WEEKDAYS_SHORT = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

export function formatShortDateEs(iso: string): string {
  if (!iso) return '-';
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return `${WEEKDAYS_SHORT[dt.getDay()]} ${String(d).padStart(2, '0')} ${MONTH_NAMES_SHORT[m - 1]}`;
}

export function getDecemberDateStrip(): { iso: string; dayName: string; dayNum: string }[] {
  const days = [
    '2026-12-07',
    '2026-12-08',
    '2026-12-09',
    '2026-12-10',
    '2026-12-11',
    '2026-12-12',
    '2026-12-13',
    '2026-12-14',
    '2026-12-15',
  ];
  return days.map((iso) => {
    const [y, m, d] = iso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    return {
      iso,
      dayName: WEEKDAYS_SHORT[dt.getDay()],
      dayNum: String(d).padStart(2, '0'),
    };
  });
}

export function isoDayDiff(fromIso: string, toIso: string): number {
  const [y1, m1, d1] = (fromIso || TODAY).split('-').map(Number);
  const [y2, m2, d2] = (toIso || TODAY).split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
}

export function addDaysIso(isoDate: string, deltaDays: number): string {
  const [y, m, d] = (isoDate || TODAY).split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return `${dt.getUTCFullYear()}-${String(dt.getUTCMonth() + 1).padStart(2, '0')}-${String(
    dt.getUTCDate()
  ).padStart(2, '0')}`;
}

export function matchesScheduledFrequency(
  item: { startDate: string; frequency: string },
  isoDate: string
): boolean {
  const diff = isoDayDiff(item.startDate, isoDate);
  if (diff < 0) return false;
  if (item.frequency === 'Diario') return true;
  if (item.frequency === 'Semanal') return diff % 7 === 0;
  if (item.frequency === 'Quincenal') return diff % 14 === 0;
  if (item.frequency === 'Mensual') {
    const [y, m, d] = isoDate.split('-').map(Number);
    const startDay = Number(item.startDate.split('-')[2]);
    const lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
    return d === Math.min(startDay, lastDay);
  }
  return diff === 0;
}

export function getNextScheduledDate(
  item: { startDate: string; frequency: string },
  fromIso: string = TODAY
): string {
  const start = item.startDate || fromIso;
  if (isoDayDiff(fromIso, start) >= 0) return start;
  if (item.frequency === 'Diario') return fromIso;
  if (item.frequency === 'Semanal' || item.frequency === 'Quincenal') {
    const step = item.frequency === 'Semanal' ? 7 : 14;
    const diff = isoDayDiff(start, fromIso);
    const rem = diff % step;
    return rem === 0 ? fromIso : addDaysIso(fromIso, step - rem);
  }
  if (item.frequency === 'Mensual') {
    const startDay = Number(start.split('-')[2]);
    let [y, m, d] = fromIso.split('-').map(Number);
    let lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
    let targetDay = Math.min(startDay, lastDay);
    if (d <= targetDay) {
      return `${y}-${String(m).padStart(2, '0')}-${String(targetDay).padStart(2, '0')}`;
    }
    m += 1;
    if (m > 12) {
      m = 1;
      y += 1;
    }
    lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
    targetDay = Math.min(startDay, lastDay);
    return `${y}-${String(m).padStart(2, '0')}-${String(targetDay).padStart(2, '0')}`;
  }
  return start;
}

export function getScheduleForInstrument(
  tests: ScheduledMedTest[],
  instrument: MedicalInstrumentKey,
  playerId: number
): ScheduledMedTest | undefined {
  return (
    tests.find((t) => t.instrument === instrument && Number(t.target) === Number(playerId)) ||
    tests.find((t) => t.instrument === instrument && t.target === 'ALL')
  );
}

export function getScheduledTestsForDate(
  tests: ScheduledMedTest[],
  isoDate: string,
  playerId: number
): ScheduledMedTest[] {
  const indKeys = new Set(
    tests
      .filter((t) => t.target !== 'ALL' && Number(t.target) === Number(playerId))
      .map((t) => t.instrument)
  );
  return tests.filter((t) => {
    const isForPlayer = t.target !== 'ALL' && Number(t.target) === Number(playerId);
    const isTeam = t.target === 'ALL';
    if (!isForPlayer && !isTeam) return false;
    if (isTeam && indKeys.has(t.instrument)) return false;
    return matchesScheduledFrequency(t, isoDate);
  });
}

export function getScheduledPhysicalTestsForDate(
  tests: ScheduledPhysicalTest[],
  isoDate: string,
  playerId: number
): ScheduledPhysicalTest[] {
  return tests.filter((t) => {
    if (isStaffOnlyPhysicalEntry(t)) return false;
    if (t.target !== 'ALL' && Number(t.target) !== Number(playerId)) return false;
    return matchesScheduledFrequency(t, isoDate);
  });
}

export function hasPlayerAnsweredTestOnDate(
  player: Player,
  instKey: MedicalInstrumentKey,
  isoDate: string
): boolean {
  return Boolean(player.medicalAssessments[instKey]?.some((item) => item.date === isoDate));
}

export function getPlayerTestEntryOnDate(
  player: Player,
  instKey: MedicalInstrumentKey,
  isoDate: string
): HooperEntry | TqrEntry | SrpeEntry | RestqEntry | null {
  const list = player.medicalAssessments[instKey];
  if (!Array.isArray(list)) return null;
  return list.find((item) => item.date === isoDate) || null;
}

export function isGroupSessionCompletedByPlayer(
  session: TrainingSession,
  playerId: number
): boolean {
  return Boolean(session.completedBy?.[String(playerId)]);
}

export function getGroupSessionCompletedAt(
  session: TrainingSession,
  playerId: number
): string {
  return session.completedBy?.[String(playerId)] || '';
}

export function isKinesioSessionCompletedByPlayer(
  session: KinesioSession,
  scope: 'individual' | 'group',
  playerId: number,
  groupTrainings: TrainingSession[] = []
): boolean {
  if (scope === 'individual') {
    return Boolean(session.completed);
  }
  if (session.completedBy?.[String(playerId)]) return true;
  const mirrored = groupTrainings.find((g) => g.id === `gt_${session.id}`);
  return Boolean(mirrored?.completedBy?.[String(playerId)]);
}

export function getKinesioSessionCompletedAt(
  session: KinesioSession,
  scope: 'individual' | 'group',
  playerId: number,
  groupTrainings: TrainingSession[] = []
): string {
  if (scope === 'individual') return session.completedAt || '';
  if (session.completedBy?.[String(playerId)]) return session.completedBy[String(playerId)];
  const mirrored = groupTrainings.find((g) => g.id === `gt_${session.id}`);
  return mirrored?.completedBy?.[String(playerId)] || '';
}

export interface PlayerTrainingDayStatus {
  totalSessions: number;
  completedCount: number;
  pendingCount: number;
  indTotal: number;
  indCompleted: number;
  indPending: number;
  grpTotal: number;
  grpCompleted: number;
  grpPending: number;
  kinTotal: number;
  kinCompleted: number;
  kinPending: number;
  missingReasons: string[];
  pendingSessionTitles: Array<{ kind: 'individual' | 'group' | 'kinesio'; label: string; title: string }>;
  primaryUnlockAction: 'training' | 'kinesio';
  hasSessions: boolean;
  allCompleted: boolean;
  canAnswerPostTraining: boolean;
}

export function getPlayerTrainingStatusForDate(
  player: Player,
  groupTrainings: TrainingSession[],
  isoDate: string,
  groupRecoverySessions: KinesioSession[] = []
): PlayerTrainingDayStatus {
  const indivForDay = (player.individualTrainings || []).filter((s) => s.date === isoDate);
  const allGroupForDay = (groupTrainings || []).filter((s) => s.date === isoDate);
  const kinIndForDay = (player.kinesioSessions || []).filter((k) => k.date === isoDate);
  const kinGrpForDay = (groupRecoverySessions || []).filter((k) => k.date === isoDate);

  const mirroredKineGroupIds = new Set(kinGrpForDay.map((k) => `gt_${k.id}`));
  const groupForDay = allGroupForDay.filter((g) => !mirroredKineGroupIds.has(g.id));

  const indTotal = indivForDay.length;
  const indCompleted = indivForDay.filter((s) => Boolean(s.completed)).length;
  const indPending = Math.max(0, indTotal - indCompleted);

  const grpTotal = groupForDay.length;
  const grpCompleted = groupForDay.filter((s) => isGroupSessionCompletedByPlayer(s, player.id)).length;
  const grpPending = Math.max(0, grpTotal - grpCompleted);

  const kinTotal = kinIndForDay.length + kinGrpForDay.length;
  const kinCompleted =
    kinIndForDay.filter((k) => isKinesioSessionCompletedByPlayer(k, 'individual', player.id)).length +
    kinGrpForDay.filter((k) => isKinesioSessionCompletedByPlayer(k, 'group', player.id, allGroupForDay)).length;
  const kinPending = Math.max(0, kinTotal - kinCompleted);

  const totalSessions = indTotal + grpTotal + kinTotal;
  const completedCount = indCompleted + grpCompleted + kinCompleted;
  const pendingCount = Math.max(0, totalSessions - completedCount);

  const missingReasons: string[] = [];
  if (indPending > 0) {
    missingReasons.push(
      indTotal === 1
        ? 'Entrenamiento individual'
        : `Entrenamiento individual (${indCompleted}/${indTotal})`
    );
  }
  if (grpPending > 0) {
    missingReasons.push(
      grpTotal === 1
        ? 'Entrenamiento grupal'
        : `Entrenamiento grupal (${grpCompleted}/${grpTotal})`
    );
  }
  if (kinPending > 0) {
    missingReasons.push(
      kinTotal === 1
        ? 'Sesión de kinesiología'
        : `Sesiones de kinesiología (${kinCompleted}/${kinTotal})`
    );
  }

  const pendingSessionTitles: PlayerTrainingDayStatus['pendingSessionTitles'] = [];
  indivForDay
    .filter((s) => !s.completed)
    .forEach((s) => pendingSessionTitles.push({ kind: 'individual', label: 'Entreno individual', title: s.title }));
  groupForDay
    .filter((g) => !isGroupSessionCompletedByPlayer(g, player.id))
    .forEach((g) => pendingSessionTitles.push({ kind: 'group', label: 'Entreno grupal', title: g.title }));
  kinIndForDay
    .filter((k) => !isKinesioSessionCompletedByPlayer(k, 'individual', player.id))
    .forEach((k) => pendingSessionTitles.push({ kind: 'kinesio', label: 'Kinesiología', title: k.title }));
  kinGrpForDay
    .filter((k) => !isKinesioSessionCompletedByPlayer(k, 'group', player.id, allGroupForDay))
    .forEach((k) => pendingSessionTitles.push({ kind: 'kinesio', label: 'Kinesiología grupal', title: k.title }));

  const primaryUnlockAction: 'training' | 'kinesio' =
    indPending === 0 && grpPending === 0 && kinPending > 0 ? 'kinesio' : 'training';

  const hasSessions = totalSessions > 0;
  const allCompleted = hasSessions && pendingCount === 0;
  return {
    totalSessions,
    completedCount,
    pendingCount,
    indTotal,
    indCompleted,
    indPending,
    grpTotal,
    grpCompleted,
    grpPending,
    kinTotal,
    kinCompleted,
    kinPending,
    missingReasons,
    pendingSessionTitles,
    primaryUnlockAction,
    hasSessions,
    allCompleted,
    canAnswerPostTraining: allCompleted,
  };
}

export interface PlayerTestAvailability {
  status: 'answered' | 'available' | 'locked_until_training';
  locked: boolean;
  canOpenReadOnly: boolean;
  reason: string;
  missingReasons: string[];
  unlockTarget: 'training' | 'kinesio';
  dayProgress?: PlayerTrainingDayStatus;
}

export function getPlayerTestAvailability(
  player: Player,
  groupTrainings: TrainingSession[],
  instKey: MedicalInstrumentKey,
  isoDate: string,
  groupRecoverySessions: KinesioSession[] = []
): PlayerTestAvailability {
  if (hasPlayerAnsweredTestOnDate(player, instKey, isoDate)) {
    return {
      status: 'answered',
      locked: true,
      canOpenReadOnly: true,
      reason: 'Completado · Solo lectura (no modificable)',
      missingReasons: [],
      unlockTarget: 'training',
    };
  }
  if (instKey === 'srpe') {
    const trStatus = getPlayerTrainingStatusForDate(
      player,
      groupTrainings,
      isoDate,
      groupRecoverySessions
    );
    if (!trStatus.canAnswerPostTraining) {
      return {
        status: 'locked_until_training',
        locked: true,
        canOpenReadOnly: false,
        reason: trStatus.hasSessions
          ? `Bloqueado · Falta completar: ${trStatus.missingReasons.join(' · ')}`
          : 'Bloqueado · Sin entrenamiento ni sesión de kinesiología programados para esta fecha',
        missingReasons: trStatus.missingReasons,
        unlockTarget: trStatus.primaryUnlockAction,
        dayProgress: trStatus,
      };
    }
    return {
      status: 'available',
      locked: false,
      canOpenReadOnly: false,
      reason: 'Sesiones del día completadas · Habilitado',
      missingReasons: [],
      unlockTarget: 'training',
      dayProgress: trStatus,
    };
  }
  return {
    status: 'available',
    locked: false,
    canOpenReadOnly: false,
    reason: instKey === 'hooper' ? 'Habilitado en la mañana (sueño y bienestar)' : 'Habilitado en la mañana',
    missingReasons: [],
    unlockTarget: 'training',
  };
}

export type DailyTestBucket = 'completed' | 'missing' | 'blocked' | 'optional';

export interface DailyTestItemStatus {
  instrument: MedicalInstrumentKey;
  shortName: string;
  name: string;
  scheduledToday: boolean;
  bucket: DailyTestBucket;
  availability: PlayerTestAvailability;
}

export function getPlayerDailyTestsOverview(
  player: Player,
  groupTrainings: TrainingSession[],
  groupRecoverySessions: KinesioSession[],
  scheduledMedTests: ScheduledMedTest[],
  isoDate: string
): {
  items: DailyTestItemStatus[];
  scheduledCount: number;
  completedScheduled: DailyTestItemStatus[];
  missingScheduled: DailyTestItemStatus[];
  blockedScheduled: DailyTestItemStatus[];
  completedAll: DailyTestItemStatus[];
  missingAll: DailyTestItemStatus[];
  blockedAll: DailyTestItemStatus[];
  dayActivity: PlayerTrainingDayStatus;
} {
  const scheduled = getScheduledTestsForDate(scheduledMedTests, isoDate, player.id);
  const scheduledKeys = new Set(scheduled.map((s) => s.instrument));
  const dayActivity = getPlayerTrainingStatusForDate(
    player,
    groupTrainings,
    isoDate,
    groupRecoverySessions
  );

  const items: DailyTestItemStatus[] = MEDICAL_INSTRUMENTS.map((inst) => {
    const availability = getPlayerTestAvailability(
      player,
      groupTrainings,
      inst.key,
      isoDate,
      groupRecoverySessions
    );
    const scheduledToday = scheduledKeys.has(inst.key);
    let bucket: DailyTestBucket;
    if (availability.status === 'answered') {
      bucket = 'completed';
    } else if (availability.status === 'locked_until_training') {
      bucket = 'blocked';
    } else if (scheduledToday) {
      bucket = 'missing';
    } else {
      bucket = 'optional';
    }
    return {
      instrument: inst.key,
      shortName: inst.shortName,
      name: inst.name,
      scheduledToday,
      bucket,
      availability,
    };
  });

  const completedScheduled = items.filter((i) => i.scheduledToday && i.bucket === 'completed');
  const missingScheduled = items.filter((i) => i.scheduledToday && i.bucket === 'missing');
  const blockedScheduled = items.filter((i) => i.scheduledToday && i.bucket === 'blocked');

  return {
    items,
    scheduledCount: scheduled.length,
    completedScheduled,
    missingScheduled,
    blockedScheduled,
    completedAll: items.filter((i) => i.bucket === 'completed'),
    missingAll: items.filter((i) => i.bucket === 'missing'),
    blockedAll: items.filter((i) => i.bucket === 'blocked'),
    dayActivity,
  };
}

export function isPlayerAvailable(p: Player): boolean {
  return !p.availability || p.availability.status === 'Disponible';
}

export function aggregateMatchStats(
  logs: MatchLogEntry[],
  groupBy: 'competition' | 'posCode' = 'competition'
) {
  const map = new Map<
    string,
    { key: string; pj: number; min: number; goals: number; assists: number; yellow: number; red: number; ratingSum: number }
  >();
  const total = {
    pj: 0,
    min: 0,
    goals: 0,
    assists: 0,
    yellow: 0,
    red: 0,
    ratingSum: 0,
    rec: 0,
    shotsOn: 0,
    shotsOff: 0,
    foulFavor: 0,
    foulContra: 0,
  };

  logs.forEach((l) => {
    const key = groupBy === 'posCode' ? l.posCode : l.competition;
    if (!map.has(key)) {
      map.set(key, { key, pj: 0, min: 0, goals: 0, assists: 0, yellow: 0, red: 0, ratingSum: 0 });
    }
    const row = map.get(key)!;
    row.pj += 1;
    row.min += l.minutes;
    row.goals += l.goals;
    row.assists += l.assists;
    row.yellow += l.yellow;
    row.red += l.red;
    row.ratingSum += l.coachRating;

    total.pj += 1;
    total.min += l.minutes;
    total.goals += l.goals;
    total.assists += l.assists;
    total.yellow += l.yellow;
    total.red += l.red;
    total.ratingSum += l.coachRating;

    if (l.videoStats) {
      total.rec += l.videoStats.rec;
      total.shotsOn += l.videoStats.shotsOn;
      total.shotsOff += l.videoStats.shotsOff;
      total.foulFavor += l.videoStats.foulFavor;
      total.foulContra += l.videoStats.foulContra;
    }
  });

  return {
    rows: Array.from(map.values()).map((r) => ({
      ...r,
      avgRating: r.pj ? (r.ratingSum / r.pj).toFixed(2) : '-',
    })),
    total: {
      ...total,
      avgRating: total.pj ? (total.ratingSum / total.pj).toFixed(2) : '-',
    },
  };
}

export function createBlankPlayerTemplate(
  id: number,
  name: string,
  number: number,
  posCode = 'MC_C'
): Player {
  const stats = {
    tecnico: {} as Record<string, number>,
    mental: {} as Record<string, number>,
    fisico: {} as Record<string, number>,
  };
  (Object.keys(ATTR_SCHEMA) as Array<keyof typeof ATTR_SCHEMA>).forEach((cat) => {
    ATTR_SCHEMA[cat].forEach((k) => {
      stats[cat][k] = 0;
    });
  });

  return {
    id,
    name,
    number,
    accessCode: '1902',
    posCode,
    positions: { [posCode]: 'Natural' },
    roleCP: '',
    roleSP: '',
    age: 20,
    nat: 'Chileno',
    height: 180,
    weight: 75,
    foot: 'Derecha',
    phone: '',
    personality: 'Equilibrado',
    availability: { status: 'Disponible', reason: '', until: '', note: '' },
    clinicalStatus: 'Óptimo',
    injuryData: { diagnosis: '', severity: 'Leve', startDate: TODAY, daysOut: 0, returnDate: '', notes: '' },
    trainingProfile: {
      workload: 'Media',
      objective: 'Mantenimiento físico y táctico',
      notes: '',
    },
    individualTrainings: [],
    kinesioSessions: [],
    medicalAssessments: { hooper: [], tqr: [], srpe: [], restq36: [] },
    emergency: { name: 'Por registrar', relation: '-', phone: '-', notes: '' },
    medical: { status: 'Apto', blood: 'O+', allergies: 'Ninguna', lastCheck: TODAY, notes: '' },
    stats,
    matchLogs: [],
    physicalTests: [],
  };
}

export function createInitialClubState(): ClubState {
  const cpTemplate = [
    { row: 5, col: 2, pos: 'POR_C' },
    { row: 4, col: 1, pos: 'DF_C' },
    { row: 4, col: 3, pos: 'DF_C' },
    { row: 3, col: 0, pos: 'CR_I' },
    { row: 3, col: 4, pos: 'CR_D' },
    { row: 3, col: 2, pos: 'MCD_C' },
    { row: 2, col: 1, pos: 'MC_C' },
    { row: 2, col: 3, pos: 'MC_C' },
    { row: 1, col: 0, pos: 'MP_I' },
    { row: 1, col: 4, pos: 'MP_D' },
    { row: 0, col: 2, pos: 'DL_C' },
  ];
  const spTemplate = [
    { row: 5, col: 2, pos: 'POR_C' },
    { row: 4, col: 1, pos: 'DF_C' },
    { row: 4, col: 3, pos: 'DF_C' },
    { row: 4, col: 0, pos: 'DF_I' },
    { row: 4, col: 4, pos: 'DF_D' },
    { row: 3, col: 2, pos: 'MCD_C' },
    { row: 2, col: 1, pos: 'MC_C' },
    { row: 2, col: 3, pos: 'MC_C' },
    { row: 1, col: 0, pos: 'MP_I' },
    { row: 1, col: 4, pos: 'MP_D' },
    { row: 0, col: 2, pos: 'DL_C' },
  ];

  const cpSlots: TacticSlot[] = cpTemplate.map((s, idx) => ({
    slotIdx: idx,
    playerId: null,
    row: s.row,
    col: s.col,
    pos: s.pos,
    role: '',
  }));

  const spSlots: TacticSlot[] = spTemplate.map((s, idx) => ({
    slotIdx: idx,
    playerId: null,
    row: s.row,
    col: s.col,
    pos: s.pos,
    role: '',
  }));

  return {
    squad: [],
    staffContacts: [{ id: 'acc_dt', fullName: 'Franco R López', role: 'DT' }],
    staffAccounts: [
      { id: 'acc_dt', fullName: 'Franco R López', role: 'DT', password: '1902', active: true },
    ],
    messages: [],
    tactics: {
      style: 'Contrapresión',
      mentality: 'Positiva',
      cpSlots,
      spSlots,
      subs: [],
    },
    scheduledMatches: [],
    playedMatches: [],
    groupTrainings: [],
    groupRecoverySessions: [],
    scheduledMedTests: [
      { id: 'smt_hooper', instrument: 'hooper', frequency: 'Diario', target: 'ALL', startDate: '2026-12-01', time: '~30 min pre-entreno' },
      { id: 'smt_tqr', instrument: 'tqr', frequency: 'Diario', target: 'ALL', startDate: '2026-12-01', time: 'Antes 1ra sesión' },
      { id: 'smt_srpe', instrument: 'srpe', frequency: 'Diario', target: 'ALL', startDate: '2026-12-01', time: '~20 min post-sesión' },
      { id: 'smt_restq36', instrument: 'restq36', frequency: 'Quincenal', target: 'ALL', startDate: '2026-12-09', time: 'Control quincenal' },
    ],
    scheduledPhysicalTests: [],
    teamNutritionPlan: { ...DEFAULT_TEAM_NUTRITION_PLAN },
  };
}

export function normalizeText(str: string): string {
  return str
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

export function normalizeLoginName(str: string): string {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\./g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function authenticateStaffAccount(
  staffAccounts: StaffAccount[] | undefined,
  fullName: string,
  password: string
): { ok: true; account: StaffAccount } | { ok: false; error: string } {
  const normInput = normalizeLoginName(fullName);
  const rawPass = String(password || '');
  if (!normInput || !rawPass) {
    return { ok: false, error: 'Ingresa tu nombre y apellido y tu contraseña del portal DT.' };
  }

  const list: StaffAccount[] =
    staffAccounts && staffAccounts.length > 0
      ? staffAccounts
      : [{ id: 'acc_dt', fullName: 'Franco R López', role: 'DT', password: '1902', active: true }];

  const acc = list.find((a) => normalizeLoginName(a.fullName) === normInput);
  if (!acc) {
    return {
      ok: false,
      error: 'Cuenta de Cuerpo Técnico no encontrada. Usa las mismas credenciales del portal DT.',
    };
  }
  if (acc.active === false) {
    return { ok: false, error: 'Cuenta deshabilitada por el Director Técnico.' };
  }
  if (acc.password !== rawPass) {
    return { ok: false, error: 'Contraseña incorrecta. Verifica tu clave del portal DT.' };
  }
  return { ok: true, account: acc };
}

export function authenticatePlayer(
  squad: Player[],
  fullName: string,
  code: string
): { ok: true; player: Player } | { ok: false; error: string } {
  const normName = normalizeText(fullName);
  const normCode = code.trim().toUpperCase();

  if (!normName || !normCode) {
    return { ok: false, error: 'Ingresa tu nombre completo y tu código personal.' };
  }

  const matched = squad.find((p) => normalizeText(p.name) === normName);
  if (!matched) {
    return {
      ok: false,
      error: 'Jugador no encontrado en la plantilla. Verifica tu nombre y apellido.',
    };
  }

  const validCode = normCode === matched.accessCode.toUpperCase();

  if (!validCode) {
    return {
      ok: false,
      error: 'Código de acceso incorrecto. Verifica la clave asignada por el Director Técnico (por defecto: 1902).',
    };
  }

  return { ok: true, player: matched };
}

export const DT_STORAGE_KEY = 'fm24_coach_suite_v7_clean';

interface RawDtAccount {
  id?: string;
  fullName?: string;
  role?: string;
  playerId?: number | null;
  password?: string;
  active?: boolean;
}

export function mapRawDtStateToClubState(raw: Record<string, unknown>, fallback: ClubState): ClubState {
  if (!raw || typeof raw !== 'object') return fallback;
  const rawSquad = Array.isArray(raw.squad) ? (raw.squad as Partial<Player>[]) : [];

  const accounts = Array.isArray(raw.accounts) ? (raw.accounts as RawDtAccount[]) : [];
  const passwordByPlayerId = new Map<number, string>();
  const passwordByName = new Map<string, string>();
  accounts.forEach((acc) => {
    if (acc.role === 'Jugador' && acc.password) {
      if (acc.playerId) passwordByPlayerId.set(Number(acc.playerId), String(acc.password));
      if (acc.fullName) passwordByName.set(normalizeText(acc.fullName), String(acc.password));
    }
  });

  const squad: Player[] = rawSquad.map((p, idx) => {
    const id = Number(p.id ?? 101 + idx);
    const name = String(p.name || `Jugador ${idx + 1}`);
    const resolvedPosCode = p.posCode || 'MC_C';
    const baseMatch =
      fallback.squad.find((x) => x.id === id) ||
      createBlankPlayerTemplate(id, name, Number(p.number ?? idx + 1), resolvedPosCode);
    const accessCode =
      passwordByPlayerId.get(id) ||
      passwordByName.get(normalizeText(name)) ||
      p.accessCode ||
      '1902';

    return {
      ...baseMatch,
      ...p,
      id,
      clubId: typeof p.clubId === 'string' && p.clubId ? p.clubId : (typeof raw.clubId === 'string' ? raw.clubId : fallback.clubId || DEFAULT_CLUB_ID),
      playerMode:
        p.playerMode === 'solo' || raw.workspaceMode === 'solo' || raw.clubId === SOLO_WORKSPACE_ID
          ? 'solo'
          : 'team',
      name,
      number: Number(p.number ?? baseMatch.number),
      photo: typeof p.photo === 'string' && p.photo.trim() ? p.photo.trim() : baseMatch.photo,
      accessCode,
      posCode: resolvedPosCode,
      positions: p.positions || baseMatch.positions,
      roleCP: normalizeRoleName(p.roleCP || baseMatch.roleCP, resolvedPosCode),
      roleSP: normalizeRoleName(p.roleSP || baseMatch.roleSP, resolvedPosCode),
      availability: p.availability || baseMatch.availability,
      clinicalStatus: (p.clinicalStatus as ClinicalStatus) || 'Óptimo',
      injuryData: p.injuryData || baseMatch.injuryData,
      trainingProfile: p.trainingProfile || baseMatch.trainingProfile,
      individualTrainings: Array.isArray(p.individualTrainings) ? p.individualTrainings : [],
      kinesioSessions: Array.isArray(p.kinesioSessions) ? p.kinesioSessions : [],
      medicalAssessments: {
        hooper: Array.isArray(p.medicalAssessments?.hooper) ? p.medicalAssessments.hooper : [],
        tqr: Array.isArray(p.medicalAssessments?.tqr) ? p.medicalAssessments.tqr : [],
        srpe: Array.isArray(p.medicalAssessments?.srpe) ? p.medicalAssessments.srpe : [],
        restq36: Array.isArray(p.medicalAssessments?.restq36) ? p.medicalAssessments.restq36 : [],
      },
      emergency: p.emergency || baseMatch.emergency,
      medical: p.medical || baseMatch.medical,
      stats: p.stats || baseMatch.stats,
      matchLogs: Array.isArray(p.matchLogs) ? p.matchLogs : [],
      physicalTests: Array.isArray(p.physicalTests) ? p.physicalTests : [],
      nutrition: p.nutrition
        ? {
            dayType: p.nutrition.dayType || 'Auto',
            hydrationGoalL: Number(p.nutrition.hydrationGoalL) || 2.5,
            electrolytes: p.nutrition.electrolytes || '500 ml isotónica en sesiones > 60 min',
            playerTip: p.nutrition.playerTip || '',
            hydrationLogs: Array.isArray(p.nutrition.hydrationLogs) ? p.nutrition.hydrationLogs : [],
            supplements: Array.isArray(p.nutrition.supplements) ? p.nutrition.supplements : [],
            bodyCompLogs: Array.isArray(p.nutrition.bodyCompLogs) ? p.nutrition.bodyCompLogs : [],
          }
        : undefined,
      psychology: p.psychology
        ? {
            focusRoutine: p.psychology.focusRoutine || 'Respiración 4-7-8 (2 min antes de salir)',
            playerFocusTip:
              p.psychology.playerFocusTip ||
              'Respira profundo 3 veces antes de entrar a cancha y concéntrate en tu primera acción simple.',
            mentalLogs: Array.isArray(p.psychology.mentalLogs) ? p.psychology.mentalLogs : [],
            rehabAdherence: p.psychology.rehabAdherence || {
              adherencePct: 100,
              mood: 'Motivado',
              weeklyGoal: '',
              lastUpdate: TODAY,
              notes: '',
            },
          }
        : undefined,
    };
  });

  const rawTactics = raw.tactics as Partial<ClubState['tactics']> | undefined;
  const normalizeSlots = (slots: TacticSlot[]): TacticSlot[] =>
    slots.map((s) => ({ ...s, role: normalizeRoleName(s.role, s.pos) }));

  const staffContacts: StaffContact[] = accounts
    .filter(
      (acc) =>
        acc.active !== false &&
        acc.fullName &&
        acc.role &&
        acc.role !== 'Jugador' &&
        acc.role !== 'Presidente' &&
        acc.role !== 'Directivo'
    )
    .map((acc, idx) => ({
      id: String(acc.id || `staff_${idx}`),
      fullName: String(acc.fullName),
      role: String(acc.role),
    }));

  const staffAccounts: StaffAccount[] = accounts
    .filter((acc) => acc.fullName && acc.role && acc.role !== 'Jugador')
    .map((acc, idx) => ({
      id: String(acc.id || `staff_acc_${idx}`),
      fullName: String(acc.fullName),
      role: String(acc.role),
      password: String(acc.password || '1902'),
      active: acc.active !== false,
    }));

  const resolvedClubId =
    typeof raw.clubId === 'string' && raw.clubId.trim()
      ? raw.clubId.trim()
      : fallback.clubId || DEFAULT_CLUB_ID;
  const resolvedMode: WorkspaceMode =
    raw.workspaceMode === 'solo' || resolvedClubId === SOLO_WORKSPACE_ID ? 'solo' : 'team';
  const resolvedClubName =
    typeof raw.clubName === 'string' && raw.clubName.trim()
      ? raw.clubName.trim()
      : fallback.clubName || (resolvedMode === 'solo' ? 'Jugadores Individuales' : 'Plantel Principal');
  const resolvedClubCrest =
    typeof raw.clubCrest === 'string' ? raw.clubCrest : fallback.clubCrest || '';

  return {
    clubId: resolvedClubId,
    workspaceMode: resolvedMode,
    clubName: resolvedClubName,
    clubCrest: resolvedClubCrest,
    squad,
    staffContacts: staffContacts.length > 0 ? staffContacts : fallback.staffContacts,
    staffAccounts: staffAccounts.length > 0 ? staffAccounts : fallback.staffAccounts,
    messages: Array.isArray(raw.messages) ? (raw.messages as ClubMessage[]) : fallback.messages,
    tactics: {
      style: rawTactics?.style || fallback.tactics.style,
      mentality: rawTactics?.mentality || fallback.tactics.mentality,
      cpSlots: normalizeSlots(Array.isArray(rawTactics?.cpSlots) ? rawTactics.cpSlots : fallback.tactics.cpSlots),
      spSlots: normalizeSlots(Array.isArray(rawTactics?.spSlots) ? rawTactics.spSlots : fallback.tactics.spSlots),
      subs: Array.isArray(rawTactics?.subs) ? rawTactics.subs : fallback.tactics.subs,
    },
    scheduledMatches: Array.isArray(raw.scheduledMatches)
      ? (raw.scheduledMatches as ScheduledMatch[])
      : fallback.scheduledMatches,
    playedMatches: Array.isArray(raw.playedMatches)
      ? (raw.playedMatches as Record<string, unknown>[]).map((pm) => ({
          id: String(pm.id || ''),
          scheduledId: pm.scheduledId ? String(pm.scheduledId) : undefined,
          date: String(pm.date || ''),
          rival: String(pm.rival || ''),
        }))
      : [],
    groupTrainings: Array.isArray(raw.groupTrainings)
      ? (raw.groupTrainings as TrainingSession[])
      : fallback.groupTrainings,
    groupRecoverySessions: Array.isArray(raw.groupRecoverySessions)
      ? (raw.groupRecoverySessions as KinesioSession[])
      : fallback.groupRecoverySessions,
    scheduledMedTests: Array.isArray(raw.scheduledMedTests)
      ? (raw.scheduledMedTests as ScheduledMedTest[])
      : fallback.scheduledMedTests,
    scheduledPhysicalTests: Array.isArray(raw.scheduledPhysicalTests)
      ? (raw.scheduledPhysicalTests as ScheduledPhysicalTest[])
      : fallback.scheduledPhysicalTests,
    teamNutritionPlan:
      raw.teamNutritionPlan && typeof raw.teamNutritionPlan === 'object'
        ? {
            ...DEFAULT_TEAM_NUTRITION_PLAN,
            ...(raw.teamNutritionPlan as Partial<TeamNutritionPlan>),
          }
        : fallback.teamNutritionPlan || { ...DEFAULT_TEAM_NUTRITION_PLAN },
  };
}

interface RawMultiWorkspaceStore {
  activeWorkspaceId?: string;
  superAdmin?: {
    id?: string;
    fullName?: string;
    role?: string;
    password?: string;
    active?: boolean;
  };
  workspaces?: Record<
    string,
    {
      id?: string;
      mode?: WorkspaceMode;
      clubName?: string;
      clubCrest?: string;
      dtName?: string;
      data?: Record<string, unknown>;
    }
  >;
}

export interface LoadedWorkspaceEntry {
  id: string;
  mode: WorkspaceMode;
  clubName: string;
  clubCrest: string;
  dtName: string;
  state: ClubState;
}

export function loadAllLocalWorkspaces(fallbackState?: ClubState): {
  activeWorkspaceId: string;
  superAdmin: StaffAccount | null;
  workspaces: LoadedWorkspaceEntry[];
} {
  const initial = fallbackState || createInitialClubState();
  try {
    const rawMulti = localStorage.getItem(MULTI_STORAGE_KEY);
    if (rawMulti) {
      const parsed = JSON.parse(rawMulti) as RawMultiWorkspaceStore;
      if (parsed && parsed.workspaces && typeof parsed.workspaces === 'object') {
        const entries: LoadedWorkspaceEntry[] = Object.entries(parsed.workspaces)
          .filter(([, ws]) => ws && typeof ws === 'object')
          .map(([key, ws]) => {
            const id = ws.id || key;
            const mode: WorkspaceMode =
              id === SOLO_WORKSPACE_ID || ws.mode === 'solo' ? 'solo' : 'team';
            const clubName =
              ws.clubName || (mode === 'solo' ? 'Jugadores Individuales' : 'Plantel Principal');
            const clubCrest = typeof ws.clubCrest === 'string' ? ws.clubCrest : '';
            const rawData: Record<string, unknown> = {
              ...(ws.data || {}),
              clubId: id,
              workspaceMode: mode,
              clubName,
              clubCrest,
            };
            const mapped = mapRawDtStateToClubState(rawData, {
              ...initial,
              clubId: id,
              workspaceMode: mode,
              clubName,
              clubCrest,
            });
            return {
              id,
              mode,
              clubName,
              clubCrest,
              dtName: ws.dtName || 'Franco R López',
              state: mapped,
            };
          });

        if (entries.length > 0) {
          const sa = parsed.superAdmin?.fullName
            ? {
                id: parsed.superAdmin.id || 'acc_superadmin',
                fullName: parsed.superAdmin.fullName,
                role: 'SuperAdmin',
                password: parsed.superAdmin.password || '1902',
                active: parsed.superAdmin.active !== false,
              }
            : null;
          return {
            activeWorkspaceId: parsed.activeWorkspaceId || entries[0].id,
            superAdmin: sa,
            workspaces: entries,
          };
        }
      }
    }
  } catch {
    // fallback to single club state
  }

  return {
    activeWorkspaceId: initial.clubId || DEFAULT_CLUB_ID,
    superAdmin: null,
    workspaces: [
      {
        id: initial.clubId || DEFAULT_CLUB_ID,
        mode: initial.workspaceMode || 'team',
        clubName: initial.clubName || 'Plantel Principal',
        clubCrest: initial.clubCrest || '',
        dtName: initial.staffAccounts?.[0]?.fullName || 'Franco R López',
        state: initial,
      },
    ],
  };
}

export function authenticateAcrossAllWorkspaces(
  currentState: ClubState,
  fullName: string,
  code: string,
  allowCoach: boolean
):
  | { ok: true; kind: 'player'; player: Player; workspaceId: string; workspaceState: ClubState }
  | { ok: true; kind: 'coach'; account: StaffAccount; workspaceId: string; workspaceState: ClubState }
  | { ok: false; error: string } {
  const normInput = normalizeLoginName(fullName);
  const rawPass = String(code || '');
  if (!normInput || !rawPass.trim()) {
    return { ok: false, error: 'Ingresa tu nombre, apellido y código o contraseña.' };
  }

  const loaded = loadAllLocalWorkspaces(currentState);
  // Ensure active workspace uses the freshest in-memory currentState (with Firestore merges)
  const mergedWorkspaces = loaded.workspaces.map((ws) =>
    ws.id === (currentState.clubId || DEFAULT_CLUB_ID)
      ? {
          ...ws,
          clubName: currentState.clubName || ws.clubName,
          clubCrest: currentState.clubCrest ?? ws.clubCrest,
          mode: currentState.workspaceMode || ws.mode,
          state: currentState,
        }
      : ws
  );

  // 1. Check SuperAdmin if coach login is allowed
  if (allowCoach && loaded.superAdmin) {
    if (
      normalizeLoginName(loaded.superAdmin.fullName) === normInput &&
      loaded.superAdmin.password === rawPass
    ) {
      const targetWs =
        mergedWorkspaces.find((w) => w.id === loaded.activeWorkspaceId) || mergedWorkspaces[0];
      return {
        ok: true,
        kind: 'coach',
        account: { ...loaded.superAdmin, clubId: targetWs.id },
        workspaceId: targetWs.id,
        workspaceState: targetWs.state,
      };
    }
  }

  // 2. Search staff/DT accounts across all workspaces if allowed
  if (allowCoach) {
    for (const ws of mergedWorkspaces) {
      const staffTry = authenticateStaffAccount(ws.state.staffAccounts, fullName, rawPass);
      if (staffTry.ok) {
        return {
          ok: true,
          kind: 'coach',
          account: { ...staffTry.account, clubId: ws.id },
          workspaceId: ws.id,
          workspaceState: ws.state,
        };
      }
    }
  }

  // 3. Search players across ALL workspaces (teams + solo-players folder)
  let wrongPass = false;
  for (const ws of mergedWorkspaces) {
    const matched = ws.state.squad.find((p) => normalizeText(p.name) === normalizeText(fullName));
    if (matched) {
      if (rawPass.trim().toUpperCase() === matched.accessCode.toUpperCase()) {
        return {
          ok: true,
          kind: 'player',
          player: { ...matched, clubId: ws.id, playerMode: ws.mode },
          workspaceId: ws.id,
          workspaceState: ws.state,
        };
      }
      wrongPass = true;
    }
  }

  if (wrongPass) {
    return {
      ok: false,
      error: 'Código de acceso incorrecto. Verifica la clave asignada (por defecto: 1902).',
    };
  }
  return {
    ok: false,
    error: 'Usuario no encontrado en ningún plantel ni cuenta individual.',
  };
}

export function loadClubState(): ClubState {
  const initial = createInitialClubState();
  try {
    LEGACY_STORAGE_KEYS.forEach((k) => {
      try {
        localStorage.removeItem(k);
      } catch {
        // ignore
      }
    });
    // Prefer live state directly from the user's original DT web page if present!
    const dtRaw = localStorage.getItem(DT_STORAGE_KEY);
    if (dtRaw) {
      const parsedDt = JSON.parse(dtRaw) as Record<string, unknown>;
      return mapRawDtStateToClubState(parsedDt, initial);
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ClubState;
      if (parsed && Array.isArray(parsed.squad)) {
        parsed.squad = parsed.squad.map((p) => ({
          ...p,
          accessCode: p.accessCode && !/^[A-Z]{3}-\d{2}$/.test(p.accessCode) ? p.accessCode : '1902',
          roleCP: normalizeRoleName(p.roleCP, p.posCode),
          roleSP: normalizeRoleName(p.roleSP, p.posCode),
        }));
        if (parsed.tactics?.cpSlots) {
          parsed.tactics.cpSlots = parsed.tactics.cpSlots.map((s) => ({
            ...s,
            role: normalizeRoleName(s.role, s.pos),
          }));
        }
        if (parsed.tactics?.spSlots) {
          parsed.tactics.spSlots = parsed.tactics.spSlots.map((s) => ({
            ...s,
            role: normalizeRoleName(s.role, s.pos),
          }));
        }
        if (!Array.isArray(parsed.staffContacts) || parsed.staffContacts.length === 0) {
          parsed.staffContacts = initial.staffContacts;
        }
        if (!Array.isArray(parsed.staffAccounts) || parsed.staffAccounts.length === 0) {
          parsed.staffAccounts = initial.staffAccounts;
        }
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return initial;
}

export function isCustomPlayerPhoto(photo?: string | null): boolean {
  if (!photo || typeof photo !== 'string') return false;
  const trimmed = photo.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('data:image/svg+xml')) return false;
  return /^https?:\/\//i.test(trimmed) || /^data:image\/(jpeg|jpg|png|webp|gif);base64,/i.test(trimmed);
}

export function isAutomatedTestReceiptMessage(m: { subject?: string } | null | undefined): boolean {
  if (!m) return false;
  const subj = String(m.subject || '').trim().toLowerCase();
  return (
    subj.startsWith('test médico') ||
    subj.startsWith('respuesta test') ||
    subj.startsWith('confirmación test') ||
    subj.startsWith('cuestionario respondido')
  );
}

export function getUpcomingUnplayedMatches(
  scheduledMatches: ScheduledMatch[] = [],
  playedMatches: PlayedMatchRef[] = []
): ScheduledMatch[] {
  const playedIds = new Set(
    (playedMatches || []).flatMap((pm) => [String(pm.id || ''), String(pm.scheduledId || '')]).filter(Boolean)
  );
  const playedDateRival = new Set(
    (playedMatches || []).map((pm) => `${pm.date}__${String(pm.rival || '').trim().toLowerCase()}`)
  );
  return (scheduledMatches || [])
    .filter((m) => {
      if (!m || !m.date) return false;
      if (m.date < TODAY) return false;
      if (playedIds.has(String(m.id))) return false;
      const key = `${m.date}__${String(m.rival || '').trim().toLowerCase()}`;
      if (playedDateRival.has(key)) return false;
      return true;
    })
    .slice()
    .sort((a, b) => (a.date || '').localeCompare(b.date || '') || (a.time || '').localeCompare(b.time || ''));
}

export function saveClubState(state: ClubState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}
