export const STORAGE_KEY = 'futbol_in_mobile_player_v1';
export const TODAY = '2026-12-09';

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
  activities: TrainingActivity[];
  notes: string;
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

export interface PhysicalTestEntry {
  date: string;
  evaluator: string;
  sprint30: number;
  yoyo: number;
  cmj: number;
  agility: number;
  fat: number;
  extras: { name: string; value: string; unit: string }[];
  notes: string;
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
  id: number;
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

export interface ClubState {
  squad: Player[];
  messages: ClubMessage[];
  tactics: {
    style: string;
    mentality: string;
    cpSlots: TacticSlot[];
    spSlots: TacticSlot[];
    subs: number[];
  };
  scheduledMatches: ScheduledMatch[];
  groupTrainings: TrainingSession[];
  groupRecoverySessions: KinesioSession[];
  scheduledMedTests: ScheduledMedTest[];
  scheduledPhysicalTests: ScheduledPhysicalTest[];
}

export const POSITIONS_CATALOG: PositionDef[] = [
  { code: 'POR_C', short: 'POR (C)', label: 'Portero (Centro)', line: 'POR', side: 'C', cat: 'GK', coord: { x: 10, y: 50 } },
  { code: 'DF_D', short: 'DF (D)', label: 'Defensa (Derecha)', line: 'DEF', side: 'D', cat: 'DF_LAT', coord: { x: 24, y: 80 } },
  { code: 'DF_I', short: 'DF (I)', label: 'Defensa (Izquierda)', line: 'DEF', side: 'I', cat: 'DF_LAT', coord: { x: 24, y: 20 } },
  { code: 'DF_C', short: 'DF (C)', label: 'Defensa (Centro)', line: 'DEF', side: 'C', cat: 'CB', coord: { x: 24, y: 50 } },
  { code: 'CR_D', short: 'CR (D)', label: 'Carrilero (Derecha)', line: 'DEF', side: 'D', cat: 'WB', coord: { x: 37, y: 83 } },
  { code: 'CR_I', short: 'CR (I)', label: 'Carrilero (Izquierda)', line: 'DEF', side: 'I', cat: 'WB', coord: { x: 37, y: 17 } },
  { code: 'MCD_D', short: 'MCD (D)', label: 'Mediocentro (Derecha)', line: 'MED', side: 'D', cat: 'DM', coord: { x: 43, y: 69 } },
  { code: 'MCD_I', short: 'MCD (I)', label: 'Mediocentro (Izquierda)', line: 'MED', side: 'I', cat: 'DM', coord: { x: 43, y: 31 } },
  { code: 'MCD_C', short: 'MCD (C)', label: 'Mediocentro (Centro)', line: 'MED', side: 'C', cat: 'DM', coord: { x: 43, y: 50 } },
  { code: 'MC_D', short: 'MC (D)', label: 'Centrocampista (Derecha)', line: 'MED', side: 'D', cat: 'CM', coord: { x: 58, y: 74 } },
  { code: 'MC_I', short: 'MC (I)', label: 'Centrocampista (Izquierda)', line: 'MED', side: 'I', cat: 'CM', coord: { x: 58, y: 26 } },
  { code: 'MC_C', short: 'MC (C)', label: 'Centrocampista (Centro)', line: 'MED', side: 'C', cat: 'CM', coord: { x: 58, y: 50 } },
  { code: 'MP_D', short: 'MP (D)', label: 'Mediapunta (Derecha)', line: 'DEL', side: 'D', cat: 'AM_W', coord: { x: 75, y: 80 } },
  { code: 'MP_I', short: 'MP (I)', label: 'Mediapunta (Izquierda)', line: 'DEL', side: 'I', cat: 'AM_W', coord: { x: 75, y: 20 } },
  { code: 'MP_C', short: 'MP (C)', label: 'Mediapunta (Centro)', line: 'DEL', side: 'C', cat: 'AM_C', coord: { x: 74, y: 50 } },
  { code: 'DL_C', short: 'DL (C)', label: 'Delantero (Centro)', line: 'DEL', side: 'C', cat: 'ST', coord: { x: 89, y: 50 } },
];

export const MEDICAL_INSTRUMENTS: {
  key: MedicalInstrumentKey;
  shortName: string;
  name: string;
  measures: string;
  scale: string;
  when: string;
  ref: string;
}[] = [
  {
    key: 'hooper',
    shortName: 'Hooper',
    name: 'Índice de Hooper',
    measures: 'Sueño, fatiga, estrés y dolor muscular (DOMS)',
    scale: '1 a 7 por ítem · suma 4–28',
    when: '~30 min antes de entrenar',
    ref: 'Hooper y Mackinnon (1995)',
  },
  {
    key: 'tqr',
    shortName: 'TQR',
    name: 'TQR (Total Quality Recovery)',
    measures: 'Recuperación percibida global',
    scale: '6 a 20 · 13+ adecuada',
    when: 'Antes de la primera sesión',
    ref: 'Kenttä y Hassmén (1998)',
  },
  {
    key: 'srpe',
    shortName: 's-RPE',
    name: 's-RPE (Borg CR-10)',
    measures: 'Intensidad global y carga interna',
    scale: '0 a 10 × minutos = UA',
    when: '~15–30 min post-sesión',
    ref: 'Foster et al. (2001)',
  },
  {
    key: 'restq36',
    shortName: 'RESTQ-36',
    name: 'RESTQ-Sport-36',
    measures: 'Estrés y recuperación general/deportiva',
    scale: '12 escalas · 0 a 6',
    when: 'Semanal o quincenal',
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

export const ROLE_DESCRIPTIONS_CP: Record<string, string> = {
  'Portero con toque (BPGK)': 'Actúa como hombre libre en salida, atrae presión rival y busca pases progresivos.',
  'Central con toque (BPCB)': 'Conduce hacia adelante y filtra pases verticales rompiendo líneas.',
  'Carrilero adelantado — Derecha': 'Actúa casi como extremo por la derecha con alta proyección ofensiva.',
  'Carrilero adelantado — Izquierda': 'Actúa casi como extremo por la izquierda con alta proyección ofensiva.',
  'Pivote organizador (DLP) (Centro)': 'Se ofrece en la base para marcar el ritmo y distribuir en corto y largo.',
  'Organizador todoterreno (Centro)': 'Se mueve libremente por la medular pidiendo el balón y creando juego.',
  'Delantero de pasillo — Derecha': 'Ataca espacios libres en el área desde la derecha para finalizar.',
  'Delantero de pasillo — Izquierda': 'Ataca espacios libres en el área desde la izquierda para finalizar.',
  'Ariete (Poacher)': 'Juega al límite del fuera de juego enfocado en rematar dentro del área.',
  'Todocampista (Box-to-Box) (Centro)': 'Recorre área a área aportando volumen, conducción y llegada a segunda línea.',
  'Lateral — Izquierda': 'Ofrece apoyo por banda izquierda manteniendo equilibrio posicional.',
  'Delantero de ruptura central': 'Ataca continuamente el espacio a la espalda de los centrales por el carril central.',
};

export const ROLE_DESCRIPTIONS_SP: Record<string, string> = {
  'Portero cierre (SK)': 'Adelanta su posición para cortar balones largos a la espalda defensiva.',
  'Central de cobertura': 'Retrocede unos metros para vigilar la espalda de centrales que saltan.',
  'Lateral presionante — Derecha': 'Salta alto por la derecha para encimar al portador o extremo rival.',
  'Lateral presionante — Izquierda': 'Salta alto por la izquierda para encimar al portador o extremo rival.',
  'Mediocentro de pantalla (Screening) (Centro)': 'Protege el frontal del área y corta líneas de pase sin salir de zona.',
  'Mediocentro presionante (Pressing) (Centro)': 'Salta hacia adelante con intensidad para recuperar en presión alta.',
  'Extremo / MP de seguimiento — Derecha': 'Repliega por la banda derecha para ayudar al lateral y cerrar líneas.',
  'Extremo / MP de seguimiento — Izquierda': 'Repliega por la banda izquierda para ayudar al lateral y cerrar líneas.',
  'Delantero de seguimiento (Tracking CF)': 'Acosa intensamente la salida rival y baja a tapar al pivote.',
  'Lateral de contención — Izquierda': 'Prioriza conservar la posición en el costado izquierdo antes que saltar.',
  'Referencia de contra central': 'Permanece adelantado en el carril central buscando ganar la espalda.',
};

const ROLE_ABBR_MAP: Record<string, string> = {
  'Portero con toque (BPGK)': 'PJP',
  'Portero cierre (SK)': 'PCI',
  'Central con toque (BPCB)': 'CCT',
  'Central de cobertura': 'CC',
  'Carrilero adelantado — Derecha': 'LOA',
  'Carrilero adelantado — Izquierda': 'LOA',
  'Lateral presionante — Derecha': 'LPR',
  'Lateral presionante — Izquierda': 'LPR',
  'Pivote organizador (DLP) (Centro)': 'PVO',
  'Mediocentro de pantalla (Screening) (Centro)': 'MCC',
  'Organizador todoterreno (Centro)': 'CO',
  'Mediocentro presionante (Pressing) (Centro)': 'MCP',
  'Delantero de pasillo — Derecha': 'EPD',
  'Delantero de pasillo — Izquierda': 'EPD',
  'Extremo / MP de seguimiento — Derecha': 'EXM',
  'Extremo / MP de seguimiento — Izquierda': 'EXM',
  'Ariete (Poacher)': 'ARI',
  'Delantero de seguimiento (Tracking CF)': 'DCM',
};

export function getRoleShortAbbr(roleName: string): string {
  return ROLE_ABBR_MAP[roleName] || roleName.slice(0, 3).toUpperCase();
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

export function matchesScheduledFrequency(
  item: { startDate: string; frequency: string },
  isoDate: string
): boolean {
  const diff = isoDayDiff(item.startDate, isoDate);
  if (diff < 0) return false;
  if (item.frequency === 'Diario') return true;
  if (item.frequency === 'Semanal') return diff % 7 === 0;
  if (item.frequency === 'Quincenal') return diff % 14 === 0;
  if (item.frequency === 'Mensual') return Number(isoDate.split('-')[2]) === Number(item.startDate.split('-')[2]);
  return diff === 0;
}

export function getScheduledTestsForDate(
  tests: ScheduledMedTest[],
  isoDate: string,
  playerId: number
): ScheduledMedTest[] {
  return tests.filter((t) => {
    if (t.target !== 'ALL' && Number(t.target) !== Number(playerId)) return false;
    return matchesScheduledFrequency(t, isoDate);
  });
}

export function getScheduledPhysicalTestsForDate(
  tests: ScheduledPhysicalTest[],
  isoDate: string,
  playerId: number
): ScheduledPhysicalTest[] {
  return tests.filter((t) => {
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

function makeDemoPlayer(
  id: number,
  name: string,
  number: number,
  posCode: string,
  positions: Record<string, 'Natural' | 'Eficaz' | 'Competente'>,
  roleCP: string,
  roleSP: string,
  age: number,
  nat: string,
  rating: number,
  goals = 0,
  assists = 0,
  yellow = 0,
  red = 0,
  availOverride?: Player['availability']
): Player {
  const accessCode = '1902';

  const stats = {
    tecnico: {} as Record<string, number>,
    mental: {} as Record<string, number>,
    fisico: {} as Record<string, number>,
  };
  const line = getPosObj(posCode).line;
  const keys = new Set(KEY_ATTRS_BY_LINE[line] || []);
  (Object.keys(ATTR_SCHEMA) as Array<keyof typeof ATTR_SCHEMA>).forEach((cat) => {
    ATTR_SCHEMA[cat].forEach((k) => {
      stats[cat][k] = keys.has(k) ? 14 + (id % 3) : 9 + (id % 4);
    });
  });

  const individualTrainings: TrainingSession[] = [];
  if (id === 101) {
    individualTrainings.push({
      id: 'ind_101_1',
      date: '2026-12-10',
      turn: 'Mañana (09:30)',
      title: 'Juego de pies en salida y blocaje aéreo',
      load: 'Media',
      activities: [
        {
          type: 'Técnico',
          exercise: 'Control orientado y pase tenso a banda',
          description: 'Recepción bajo presión simulada y salida limpia.',
          load: 'Media',
          measureType: 'Repeticiones',
          measureValue: '3 x 10 envíos',
        },
        {
          type: 'Físico',
          exercise: 'Reacción explosiva y caída lateral',
          description: 'Velocidad de desplazamiento en portería.',
          load: 'Media',
          measureType: 'Tiempo',
          measureValue: '15 min',
        },
      ],
      notes: 'Mantener concentración en centros al segundo palo.',
    });
  } else if (id === 111) {
    individualTrainings.push({
      id: 'ind_111_1',
      date: '2026-12-10',
      turn: 'Tarde (16:30)',
      title: 'Definición al primer toque y potencia',
      load: 'Media',
      media: { type: 'link', url: 'https://www.youtube.com', label: 'Video referencia movimientos en área', fileName: '' },
      activities: [
        {
          type: 'Técnico',
          exercise: 'Remate tras descarga lateral',
          description: 'Control orientado y definición cruzada a dos postes.',
          load: 'Media',
          measureType: 'Repeticiones',
          measureValue: '4 x 8 remates',
        },
        {
          type: 'Físico',
          exercise: 'Sentadilla explosiva + salto corto',
          description: 'Transferencia de potencia en tren inferior.',
          load: 'Alta',
          measureType: 'Peso',
          measureValue: '65 kg · 3 x 6',
        },
      ],
      notes: 'Cuidar sobrecarga en isquiotibiales previo al domingo.',
    });
  } else if (id === 113) {
    individualTrainings.push({
      id: 'ind_113_1',
      date: '2026-12-09',
      turn: 'Mañana (09:30)',
      title: 'Mantenimiento físico por sanción',
      load: 'Media',
      activities: [
        {
          type: 'Físico',
          exercise: 'Intervalos aeróbicos alta intensidad',
          description: 'Carreras de 50m con cambio de dirección.',
          load: 'Alta',
          measureType: 'Tiempo',
          measureValue: '18 min',
        },
        {
          type: 'Recuperación',
          exercise: 'Movilidad de cadera y crioterapia',
          description: 'Descarga muscular post sesión.',
          load: 'Baja',
          measureType: 'Tiempo',
          measureValue: '15 min',
        },
      ],
      notes: 'Mantener ritmo competitivo durante fecha de suspensión.',
    });
  }

  let clinicalStatus: ClinicalStatus = 'Óptimo';
  let injuryData = { diagnosis: '', severity: 'Leve', startDate: TODAY, daysOut: 0, returnDate: '', notes: '' };
  let availability: Player['availability'] = availOverride || { status: 'Disponible', reason: '', until: '', note: '' };
  const medical = { status: 'Apto', blood: 'O+', allergies: 'Ninguna', lastCheck: '2026-11-28', notes: 'Alta médica completa.' };
  const medicalAssessments: Player['medicalAssessments'] = { hooper: [], tqr: [], srpe: [], restq36: [] };
  const kinesioSessions: KinesioSession[] = [];

  if (id === 112) {
    clinicalStatus = 'Lesión';
    injuryData = {
      diagnosis: 'Esguince lateral tobillo derecho (Grado I)',
      severity: 'Leve',
      startDate: '2026-12-06',
      daysOut: 11,
      returnDate: '2026-12-17',
      notes: 'Sin impacto ni cambios de dirección bruscos. Trabajo progresivo en kinesiología.',
    };
    availability = { status: 'No disponible', reason: 'Lesión', until: '2026-12-17', note: injuryData.diagnosis };
    medical.status = 'Lesionado';
    kinesioSessions.push({
      id: 'ks_112_1',
      date: TODAY,
      turn: 'Mañana (09:00)',
      phase: 'Movilidad y Control',
      title: 'Control de edema, movilidad tibiotarsiana y propiocepción',
      load: 'Baja',
      painPre: 4,
      painPost: 2,
      kinesiologist: 'Lic. Marcos Videla (Kinesiología)',
      activities: [
        {
          type: 'Terapia Manual',
          exercise: 'Drenaje linfático y liberación gemelo/peroneos',
          description: 'Movilización articular suave sin dolor.',
          load: 'Baja',
          measureType: 'Tiempo',
          measureValue: '20 min',
        },
        {
          type: 'Movilidad / Flexibilidad',
          exercise: 'Dorsiflexión activa de tobillo con banda',
          description: 'Rango controlado en cadena cerrada.',
          load: 'Baja',
          measureType: 'Repeticiones',
          measureValue: '3 x 12 reps',
        },
        {
          type: 'Fortalecimiento / Excéntrico',
          exercise: 'Equilibrio monopodal en superficie estable',
          description: 'Estabilización de tobillo sin carga de impacto.',
          load: 'Baja',
          measureType: 'Tiempo',
          measureValue: '10 min',
        },
      ],
      notes: 'Buena tolerancia, sin inflamación posterior.',
    });
  } else if (id === 108) {
    clinicalStatus = 'Sobrecarga';
    injuryData = {
      diagnosis: 'Sobrecarga en gemelo izquierdo',
      severity: 'Leve',
      startDate: '2026-12-08',
      daysOut: 3,
      returnDate: '2026-12-11',
      notes: 'Regular volumen en espacios reducidos.',
    };
    medical.status = 'Precaución';
    medicalAssessments.hooper.push({ id: 'hp_108', date: TODAY, time: '09:00', sleep: 4, fatigue: 5, stress: 3, doms: 6, total: 18 });
    medicalAssessments.srpe.push({ id: 'rp_108', date: '2026-12-08', time: '11:30', rpe: 8, minutes: 75, ua: 600 });
  } else if (id === 111 || id === 101) {
    medicalAssessments.hooper.push({ id: 'hp_' + id, date: TODAY, time: '09:00', sleep: 2, fatigue: 2, stress: 2, doms: 3, total: 9 });
    medicalAssessments.tqr.push({ id: 'tq_' + id, date: TODAY, time: '08:50', score: 17 });
    medicalAssessments.srpe.push({ id: 'rp_' + id, date: '2026-12-08', time: '11:30', rpe: 7, minutes: 70, ua: 490 });
  }

  const matchLogs: MatchLogEntry[] = [
    {
      id: id * 10,
      matchId: 'pm_demo_1',
      date: '2026-12-01',
      competition: 'Liga Nacional',
      opponent: 'Deportivo Norte',
      posCode,
      minutes: 90,
      goals,
      assists,
      yellow,
      red,
      coachRating: rating,
      analysisType: 'analyzed',
      videoStats: {
        rec: 2 + (id % 4),
        shotsOn: goals + (line === 'DEL' ? 2 : 0),
        shotsOff: id % 2,
        foulFavor: 1 + (id % 2),
        foulContra: yellow,
        zonesText: line === 'DEL' ? 'Área Rival' : line === 'MED' ? 'Base Cen.' : 'Área Propia',
      },
      notes: 'Dominio territorial y buena lectura en presión tras pérdida.',
    },
    {
      id: id * 10 + 1,
      matchId: 'pm_demo_0',
      date: '2026-11-24',
      competition: 'Copa Nacional',
      opponent: 'Racing del Valle',
      posCode,
      minutes: id === 108 ? 68 : 90,
      goals: line === 'DEL' ? 1 : 0,
      assists: line === 'MED' ? 1 : 0,
      yellow: 0,
      red: 0,
      coachRating: Number((rating - 0.2).toFixed(1)),
      analysisType: 'analyzed',
      videoStats: {
        rec: 3 + (id % 3),
        shotsOn: line === 'DEL' ? 3 : 1,
        shotsOff: 1,
        foulFavor: 2,
        foulContra: 1,
        zonesText: 'Creación',
      },
      notes: 'Partido sólido de eliminatoria.',
    },
  ];

  return {
    id,
    name,
    number,
    accessCode,
    posCode,
    positions,
    roleCP,
    roleSP,
    age,
    nat,
    height: 179 + (id % 8),
    weight: 73 + (id % 7),
    foot: id % 4 === 0 ? 'Izquierda' : 'Derecha',
    phone: '+56 9 9100-01' + ((id % 90) + 10),
    personality: 'Profesional',
    availability,
    clinicalStatus,
    injuryData,
    trainingProfile: {
      workload: availOverride || id === 112 ? 'Descarga' : id % 3 === 0 ? 'Alta' : 'Media',
      objective:
        availOverride || id === 112
          ? 'Readaptación / Mantenimiento controlado'
          : 'Consolidar ritmo táctico y resistencia específica',
      notes: '',
    },
    individualTrainings,
    kinesioSessions,
    medicalAssessments,
    emergency: {
      name: 'Contacto Familiar',
      relation: 'Familiar',
      phone: '+56 9 8412-00' + ((id % 90) + 10),
      notes: '',
    },
    medical,
    stats,
    matchLogs,
    physicalTests: [
      {
        date: '2026-11-28',
        evaluator: 'Sofía Vargas (Prep. Física)',
        sprint30: Number((4.05 + (id % 5) * 0.04).toFixed(2)),
        yoyo: Number((18.2 + (id % 4) * 0.3).toFixed(1)),
        cmj: 41 + (id % 5),
        agility: Number((9.1 + (id % 4) * 0.12).toFixed(2)),
        fat: Number((9.1 + (id % 3) * 0.4).toFixed(1)),
        extras: [{ name: 'RSA 6x30m', value: '3.98', unit: 'seg prom' }],
        notes: 'Rendimiento estable dentro del rango objetivo.',
      },
    ],
  };
}

export function createInitialClubState(): ClubState {
  const squad: Player[] = [
    makeDemoPlayer(111, 'Carlos Espí', 13, 'DL_C', { DL_C: 'Natural', MP_D: 'Eficaz', MP_I: 'Competente' }, 'Ariete (Poacher)', 'Delantero de seguimiento (Tracking CF)', 24, 'Español', 8.1, 3, 0, 0, 0),
    makeDemoPlayer(101, 'Tomás Martinelli', 1, 'POR_C', { POR_C: 'Natural' }, 'Portero con toque (BPGK)', 'Portero cierre (SK)', 25, 'Italiano', 7.4, 0, 0, 0, 0),
    makeDemoPlayer(106, 'Enzo Pérez', 24, 'MCD_C', { MCD_C: 'Natural', MC_C: 'Natural', MCD_D: 'Eficaz', MCD_I: 'Eficaz' }, 'Pivote organizador (DLP) (Centro)', 'Mediocentro de pantalla (Screening) (Centro)', 33, 'Argentino', 7.6, 1, 2, 2, 0),
    makeDemoPlayer(109, 'Darío Osorio', 11, 'MP_D', { MP_D: 'Natural', MP_I: 'Eficaz', MC_D: 'Competente' }, 'Delantero de pasillo — Derecha', 'Extremo / MP de seguimiento — Derecha', 22, 'Chileno', 7.8, 2, 1, 0, 0),
    makeDemoPlayer(108, 'Luciano Valente', 9, 'MC_C', { MC_C: 'Natural', MC_I: 'Natural', MP_C: 'Eficaz' }, 'Organizador todoterreno (Centro)', 'Mediocentro presionante (Pressing) (Centro)', 23, 'Italiano', 7.0, 1, 1, 1, 0),
    makeDemoPlayer(112, 'Ao Tanaka', 6, 'MCD_C', { MCD_C: 'Natural', MC_C: 'Natural' }, 'Todocampista (Box-to-Box) (Centro)', 'Mediocentro presionante (Pressing) (Centro)', 27, 'Japonés', 7.2, 0, 1, 0, 0),
    makeDemoPlayer(102, 'Roberto Ayala', 2, 'DF_C', { DF_C: 'Natural', DF_D: 'Eficaz', DF_I: 'Competente' }, 'Central con toque (BPCB)', 'Central de cobertura', 22, 'Argentino', 7.5, 1, 0, 1, 0),
    makeDemoPlayer(103, 'Kacper Potulski', 5, 'DF_C', { DF_C: 'Natural', DF_I: 'Eficaz' }, 'Central con toque (BPCB)', 'Central de cobertura', 24, 'Polaco', 7.1, 0, 0, 1, 0),
    makeDemoPlayer(104, 'Raoul Bellanova', 22, 'CR_D', { CR_D: 'Natural', DF_D: 'Natural', MP_D: 'Eficaz' }, 'Carrilero adelantado — Derecha', 'Lateral presionante — Derecha', 26, 'Italiano', 7.1, 0, 2, 2, 0),
    makeDemoPlayer(105, 'Josh Nichols', 19, 'CR_I', { CR_I: 'Natural', DF_I: 'Natural', MC_I: 'Competente' }, 'Carrilero adelantado — Izquierda', 'Lateral presionante — Izquierda', 21, 'Inglés', 6.9, 0, 1, 1, 0),
    makeDemoPlayer(107, 'Arne Engels', 7, 'MC_C', { MC_C: 'Natural', MC_D: 'Eficaz', MCD_C: 'Eficaz' }, 'Organizador todoterreno (Centro)', 'Mediocentro presionante (Pressing) (Centro)', 23, 'Belga', 7.2, 1, 2, 0, 0),
    makeDemoPlayer(110, 'Benjamín Rollheiser', 10, 'MP_I', { MP_I: 'Natural', MP_D: 'Natural', MP_C: 'Eficaz' }, 'Delantero de pasillo — Izquierda', 'Extremo / MP de seguimiento — Izquierda', 26, 'Argentino', 7.4, 1, 2, 1, 0),
    makeDemoPlayer(113, 'Calvin Bassey', 3, 'DF_I', { DF_I: 'Natural', DF_C: 'Natural' }, 'Lateral — Izquierda', 'Lateral de contención — Izquierda', 26, 'Nigeriano', 7.1, 0, 0, 1, 1, {
      status: 'No disponible',
      reason: 'Expulsión',
      until: '2026-12-14',
      note: 'Tarjeta roja directa fecha anterior (1 partido)',
    }),
    makeDemoPlayer(114, 'Igor Jesus', 99, 'DL_C', { DL_C: 'Natural', MP_C: 'Competente' }, 'Delantero de ruptura central', 'Referencia de contra central', 25, 'Brasileño', 6.8, 1, 0, 0, 0, {
      status: 'No disponible',
      reason: 'Viaje',
      until: '2026-12-10',
      note: 'Permiso de viaje por trámite personal',
    }),
  ];

  const lineupIds = [101, 102, 103, 105, 104, 106, 108, 107, 110, 109, 111];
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

  const cpSlots: TacticSlot[] = cpTemplate.map((s, idx) => {
    const p = squad.find((x) => x.id === lineupIds[idx]);
    return { slotIdx: idx, playerId: p ? p.id : null, row: s.row, col: s.col, pos: s.pos, role: p ? p.roleCP : '' };
  });

  const spSlots: TacticSlot[] = spTemplate.map((s, idx) => {
    const p = squad.find((x) => x.id === lineupIds[idx]);
    return { slotIdx: idx, playerId: p ? p.id : null, row: s.row, col: s.col, pos: s.pos, role: p ? p.roleSP : '' };
  });

  return {
    squad,
    messages: [
      {
        id: 1,
        folder: 'inbox',
        type: 'group',
        unread: false,
        sender: 'Manuel Pellegrini (DT)',
        recipients: 'Toda la Plantilla',
        date: 'Hoy 08:30',
        subject: 'Convocatoria y plan de semana — vs Real Sporting',
        thread: [
          {
            author: 'Manuel Pellegrini (DT)',
            mine: false,
            time: 'Hoy 08:30',
            text: 'Buen día equipo. Recuerden completar sus cuestionarios de Hooper y TQR 30 minutos antes de saltar a cancha hoy. El foco de la sesión es presión tras pérdida.',
          },
        ],
      },
      {
        id: 2,
        folder: 'inbox',
        type: 'individual',
        unread: true,
        playerId: 111,
        sender: 'Carlos Méndez (Ayudante Técnico)',
        recipients: 'Carlos Espí',
        date: 'Hoy 09:30',
        subject: 'Movimientos de ruptura para el domingo',
        thread: [
          {
            author: '#13 Carlos Espí',
            mine: true,
            time: 'Hoy 09:15',
            text: 'Hola profe, me he sentido muy bien en los entrenamientos. ¿Trabajaremos remate tras centro hoy?',
          },
          {
            author: 'Carlos Méndez (Ayudante Técnico)',
            mine: false,
            time: 'Hoy 09:30',
            text: 'Sí Carlos, mañana jueves en la tarde tienes sesión individual específica de definición al primer toque. Hoy enfócate en la presión sobre los centrales.',
          },
        ],
      },
      {
        id: 3,
        folder: 'inbox',
        type: 'individual',
        unread: false,
        playerId: 112,
        sender: 'Lic. Marcos Videla (Kinesiólogo)',
        recipients: 'Ao Tanaka',
        date: 'Hoy 08:55',
        subject: 'Seguimiento tobillo derecho',
        thread: [
          {
            author: 'Lic. Marcos Videla (Kinesiólogo)',
            mine: false,
            time: 'Hoy 08:55',
            text: 'Ao, te espero a las 09:00 en camilla para el control de edema y movilidad tibiotarsiana. Completa tu Hooper y TQR antes de pasar.',
          },
        ],
      },
      {
        id: 4,
        folder: 'inbox',
        type: 'individual',
        unread: false,
        playerId: 108,
        sender: 'Sofía Vargas (Preparadora Física)',
        recipients: 'Luciano Valente',
        date: 'Hoy 09:10',
        subject: 'Control de carga por sobrecarga en gemelo',
        thread: [
          {
            author: 'Sofía Vargas (Preparadora Física)',
            mine: false,
            time: 'Hoy 09:10',
            text: 'Luciano, vimos tu Hooper de hoy (18/28). Regularemos tu volumen en los espacios reducidos y después de la sesión registra tu s-RPE.',
          },
        ],
      },
    ],
    tactics: {
      style: 'Contrapresión',
      mentality: 'Positiva',
      cpSlots,
      spSlots,
      subs: [112, 113, 114],
    },
    scheduledMatches: [
      {
        id: 'm1',
        date: '2026-12-13',
        time: '18:30',
        competition: 'Liga Nacional',
        rival: 'Real Sporting',
        venue: 'Local',
        notes: 'Convocatoria de 20 jugadores. Máximo 5 cambios en 3 ventanas. Llegada al estadio 90 minutos antes.',
      },
      {
        id: 'm2',
        date: '2026-12-16',
        time: '21:00',
        competition: 'Copa Nacional',
        rival: 'Atlético del Sur',
        venue: 'Visita',
        notes: 'Eliminatoria a partido único. Prórroga en caso de empate.',
      },
    ],
    groupTrainings: [
      {
        id: 'gt_1',
        date: '2026-12-08',
        turn: 'Mañana (09:30)',
        title: 'Activación y Salida de Balón',
        load: 'Media',
        activities: [
          {
            type: 'Físico',
            exercise: 'Circuito de movilidad y agilidad',
            description: 'Activación neuromuscular con vallas bajas y escalera.',
            load: 'Baja',
            measureType: 'Tiempo',
            measureValue: '15 min',
          },
          {
            type: 'Táctico',
            exercise: 'Salida 4 vs 3 desde fondo',
            description: 'Progresión con pivote y laterales interiores.',
            load: 'Media',
            measureType: 'Repeticiones',
            measureValue: '4 x 6 min',
          },
        ],
        notes: 'Todo el plantel excepto Calvin Bassey con trabajo diferenciado.',
      },
      {
        id: 'gt_2',
        date: '2026-12-09',
        turn: 'Mañana (09:30)',
        title: 'Presión Tras Pérdida y Espacio Reducido',
        load: 'Alta',
        media: { type: 'link', url: 'https://www.youtube.com', label: 'Referencia de presión alta', fileName: '' },
        activities: [
          {
            type: 'Técnico',
            exercise: 'Rondos de conservación 6 vs 2',
            description: 'Máximo dos toques y reacción inmediata a pérdida.',
            load: 'Media',
            measureType: 'Tiempo',
            measureValue: '16 min',
          },
          {
            type: 'Táctico',
            exercise: 'Partido condicionado 11 vs 11',
            description: 'Transición defensa-ataque en 70 metros.',
            load: 'Alta',
            measureType: 'Tiempo',
            measureValue: '30 min',
          },
          {
            type: 'Físico',
            exercise: 'Sprints cortos repetidos (RSA)',
            description: 'Series de 25 metros con recuperación activa.',
            load: 'Alta',
            measureType: 'Repeticiones',
            measureValue: '2 x 6 sprints',
          },
        ],
        notes: 'Día principal de carga semanal.',
      },
      {
        id: 'gt_3',
        date: '2026-12-10',
        turn: 'Tarde (16:30)',
        title: 'Finalización y Ataque por Bandas',
        load: 'Media',
        activities: [
          {
            type: 'Técnico',
            exercise: 'Centros laterales y remate',
            description: 'Llegada de extremos interiores y mediocentros.',
            load: 'Media',
            measureType: 'Repeticiones',
            measureValue: '3 x 10 jugadas',
          },
          {
            type: 'Táctico',
            exercise: 'Ataque posicional vs 4-2-3-1',
            description: 'Superioridades en pasillo exterior frente a Real Sporting.',
            load: 'Media',
            measureType: 'Tiempo',
            measureValue: '25 min',
          },
        ],
        notes: 'Enfoque específico para el partido del domingo.',
      },
      {
        id: 'gt_4',
        date: '2026-12-12',
        turn: 'Mañana (09:30)',
        title: 'Balón Parado y Activación Previa',
        load: 'Baja',
        activities: [
          {
            type: 'Táctico',
            exercise: 'Córners y faltas laterales',
            description: 'Marcaje zonal mixto y jugadas ensayadas.',
            load: 'Baja',
            measureType: 'Tiempo',
            measureValue: '20 min',
          },
          {
            type: 'Recuperación',
            exercise: 'Estiramientos y descarga suave',
            description: 'Regeneración previa al encuentro.',
            load: 'Baja',
            measureType: 'Tiempo',
            measureValue: '15 min',
          },
        ],
        notes: 'Lista de convocados confirmada tras la sesión.',
      },
      {
        id: 'gt_5',
        date: '2026-12-14',
        turn: 'Mañana (09:30)',
        title: 'Recuperación Post-Partido',
        load: 'Baja',
        activities: [
          {
            type: 'Recuperación',
            exercise: 'Trote regenerativo y movilidad',
            description: 'Para titulares con más de 60 minutos jugados.',
            load: 'Baja',
            measureType: 'Tiempo',
            measureValue: '25 min',
          },
          {
            type: 'Físico',
            exercise: 'Compensación en espacio reducido',
            description: 'Para suplentes y no convocados.',
            load: 'Media',
            measureType: 'Tiempo',
            measureValue: '25 min',
          },
        ],
        notes: 'Evaluación médica matinal.',
      },
    ],
    groupRecoverySessions: [
      {
        id: 'kgrp_1',
        date: '2026-12-14',
        turn: 'Mañana (09:00)',
        phase: 'Recuperación Post-Partido',
        title: 'Protocolo Colectivo de Regeneración Post-Partido',
        load: 'Baja',
        painPre: 2,
        painPost: 1,
        kinesiologist: 'Lic. Marcos Videla (Kinesiología)',
        activities: [
          {
            type: 'Movilidad / Flexibilidad',
            exercise: 'Movilidad articular global y liberación miofascial',
            description: 'Trabajo con foam roller en cadena posterior e isquios.',
            load: 'Baja',
            measureType: 'Tiempo',
            measureValue: '15 min',
          },
          {
            type: 'Fisioterapia / Agentes',
            exercise: 'Inmersión en agua fría / Crioterapia grupal',
            description: 'Protocolo post esfuerzo competitivo (>60 min).',
            load: 'Baja',
            measureType: 'Tiempo',
            measureValue: '10 min',
          },
        ],
        notes: 'Obligatorio para titulares y jugadores con más de 45 minutos jugados.',
      },
    ],
    scheduledMedTests: [
      { id: 'smt_hooper', instrument: 'hooper', frequency: 'Diario', target: 'ALL', startDate: '2026-12-01', time: '~30 min pre-entreno' },
      { id: 'smt_tqr', instrument: 'tqr', frequency: 'Diario', target: 'ALL', startDate: '2026-12-01', time: 'Antes 1ra sesión' },
      { id: 'smt_srpe', instrument: 'srpe', frequency: 'Diario', target: 'ALL', startDate: '2026-12-01', time: '~20 min post-sesión' },
      { id: 'smt_restq36', instrument: 'restq36', frequency: 'Quincenal', target: 'ALL', startDate: '2026-12-09', time: 'Control quincenal' },
    ],
    scheduledPhysicalTests: [
      {
        id: 'spt_1',
        testName: 'Salto CMJ y Agilidad T-Test',
        frequency: 'Única vez',
        target: 'ALL',
        startDate: '2026-12-11',
        time: '09:30 · Cancha 1',
        evaluator: 'Sofía Vargas (Prep. Física)',
        notes: 'Evaluación neuromuscular previa al partido.',
      },
      {
        id: 'spt_2',
        testName: 'Batería Física Completa (30m + Yo-Yo)',
        frequency: 'Mensual',
        target: 'ALL',
        startDate: '2026-12-15',
        time: '09:00 · Cancha Principal',
        evaluator: 'Sofía Vargas (Prep. Física)',
        notes: 'Control mensual de resistencia y velocidad.',
      },
    ],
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

export const DT_STORAGE_KEY = 'fm24_coach_suite_v6';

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
  const rawSquad = Array.isArray(raw.squad) ? (raw.squad as Partial<Player>[]) : null;
  if (!rawSquad || rawSquad.length === 0) return fallback;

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
    const id = Number(p.id ?? 100 + idx);
    const name = String(p.name || `Jugador ${idx + 1}`);
    const baseMatch = fallback.squad.find((x) => x.id === id) || fallback.squad[0];
    const accessCode =
      passwordByPlayerId.get(id) ||
      passwordByName.get(normalizeText(name)) ||
      p.accessCode ||
      '1902';

    return {
      ...baseMatch,
      ...p,
      id,
      name,
      number: Number(p.number ?? baseMatch.number),
      accessCode,
      posCode: p.posCode || baseMatch.posCode,
      positions: p.positions || baseMatch.positions,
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
    };
  });

  const rawTactics = raw.tactics as Partial<ClubState['tactics']> | undefined;
  return {
    squad,
    messages: Array.isArray(raw.messages) ? (raw.messages as ClubMessage[]) : fallback.messages,
    tactics: {
      style: rawTactics?.style || fallback.tactics.style,
      mentality: rawTactics?.mentality || fallback.tactics.mentality,
      cpSlots: Array.isArray(rawTactics?.cpSlots) ? rawTactics.cpSlots : fallback.tactics.cpSlots,
      spSlots: Array.isArray(rawTactics?.spSlots) ? rawTactics.spSlots : fallback.tactics.spSlots,
      subs: Array.isArray(rawTactics?.subs) ? rawTactics.subs : fallback.tactics.subs,
    },
    scheduledMatches: Array.isArray(raw.scheduledMatches)
      ? (raw.scheduledMatches as ScheduledMatch[])
      : fallback.scheduledMatches,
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
  };
}

export function loadClubState(): ClubState {
  const initial = createInitialClubState();
  try {
    // Prefer live state directly from the user's original DT web page if present!
    const dtRaw = localStorage.getItem(DT_STORAGE_KEY);
    if (dtRaw) {
      const parsedDt = JSON.parse(dtRaw) as Record<string, unknown>;
      return mapRawDtStateToClubState(parsedDt, initial);
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as ClubState;
      if (parsed && Array.isArray(parsed.squad) && parsed.squad.length > 0) {
        parsed.squad = parsed.squad.map((p) => ({
          ...p,
          accessCode: p.accessCode && !/^[A-Z]{3}-\d{2}$/.test(p.accessCode) ? p.accessCode : '1902',
        }));
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return initial;
}

export function saveClubState(state: ClubState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}
