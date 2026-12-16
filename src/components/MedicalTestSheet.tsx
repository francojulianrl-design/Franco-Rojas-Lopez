import React, { useState } from 'react';
import { ArrowRight, Check, HelpCircle, Lock, Minus, Plus, Send, X } from 'lucide-react';
import {
  HooperEntry,
  MEDICAL_INSTRUMENTS,
  MedicalInstrumentKey,
  RestqEntry,
  SrpeEntry,
  TqrEntry,
  formatShortDateEs,
} from '../data/clubData';

export type MedicalSubmissionPayload =
  | {
      instrument: 'hooper';
      date: string;
      sleep: number;
      fatigue: number;
      stress: number;
      doms: number;
      total: number;
    }
  | {
      instrument: 'tqr';
      date: string;
      score: number;
    }
  | {
      instrument: 'srpe';
      date: string;
      rpe: number;
      minutes: number;
      ua: number;
    }
  | {
      instrument: 'restq36';
      date: string;
      stVals: number[];
      rcVals: number[];
      stressAvg: number;
      recoveryAvg: number;
      balance: number;
    };

interface MedicalTestSheetProps {
  instrument: MedicalInstrumentKey;
  dateIso: string;
  playerName: string;
  existingEntry?: HooperEntry | TqrEntry | SrpeEntry | RestqEntry | null;
  readOnly?: boolean;
  onClose: () => void;
  onSubmit: (payload: MedicalSubmissionPayload) => void;
}

const HOOPER_ITEMS = [
  {
    key: 'sleep',
    kidTitle: '¿Qué tal dormiste anoche?',
    sciLabel: 'Calidad de sueño',
    help: 'Piensa si dormiste de corrido y amaneciste con ganas, o si te costó dormir y sigues con sueño.',
    low: '1 · Dormí súper bien',
    high: '7 · Dormí muy mal',
    words: ['', 'Súper bien', 'Muy bien', 'Bien', 'Más o menos', 'Algo mal', 'Mal', 'Muy mal'],
  },
  {
    key: 'fatigue',
    kidTitle: '¿Qué tan cansado sientes el cuerpo?',
    sciLabel: 'Fatiga / energía',
    help: '¿Tienes las piernas livianas y con energía, o pesadas como si hubieras jugado 3 partidos seguidos?',
    low: '1 · Lleno de energía',
    high: '7 · Sin pilas / agotado',
    words: ['', 'Lleno de energía', 'Muy bien', 'Con energía', 'Algo cansado', 'Cansado', 'Muy cansado', 'Agotado'],
  },
  {
    key: 'stress',
    kidTitle: '¿Cómo está tu cabeza hoy?',
    sciLabel: 'Estrés / nervios',
    help: '¿Estás tranquilo y de buen humor, o preocupado por el colegio, la casa o los partidos?',
    low: '1 · Súper tranquilo',
    high: '7 · Muy estresado',
    words: ['', 'Súper tranquilo', 'Tranquilo', 'Bien', 'Algo tenso', 'Nervioso', 'Estresado', 'Muy estresado'],
  },
  {
    key: 'doms',
    kidTitle: '¿Te duelen las piernas o músculos?',
    sciLabel: 'Dolor muscular',
    help: 'Fíjate si sientes los muslos, gemelos o espalda duros, apretados o adoloridos al moverte.',
    low: '1 · Cero dolor',
    high: '7 · Me duele mucho',
    words: ['', 'Cero dolor', 'Casi nada', 'Muy leve', 'Algo apretado', 'Me molesta', 'Me duele', 'Duele mucho'],
  },
] as const;

const TQR_ZONES = [
  {
    id: 'low',
    title: 'Todavía cansado',
    hint: 'Te falta descanso · avisa si te sientes pesado',
    tone: 'rose' as const,
    items: [
      { val: 6, short: 'Nada', desc: 'No me recuperé nada, sigo agotado' },
      { val: 7, short: 'Casi 0', desc: 'Recuperación muy, muy baja' },
      { val: 8, short: 'Muy baja', desc: 'Todavía me siento muy cansado' },
      { val: 9, short: 'Baja', desc: 'Me falta bastante descanso' },
      { val: 10, short: 'Poca', desc: 'Apenas recuperé un poco' },
      { val: 11, short: 'Algo baja', desc: 'Sigo con piernas algo pesadas' },
      { val: 12, short: 'Casi listo', desc: 'Me falta poquito para estar bien' },
    ],
  },
  {
    id: 'ok',
    title: 'Bien recuperado (meta desde 13)',
    hint: 'Tu cuerpo ya está listo para entrenar bien',
    tone: 'emerald' as const,
    items: [
      { val: 13, short: 'Listo', desc: 'Recuperación razonable · ya puedo entrenar bien' },
      { val: 14, short: 'Bien', desc: 'Me siento bien para entrenar' },
      { val: 15, short: 'Buena', desc: 'Buena recuperación, con energía' },
      { val: 16, short: 'Muy bien', desc: 'Bastante buena recuperación' },
    ],
  },
  {
    id: 'top',
    title: 'Al 100% — Batería llena',
    hint: '¡Te sientes nuevo y con toda la energía!',
    tone: 'gold' as const,
    items: [
      { val: 17, short: 'Súper', desc: 'Muy buena recuperación' },
      { val: 18, short: 'Excelente', desc: 'Excelente · piernas frescas' },
      { val: 19, short: 'Casi 100%', desc: 'Muy, muy buena · listo con todo' },
      { val: 20, short: 'Al 100%', desc: '¡Recuperación total! Batería al máximo' },
    ],
  },
];

const ALL_TQR_ITEMS = TQR_ZONES.flatMap((z) => z.items);

const BORG_OPTIONS = [
  { val: 0, label: 'Descanso', kidHelp: 'No hice esfuerzo', barColor: '#10B981' },
  { val: 1, label: 'Muy fácil', kidHelp: 'Casi no me cansé', barColor: '#10B981' },
  { val: 2, label: 'Fácil', kidHelp: 'Podía hablar tranquilo', barColor: '#22C55E' },
  { val: 3, label: 'Suave / Medio', kidHelp: 'Empecé a sudar un poco', barColor: '#84CC16' },
  { val: 4, label: 'Un poco duro', kidHelp: 'Ya costaba un poquito', barColor: '#EAB308' },
  { val: 5, label: 'Duro', kidHelp: 'Me cansé bastante', barColor: '#F59E0B' },
  { val: 6, label: 'Bastante duro', kidHelp: 'Costó seguir el ritmo', barColor: '#F97316' },
  { val: 7, label: 'Muy duro', kidHelp: 'Me costaba hablar corriendo', barColor: '#EA580C' },
  { val: 8, label: 'Súper duro', kidHelp: 'Piernas muy pesadas', barColor: '#EF4444' },
  { val: 9, label: 'Casi al límite', kidHelp: 'A punto de no dar más', barColor: '#DC2626' },
  { val: 10, label: 'Máximo total', kidHelp: '¡El esfuerzo más fuerte!', barColor: '#991B1B' },
];

const RESTQ_FREQ_WORDS = ['Nunca', 'Casi nunca', 'Pocas veces', 'A veces', 'Seguido', 'Muy seguido', 'Siempre'];

const RESTQ_KID_STRESS = [
  {
    kidTitle: '¿Te sentiste agobiado o sin ganas?',
    help: 'Como cuando tienes muchas cosas encima y todo te pesa.',
  },
  {
    kidTitle: '¿Te sentiste enojado, triste o frustrado?',
    help: 'Por algo del fútbol, del colegio o de tu día.',
  },
  {
    kidTitle: '¿Tuviste roces o problemas con otros?',
    help: 'Discusiones o mala onda con compañeros, amigos o familia.',
  },
  {
    kidTitle: '¿Sentiste mucha presión o nervios?',
    help: 'Sentir que tienes que hacerlo perfecto o miedo a equivocarte.',
  },
  {
    kidTitle: '¿Te sentiste muy cansado o sin fuerzas?',
    help: 'Cansancio acumulado de entrenar, estudiar y moverte.',
  },
  {
    kidTitle: '¿Sentiste molestias o el cuerpo sin pila?',
    help: 'Dolores musculares, tirones o sentirte lento en la cancha.',
  },
];

const RESTQ_KID_RECOVERY = [
  {
    kidTitle: '¿Sentiste que jugaste o entrenaste bien?',
    help: 'Salir contento de la cancha y notar que estás mejorando.',
  },
  {
    kidTitle: '¿Lo pasaste bien con amigos o familia?',
    help: 'Reírte, compartir y desconectarte un rato del fútbol.',
  },
  {
    kidTitle: '¿Sentiste el cuerpo fresco y recuperado?',
    help: 'Comer bien, elongar, descansar y sentirte ágil.',
  },
  {
    kidTitle: '¿Estuviste de buen humor y contento?',
    help: 'Sentirte feliz, motivado y con buena energía.',
  },
  {
    kidTitle: '¿Dormiste profundo y descansaste bien?',
    help: 'Dormir tus horas completas y despertar con ganas.',
  },
  {
    kidTitle: '¿Pudiste concentrarte y calmarte bien?',
    help: 'Mantener la cabeza fría cuando algo sale mal y seguir intentando.',
  },
];

const KID_HEADERS: Record<MedicalInstrumentKey, { title: string; intro: string }> = {
  hooper: {
    title: '¿Cómo llegas hoy?',
    intro: 'Responde estas 4 preguntas rápidas antes de entrenar. No hay notas malas: nos ayuda a cuidarte.',
  },
  tqr: {
    title: '¿Qué tan recargado estás?',
    intro: 'Imagina que tu cuerpo es una batería. Elige cuánta energía recuperaste desde el último entreno.',
  },
  srpe: {
    title: '¿Qué tan duro estuvo hoy?',
    intro: 'Cuéntanos cuántos minutos duró la sesión y qué tan difícil se sintió para ti.',
  },
  restq36: {
    title: '¿Cómo estuvo tu semana?',
    intro: 'Piensa en los últimos 3 días (fútbol, colegio y casa) y marca cuántas veces te pasó cada cosa.',
  },
};

/* ---------- Expressive Sports-Science SVG Helpers ---------- */

const MoodFaceSvg: React.FC<{ level: 'great' | 'mid' | 'low'; size?: number }> = ({
  level,
  size = 44,
}) => {
  const color = level === 'great' ? '#34D399' : level === 'mid' ? '#FBBF24' : '#FB7185';
  const bg = level === 'great' ? 'rgba(52,211,153,0.16)' : level === 'mid' ? 'rgba(251,191,36,0.16)' : 'rgba(251,113,133,0.16)';
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="24" cy="24" r="21" fill={bg} stroke={color} strokeWidth="2.5" />
      {level === 'great' && (
        <>
          <circle cx="17" cy="20" r="2.6" fill={color} />
          <circle cx="31" cy="20" r="2.6" fill={color} />
          <path d="M15 28.5C17.2 33 20.5 34.8 24 34.8C27.5 34.8 30.8 33 33 28.5" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
        </>
      )}
      {level === 'mid' && (
        <>
          <circle cx="17" cy="20" r="2.5" fill={color} />
          <circle cx="31" cy="20" r="2.5" fill={color} />
          <line x1="16.5" y1="31" x2="31.5" y2="31" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
        </>
      )}
      {level === 'low' && (
        <>
          <path d="M14.5 18.5L19.5 21.5" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M33.5 18.5L28.5 21.5" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="17" cy="22.5" r="2" fill={color} />
          <circle cx="31" cy="22.5" r="2" fill={color} />
          <path d="M16 33.5C18.4 29.8 21.2 28.6 24 28.6C26.8 28.6 29.6 29.8 32 33.5" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

const HooperItemGraphic: React.FC<{ itemKey: string; value: number }> = ({ itemKey, value }) => {
  const color = value <= 2 ? '#10B981' : value <= 4 ? '#D97706' : '#E11D48';
  const fillPct = Math.round(((8 - value) / 7) * 100);

  if (itemKey === 'sleep') {
    return (
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true" className="shrink-0">
        <rect x="2" y="2" width="32" height="32" rx="10" fill={`${color}18`} />
        <path
          d="M22.5 11.2A7.8 7.8 0 1 0 25 23.4a6.2 6.2 0 0 1-2.5-12.2Z"
          stroke={color}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {value <= 3 && (
          <path d="M23 10.5l1.2 1.2M26.5 14l1 0.3" stroke={color} strokeWidth="2" strokeLinecap="round" />
        )}
      </svg>
    );
  }
  if (itemKey === 'fatigue') {
    const bars = Math.max(1, 5 - Math.floor((value - 1) * 0.65));
    return (
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true" className="shrink-0">
        <rect x="2" y="2" width="32" height="32" rx="10" fill={`${color}18`} />
        <rect x="8" y="12.5" width="17" height="11" rx="2.5" stroke={color} strokeWidth="2" />
        <rect x="26" y="15.5" width="2.5" height="5" rx="1" fill={color} />
        <rect x="10.5" y="15" width={Math.max(2, Math.round((bars / 5) * 12))} height="6" rx="1" fill={color} />
      </svg>
    );
  }
  if (itemKey === 'stress') {
    const lvl = value <= 2 ? 'great' : value <= 4 ? 'mid' : 'low';
    return <MoodFaceSvg level={lvl} size={34} />;
  }
  return (
    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="2" y="2" width="32" height="32" rx="10" fill={`${color}18`} />
      <path d="M11 24.5C13 18 15.5 12 19 12C22 12 23 16 25 24.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="19" cy="18" r={value >= 5 ? 3.5 : 2.2} fill={color} opacity={fillPct < 50 ? 0.9 : 0.45} />
    </svg>
  );
};

const TqrBatterySvg: React.FC<{ score: number }> = ({ score }) => {
  const pct = Math.max(4, Math.min(100, Math.round(((score - 6) / 14) * 100)));
  const color = score >= 17 ? '#34D399' : score >= 13 ? '#F3D27A' : '#FB7185';
  const fillW = Math.round((pct / 100) * 62);
  return (
    <svg width="86" height="44" viewBox="0 0 86 44" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="3" y="6" width="72" height="32" rx="8" stroke="rgba(255,255,255,0.28)" strokeWidth="2.2" fill="rgba(255,255,255,0.06)" />
      <rect x="77" y="15" width="6" height="14" rx="2.5" fill="rgba(255,255,255,0.35)" />
      <rect x="8" y="11" width={fillW} height="22" rx="4.5" fill={color} className="transition-all duration-200" />
      {/* Threshold marker at 13 (50% of 6-20) */}
      <line x1="39" y1="8" x2="39" y2="36" stroke="rgba(11,13,17,0.45)" strokeWidth="1.5" strokeDasharray="2 2" />
      <text x="39" y="26" textAnchor="middle" fill="#0B0D11" fontSize="11" fontWeight="800" fontFamily="monospace">
        {pct}%
      </text>
    </svg>
  );
};

const EffortGaugeSvg: React.FC<{ rpe: number }> = ({ rpe }) => {
  const angleDeg = -90 + (rpe / 10) * 180;
  const color = rpe <= 3 ? '#34D399' : rpe <= 6 ? '#FBBF24' : '#FB7185';
  return (
    <svg width="82" height="50" viewBox="0 0 84 50" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M10 42 A32 32 0 0 1 74 42" stroke="rgba(255,255,255,0.16)" strokeWidth="7" strokeLinecap="round" />
      <path
        d="M10 42 A32 32 0 0 1 74 42"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="101"
        strokeDashoffset={101 - (rpe / 10) * 101}
        className="transition-all duration-200"
      />
      <g transform={`translate(42, 42) rotate(${angleDeg})`}>
        <line x1="0" y1="0" x2="0" y2="-24" stroke="#F3D27A" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="0" cy="0" r="4" fill="#F3D27A" />
      </g>
    </svg>
  );
};

const BalanceScaleSvg: React.FC<{ stressAvg: number; recoveryAvg: number }> = ({
  stressAvg,
  recoveryAvg,
}) => {
  // Positive balance = recovery side slightly glowing & balanced; negative = stress pulls down
  const diff = Math.max(-3, Math.min(3, recoveryAvg - stressAvg));
  const tiltDeg = Math.round(diff * 5);
  const isGood = recoveryAvg >= stressAvg;
  return (
    <svg width="86" height="48" viewBox="0 0 86 48" fill="none" aria-hidden="true" className="shrink-0">
      <line x1="43" y1="14" x2="43" y2="41" stroke="rgba(255,255,255,0.35)" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="29" y1="41" x2="57" y2="41" stroke="rgba(255,255,255,0.35)" strokeWidth="2.4" strokeLinecap="round" />
      <g transform={`translate(43, 18) rotate(${tiltDeg})`}>
        <line x1="-28" y1="0" x2="28" y2="0" stroke="#F3D27A" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="-25" cy="7" r="6.5" fill="rgba(251,113,133,0.28)" stroke="#FB7185" strokeWidth="2" />
        <circle cx="25" cy="7" r="6.5" fill="rgba(52,211,153,0.28)" stroke="#34D399" strokeWidth="2" />
      </g>
      <circle cx="43" cy="18" r="3.2" fill={isGood ? '#34D399' : '#FBBF24'} />
    </svg>
  );
};

export const MedicalTestSheet: React.FC<MedicalTestSheetProps> = ({
  instrument,
  dateIso,
  playerName,
  existingEntry = null,
  readOnly = false,
  onClose,
  onSubmit,
}) => {
  const meta = MEDICAL_INSTRUMENTS.find((m) => m.key === instrument)!;
  const kidHead = KID_HEADERS[instrument];

  const existingHooper =
    instrument === 'hooper' && existingEntry && 'sleep' in existingEntry ? existingEntry : null;
  const existingTqr =
    instrument === 'tqr' && existingEntry && 'score' in existingEntry ? existingEntry : null;
  const existingSrpe =
    instrument === 'srpe' && existingEntry && 'rpe' in existingEntry ? existingEntry : null;
  const existingRestq =
    instrument === 'restq36' && existingEntry && 'stVals' in existingEntry ? existingEntry : null;

  // Hooper state
  const [hooper, setHooper] = useState({
    sleep: existingHooper?.sleep ?? 2,
    fatigue: existingHooper?.fatigue ?? 2,
    stress: existingHooper?.stress ?? 2,
    doms: existingHooper?.doms ?? 2,
  });

  // TQR state
  const [tqrScore, setTqrScore] = useState(existingTqr?.score ?? 15);

  // s-RPE state
  const [rpe, setRpe] = useState(existingSrpe?.rpe ?? 5);
  const [minutes, setMinutes] = useState(existingSrpe?.minutes ?? 75);

  // RESTQ-36 state
  const [restqTab, setRestqTab] = useState<'stress' | 'recovery'>('stress');
  const [stVals, setStVals] = useState<number[]>(
    existingRestq?.stVals?.length === 6 ? existingRestq.stVals : [1, 1, 1, 1, 2, 1]
  );
  const [rcVals, setRcVals] = useState<number[]>(
    existingRestq?.rcVals?.length === 6 ? existingRestq.rcVals : [4, 4, 4, 5, 4, 4]
  );

  const hooperTotal = hooper.sleep + hooper.fatigue + hooper.stress + hooper.doms;
  const srpeUa = Math.round(rpe * minutes);
  const stressAvg = Number((stVals.reduce((a, b) => a + b, 0) / stVals.length).toFixed(2));
  const recoveryAvg = Number((rcVals.reduce((a, b) => a + b, 0) / rcVals.length).toFixed(2));
  const restqBalance = Number((recoveryAvg - stressAvg).toFixed(2));

  const hooperMood: 'great' | 'mid' | 'low' =
    hooperTotal >= 18 ? 'low' : hooperTotal >= 13 ? 'mid' : 'great';

  const activeBorg = BORG_OPTIONS.find((b) => b.val === rpe) || BORG_OPTIONS[5];
  const activeTqr = ALL_TQR_ITEMS.find((t) => t.val === tqrScore) || ALL_TQR_ITEMS[9];

  const handleConfirm = () => {
    if (readOnly) return;
    if (instrument === 'hooper') {
      onSubmit({
        instrument: 'hooper',
        date: dateIso,
        sleep: hooper.sleep,
        fatigue: hooper.fatigue,
        stress: hooper.stress,
        doms: hooper.doms,
        total: hooperTotal,
      });
      return;
    }
    if (instrument === 'tqr') {
      onSubmit({ instrument: 'tqr', date: dateIso, score: tqrScore });
      return;
    }
    if (instrument === 'srpe') {
      onSubmit({ instrument: 'srpe', date: dateIso, rpe, minutes, ua: srpeUa });
      return;
    }
    onSubmit({
      instrument: 'restq36',
      date: dateIso,
      stVals,
      rcVals,
      stressAvg,
      recoveryAvg,
      balance: restqBalance,
    });
  };

  return (
    <div
      className="absolute inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] flex flex-col justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={meta.name}
    >
      <div className="flex-1" onClick={onClose} aria-hidden="true" />
      <div className="bg-white rounded-t-3xl max-h-[92%] flex flex-col shadow-2xl border-t border-slate-200 overflow-hidden">
        {/* Grab handle & Friendly Header */}
        <div className="px-4 pt-2.5 pb-3 border-b border-slate-100 shrink-0">
          <div className="w-10 h-1 rounded-full bg-slate-300 mx-auto mb-2.5" />
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-[#9A6B16]">
                {meta.name} · {formatShortDateEs(dateIso)} · {playerName}
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 leading-tight mt-0.5">
                {kidHead.title}
              </h3>
              <p className="text-xs text-slate-600 mt-1 leading-snug">{kidHead.intro}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar cuestionario"
              className="min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Questionnaire Body */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {readOnly && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-300/80 p-3 flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <div className="text-xs font-bold text-emerald-900">
                  Test enviado · Solo lectura (no modificable)
                </div>
                <p className="text-[11px] text-emerald-800/90 leading-snug mt-0.5">
                  Estas son tus respuestas registradas
                  {existingEntry?.time ? ` a las ${existingEntry.time}` : ''}. Una vez enviado el test ya no puede cambiarse.
                </p>
              </div>
            </div>
          )}

          {/* ================= HOOPER ================= */}
          {instrument === 'hooper' && (
            <>
              <div className="rounded-2xl bg-[#0B0D11] text-white p-3.5 flex items-center gap-3.5">
                <MoodFaceSvg level={hooperMood} size={48} />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-slate-400">Tu estado de hoy</div>
                  <div
                    className={`text-sm font-bold leading-snug mt-0.5 ${
                      hooperMood === 'low'
                        ? 'text-rose-300'
                        : hooperMood === 'mid'
                          ? 'text-amber-300'
                          : 'text-emerald-300'
                    }`}
                  >
                    {hooperMood === 'low'
                      ? 'Muy cansado o con dolor · le avisamos al profe'
                      : hooperMood === 'mid'
                        ? 'Un poco cansado · te vamos a cuidar hoy'
                        : '¡Súper bien! Listo para entrenar'}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono text-2xl font-bold text-[#F3D27A] tabular-nums leading-none">
                    {hooperTotal}
                  </div>
                  <div className="font-mono text-[10px] text-slate-400 mt-0.5">de 28</div>
                </div>
              </div>

              <div className="space-y-4">
                {HOOPER_ITEMS.map((item, idx) => {
                  const current = hooper[item.key];
                  const word = item.words[current];
                  const toneText =
                    current <= 2 ? 'text-emerald-700' : current <= 4 ? 'text-amber-700' : 'text-rose-700';

                  return (
                    <div
                      key={item.key}
                      className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-2.5"
                    >
                      <div className="flex items-start gap-2.5">
                        <HooperItemGraphic itemKey={item.key} value={current} />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-medium text-slate-500">
                              Pregunta {idx + 1} de 4 · {item.sciLabel}
                            </span>
                            <span className={`text-xs font-bold tabular-nums shrink-0 ${toneText}`}>
                              {current} · {word}
                            </span>
                          </div>
                          <h4 className="text-sm font-bold text-slate-900 mt-0.5">{item.kidTitle}</h4>
                          <p className="text-xs text-slate-600 leading-snug mt-0.5">{item.help}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-7 gap-1">
                        {[1, 2, 3, 4, 5, 6, 7].map((n) => {
                          const selected = current === n;
                          const zoneIdle =
                            n <= 2
                              ? 'bg-emerald-50/70 text-emerald-900 border-emerald-200/80'
                              : n <= 4
                                ? 'bg-amber-50/70 text-amber-900 border-amber-200/80'
                                : 'bg-rose-50/70 text-rose-900 border-rose-200/80';
                          const zoneActive =
                            n <= 2
                              ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm scale-[1.03]'
                              : n <= 4
                                ? 'bg-amber-500 text-slate-950 border-amber-600 shadow-sm scale-[1.03]'
                                : 'bg-rose-600 text-white border-rose-700 shadow-sm scale-[1.03]';
                          return (
                            <button
                              key={n}
                              type="button"
                              disabled={readOnly}
                              onClick={() => !readOnly && setHooper((prev) => ({ ...prev, [item.key]: n }))}
                              className={`min-h-[44px] rounded-xl font-mono text-sm font-bold transition-all border ${
                                selected ? zoneActive : zoneIdle
                              } ${readOnly && !selected ? 'opacity-45 cursor-default' : ''}`}
                            >
                              {n}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between text-[11px] font-medium">
                        <span className="text-emerald-700">{item.low}</span>
                        <span className="text-rose-700">{item.high}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* ================= TQR ================= */}
          {instrument === 'tqr' && (
            <>
              <div className="rounded-2xl bg-[#0B0D11] text-white p-3.5 flex items-center gap-3.5">
                <TqrBatterySvg score={tqrScore} />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-slate-400">
                    Batería de recuperación · Nivel {tqrScore}/20
                  </div>
                  <div
                    className={`text-sm font-bold leading-snug mt-0.5 ${
                      tqrScore >= 17
                        ? 'text-emerald-300'
                        : tqrScore >= 13
                          ? 'text-[#F3D27A]'
                          : 'text-rose-300'
                    }`}
                  >
                    {activeTqr.desc}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {TQR_ZONES.map((zone) => {
                  const titleColor =
                    zone.tone === 'rose'
                      ? 'text-rose-700'
                      : zone.tone === 'emerald'
                        ? 'text-emerald-700'
                        : 'text-[#9A6B16]';
                  const idleCls =
                    zone.tone === 'rose'
                      ? 'bg-rose-50/60 border-rose-200 text-rose-900 hover:bg-rose-100/70'
                      : zone.tone === 'emerald'
                        ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900 hover:bg-emerald-100/70'
                        : 'bg-amber-50/70 border-amber-200 text-amber-950 hover:bg-amber-100/80';
                  const activeCls =
                    zone.tone === 'rose'
                      ? 'bg-rose-600 border-rose-700 text-white shadow-sm'
                      : zone.tone === 'emerald'
                        ? 'bg-emerald-600 border-emerald-700 text-white shadow-sm'
                        : 'bg-[#0B0D11] border-[#0B0D11] text-[#F3D27A] shadow-sm';

                  return (
                    <div
                      key={zone.id}
                      className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2"
                    >
                      <div>
                        <div className={`text-xs font-bold ${titleColor}`}>{zone.title}</div>
                        <div className="text-[11px] text-slate-500">{zone.hint}</div>
                      </div>
                      <div className="grid grid-cols-4 gap-1.5">
                        {zone.items.map((item) => {
                          const selected = tqrScore === item.val;
                          return (
                            <button
                              key={item.val}
                              type="button"
                              disabled={readOnly}
                              onClick={() => !readOnly && setTqrScore(item.val)}
                              className={`min-h-[52px] rounded-xl px-1 py-1.5 flex flex-col items-center justify-center border transition-all ${
                                selected ? activeCls : idleCls
                              } ${readOnly && !selected ? 'opacity-45 cursor-default' : ''}`}
                            >
                              <span className="font-mono text-base font-bold tabular-nums leading-none">
                                {item.val}
                              </span>
                              <span className="text-[10px] font-medium mt-1 truncate max-w-full opacity-90">
                                {item.short}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* ================= s-RPE ================= */}
          {instrument === 'srpe' && (
            <>
              <div className="rounded-2xl bg-[#0B0D11] text-white p-3.5 flex items-center gap-3.5">
                <EffortGaugeSvg rpe={rpe} />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-slate-400">
                    Esfuerzo {rpe}/10 · {minutes} minutos
                  </div>
                  <div className="text-sm font-bold text-white leading-snug mt-0.5">
                    {activeBorg.label} — {activeBorg.kidHelp}
                  </div>
                  <div className="font-mono text-xs text-[#F3D27A] tabular-nums mt-0.5">
                    Carga total: {srpeUa} UA
                  </div>
                </div>
              </div>

              {/* Step 1: Minutes */}
              <div className="rounded-2xl border border-slate-200 bg-white p-3.5 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-slate-900">
                      1. ¿Cuántos minutos entrenaste o jugaste?
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Cuenta desde el calentamiento hasta que terminó la práctica.
                    </p>
                  </div>
                  <span className="font-mono text-base font-bold text-[#9A6B16] tabular-nums shrink-0">
                    {minutes} min
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={readOnly}
                    onClick={() => !readOnly && setMinutes((m) => Math.max(15, m - 5))}
                    aria-label="Restar 5 minutos"
                    className={`min-w-[44px] min-h-[44px] rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-700 ${
                      readOnly ? 'opacity-40 cursor-default' : 'hover:bg-slate-100'
                    }`}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <div className="flex-1 grid grid-cols-4 gap-1">
                    {[45, 60, 75, 90].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        disabled={readOnly}
                        onClick={() => !readOnly && setMinutes(preset)}
                        className={`min-h-[44px] rounded-xl font-mono text-xs font-bold border transition-colors ${
                          minutes === preset
                            ? 'bg-[#0B0D11] text-[#F3D27A] border-[#0B0D11]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        } ${readOnly && minutes !== preset ? 'opacity-45 cursor-default' : ''}`}
                      >
                        {preset}&apos;
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    disabled={readOnly}
                    onClick={() => !readOnly && setMinutes((m) => Math.min(180, m + 5))}
                    aria-label="Sumar 5 minutos"
                    className={`min-w-[44px] min-h-[44px] rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-700 ${
                      readOnly ? 'opacity-40 cursor-default' : 'hover:bg-slate-100'
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Step 2: Borg CR-10 */}
              <div className="space-y-2">
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    2. ¿Qué tan duro se sintió el entreno? (0 a 10)
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Elige la frase que mejor describe cómo terminaste.
                  </p>
                </div>
                <div className="space-y-1.5">
                  {BORG_OPTIONS.map((opt) => {
                    const selected = rpe === opt.val;
                    const barPct = Math.max(8, opt.val * 10);
                    return (
                      <button
                        key={opt.val}
                        type="button"
                        disabled={readOnly}
                        onClick={() => !readOnly && setRpe(opt.val)}
                        className={`w-full min-h-[48px] px-3 py-2 rounded-xl flex items-center gap-3 border transition-all text-left ${
                          selected
                            ? 'bg-[#0B0D11] text-white border-[#0B0D11] shadow-sm'
                            : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
                        } ${readOnly && !selected ? 'opacity-45 cursor-default' : ''}`}
                      >
                        <span
                          className={`w-8 h-8 rounded-lg font-mono text-sm font-bold flex items-center justify-center shrink-0 tabular-nums ${
                            selected ? 'bg-[#F3D27A] text-[#0B0D11]' : 'bg-slate-100 text-slate-800'
                          }`}
                        >
                          {opt.val}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold truncate">{opt.label}</span>
                            <span
                              className={`text-[11px] truncate ${
                                selected ? 'text-slate-300' : 'text-slate-500'
                              }`}
                            >
                              {opt.kidHelp}
                            </span>
                          </div>
                          <div className="h-1.5 rounded-full bg-slate-200/40 overflow-hidden mt-1.5">
                            <div
                              className="h-full rounded-full transition-all"
                              style={{ width: `${barPct}%`, backgroundColor: opt.barColor }}
                            />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* ================= RESTQ-36 ================= */}
          {instrument === 'restq36' && (
            <>
              <div className="rounded-2xl bg-[#0B0D11] text-white p-3.5 flex items-center gap-3">
                <BalanceScaleSvg stressAvg={stressAvg} recoveryAvg={recoveryAvg} />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-slate-400">Balanza de tu semana</div>
                  <div
                    className={`text-sm font-bold leading-snug mt-0.5 ${
                      restqBalance >= 1
                        ? 'text-emerald-300'
                        : restqBalance >= 0
                          ? 'text-[#F3D27A]'
                          : 'text-rose-300'
                    }`}
                  >
                    {restqBalance >= 1
                      ? '¡Muy buen equilibrio!'
                      : restqBalance >= 0
                        ? 'Equilibrado · sigue descansando bien'
                        : 'Semana pesada · bueno avisarle al profe'}
                  </div>
                  <div className="font-mono text-[11px] text-slate-300 tabular-nums mt-0.5">
                    Desgaste {stressAvg.toFixed(1)} · Recarga {recoveryAvg.toFixed(1)} · Bal.{' '}
                    {restqBalance >= 0 ? '+' : ''}
                    {restqBalance.toFixed(1)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setRestqTab('stress')}
                  className={`min-h-[44px] rounded-lg text-xs font-bold transition-colors ${
                    restqTab === 'stress'
                      ? 'bg-[#0B0D11] text-[#F3D27A]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  1. Desgaste y presión (6)
                </button>
                <button
                  type="button"
                  onClick={() => setRestqTab('recovery')}
                  className={`min-h-[44px] rounded-lg text-xs font-bold transition-colors ${
                    restqTab === 'recovery'
                      ? 'bg-[#0B0D11] text-[#F3D27A]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  2. Cosas buenas (6)
                </button>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 flex items-center gap-2 text-[11px] text-slate-600">
                <HelpCircle className="w-4 h-4 text-[#C58F24] shrink-0" />
                <span>
                  Marca cuántas veces te pasó en los <strong>últimos 3 días</strong>: 0 = Nunca, 3 = A veces, 6 = Siempre.
                </span>
              </div>

              <div className="space-y-3">
                {(restqTab === 'stress' ? RESTQ_KID_STRESS : RESTQ_KID_RECOVERY).map((item, idx) => {
                  const values = restqTab === 'stress' ? stVals : rcVals;
                  const current = values[idx];
                  const isStress = restqTab === 'stress';
                  const activeBtnCls = isStress
                    ? current <= 2
                      ? 'bg-emerald-600 text-white border-emerald-700'
                      : current <= 4
                        ? 'bg-amber-500 text-slate-950 border-amber-600'
                        : 'bg-rose-600 text-white border-rose-700'
                    : current >= 4
                      ? 'bg-emerald-600 text-white border-emerald-700'
                      : current >= 2
                        ? 'bg-amber-500 text-slate-950 border-amber-600'
                        : 'bg-rose-600 text-white border-rose-700';

                  return (
                    <div
                      key={item.kidTitle}
                      className="rounded-2xl border border-slate-200 bg-white p-3 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-slate-900 leading-snug">
                            {idx + 1}. {item.kidTitle}
                          </h4>
                          <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                            {item.help}
                          </p>
                        </div>
                        <span className="text-[11px] font-bold text-[#9A6B16] shrink-0 tabular-nums">
                          {current} · {RESTQ_FREQ_WORDS[current]}
                        </span>
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                          <button
                            key={n}
                            type="button"
                            disabled={readOnly}
                            onClick={() => {
                              if (readOnly) return;
                              if (isStress) {
                                setStVals((prev) => prev.map((v, i) => (i === idx ? n : v)));
                              } else {
                                setRcVals((prev) => prev.map((v, i) => (i === idx ? n : v)));
                              }
                            }}
                            className={`min-h-[44px] rounded-xl font-mono text-xs font-bold border transition-colors ${
                              current === n
                                ? activeBtnCls
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                            } ${readOnly && current !== n ? 'opacity-45 cursor-default' : ''}`}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                      <div className="flex justify-between text-[10px] text-slate-400">
                        <span>0 · Nunca</span>
                        <span>3 · A veces</span>
                        <span>6 · Siempre</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {restqTab === 'stress' && (
                <button
                  type="button"
                  onClick={() => setRestqTab('recovery')}
                  className="w-full min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold flex items-center justify-center gap-1.5 border border-slate-200 transition-colors"
                >
                  <span>Seguir con Parte 2: Cosas buenas</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </>
          )}
        </div>

        {/* Sticky Bottom CTA */}
        <div className="p-4 border-t border-slate-100 bg-white shrink-0 space-y-1.5">
          {readOnly ? (
            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[48px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-display text-sm font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <Lock className="w-4 h-4 text-emerald-700" />
              <span>Cerrar (test enviado — no modificable)</span>
            </button>
          ) : (
            <>
              <p className="text-[11px] text-center text-slate-500">
                Al enviar, tus respuestas quedan fijas y no podrás modificarlas.
              </p>
              <button
                type="button"
                onClick={handleConfirm}
                className="w-full min-h-[48px] rounded-xl bg-[#0B0D11] hover:bg-slate-800 text-[#F3D27A] font-display text-sm font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Enviar mis respuestas al Profe</span>
                <Check className="w-4 h-4 opacity-70" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
