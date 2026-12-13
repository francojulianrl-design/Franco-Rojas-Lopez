import React, { useState } from 'react';
import { Check, Minus, Plus, Send, X } from 'lucide-react';
import {
  MEDICAL_INSTRUMENTS,
  MedicalInstrumentKey,
  RESTQ_SCALES,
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
  onClose: () => void;
  onSubmit: (payload: MedicalSubmissionPayload) => void;
}

const HOOPER_ITEMS = [
  { key: 'sleep', label: 'Calidad de Sueño', low: '1 Muy bueno', high: '7 Muy malo' },
  { key: 'fatigue', label: 'Nivel de Fatiga', low: '1 Nada fatigado', high: '7 Muy fatigado' },
  { key: 'stress', label: 'Nivel de Estrés', low: '1 Muy relajado', high: '7 Muy estresado' },
  { key: 'doms', label: 'Dolor Muscular (DOMS)', low: '1 Sin dolor', high: '7 Dolor intenso' },
] as const;

const TQR_VALUES = [
  { val: 6, desc: 'Sin recuperación' },
  { val: 7, desc: 'Muy, muy pobre' },
  { val: 8, desc: 'Muy pobre' },
  { val: 9, desc: 'Pobre' },
  { val: 10, desc: 'Bastante pobre' },
  { val: 11, desc: 'Algo pobre' },
  { val: 12, desc: 'Ligeramente baja' },
  { val: 13, desc: 'Razonable (umbral)' },
  { val: 14, desc: 'Aceptable' },
  { val: 15, desc: 'Buena recuperación' },
  { val: 16, desc: 'Bastante buena' },
  { val: 17, desc: 'Muy buena' },
  { val: 18, desc: 'Excelente' },
  { val: 19, desc: 'Muy, muy buena' },
  { val: 20, desc: 'Recuperación total' },
];

const BORG_OPTIONS = [
  { val: 0, label: 'Reposo' },
  { val: 1, label: 'Muy suave' },
  { val: 2, label: 'Suave' },
  { val: 3, label: 'Moderado' },
  { val: 4, label: 'Algo duro' },
  { val: 5, label: 'Duro' },
  { val: 6, label: 'Duro +' },
  { val: 7, label: 'Muy duro' },
  { val: 8, label: 'Muy duro +' },
  { val: 9, label: 'Casi máximo' },
  { val: 10, label: 'Máximo' },
];

export const MedicalTestSheet: React.FC<MedicalTestSheetProps> = ({
  instrument,
  dateIso,
  playerName,
  onClose,
  onSubmit,
}) => {
  const meta = MEDICAL_INSTRUMENTS.find((m) => m.key === instrument)!;

  // Hooper state
  const [hooper, setHooper] = useState({ sleep: 2, fatigue: 2, stress: 2, doms: 3 });

  // TQR state
  const [tqrScore, setTqrScore] = useState(16);

  // s-RPE state
  const [rpe, setRpe] = useState(6);
  const [minutes, setMinutes] = useState(75);

  // RESTQ-36 state
  const [restqTab, setRestqTab] = useState<'stress' | 'recovery'>('stress');
  const [stVals, setStVals] = useState<number[]>([2, 1, 1, 2, 2, 1]);
  const [rcVals, setRcVals] = useState<number[]>([4, 4, 4, 5, 4, 4]);

  const hooperTotal = hooper.sleep + hooper.fatigue + hooper.stress + hooper.doms;
  const srpeUa = Math.round(rpe * minutes);
  const stressAvg = Number((stVals.reduce((a, b) => a + b, 0) / stVals.length).toFixed(2));
  const recoveryAvg = Number((rcVals.reduce((a, b) => a + b, 0) / rcVals.length).toFixed(2));
  const restqBalance = Number((recoveryAvg - stressAvg).toFixed(2));

  const handleConfirm = () => {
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
      <div
        className="flex-1"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="bg-white rounded-t-3xl max-h-[88%] flex flex-col shadow-2xl border-t border-slate-200 overflow-hidden">
        {/* Grab handle & Sheet Header */}
        <div className="px-4 pt-2.5 pb-3 border-b border-slate-100 shrink-0">
          <div className="w-10 h-1 rounded-full bg-slate-300 mx-auto mb-2.5" />
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[11px] font-mono font-semibold text-[#9A6B16]">
                {formatShortDateEs(dateIso)} · {playerName}
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900 leading-tight mt-0.5">
                {meta.name}
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">{meta.ref}</p>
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
          {instrument === 'hooper' && (
            <>
              {/* Live Score Preview */}
              <div className="rounded-2xl bg-[#0B0D11] text-white p-3.5 flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    Puntaje Hooper
                  </div>
                  <div
                    className={`text-xs font-semibold mt-0.5 ${
                      hooperTotal >= 18
                        ? 'text-rose-300'
                        : hooperTotal >= 13
                          ? 'text-amber-300'
                          : 'text-emerald-300'
                    }`}
                  >
                    {hooperTotal >= 18
                      ? 'Alerta de fatiga · evaluar carga'
                      : hooperTotal >= 13
                        ? 'Precaución · vigilar fatiga'
                        : 'Bienestar óptimo para entrenar'}
                  </div>
                </div>
                <div className="font-mono text-2xl font-bold text-[#F3D27A] tabular-nums">
                  {hooperTotal}
                  <span className="text-xs text-slate-400">/28</span>
                </div>
              </div>

              {HOOPER_ITEMS.map((item) => {
                const current = hooper[item.key];
                return (
                  <div key={item.key} className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900">{item.label}</span>
                      <span className="font-mono font-bold text-[#9A6B16] tabular-nums">
                        {current} / 7
                      </span>
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                      {[1, 2, 3, 4, 5, 6, 7].map((n) => {
                        const selected = current === n;
                        return (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setHooper((prev) => ({ ...prev, [item.key]: n }))}
                            className={`min-h-[44px] rounded-xl font-mono text-sm font-bold transition-colors border ${
                              selected
                                ? 'bg-[#0B0D11] text-[#F3D27A] border-[#0B0D11]'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {n}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400">
                      <span>{item.low}</span>
                      <span>{item.high}</span>
                    </div>
                  </div>
                );
              })}
            </>
          )}

          {instrument === 'tqr' && (
            <>
              <div className="rounded-2xl bg-[#0B0D11] text-white p-3.5 flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    Escala TQR (6–20)
                  </div>
                  <div
                    className={`text-xs font-semibold mt-0.5 ${
                      tqrScore >= 13 ? 'text-emerald-300' : 'text-amber-300'
                    }`}
                  >
                    {TQR_VALUES.find((t) => t.val === tqrScore)?.desc} ·{' '}
                    {tqrScore >= 13 ? 'Adecuada' : 'Insuficiente'}
                  </div>
                </div>
                <div className="font-mono text-2xl font-bold text-[#F3D27A] tabular-nums">
                  {tqrScore}
                  <span className="text-xs text-slate-400">/20</span>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-1.5">
                {TQR_VALUES.map((item) => {
                  const selected = tqrScore === item.val;
                  return (
                    <button
                      key={item.val}
                      type="button"
                      onClick={() => setTqrScore(item.val)}
                      className={`min-h-[48px] rounded-xl flex flex-col items-center justify-center border transition-colors ${
                        selected
                          ? 'bg-[#0B0D11] text-[#F3D27A] border-[#0B0D11]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span className="font-mono text-sm font-bold tabular-nums">{item.val}</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-500 text-center">
                Valores iguales o superiores a <strong>13</strong> indican recuperación adecuada.
              </p>
            </>
          )}

          {instrument === 'srpe' && (
            <>
              <div className="rounded-2xl bg-[#0B0D11] text-white p-3.5 flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    Carga Interna (s-RPE)
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5 font-mono tabular-nums">
                    RPE {rpe} × {minutes} min
                  </div>
                </div>
                <div className="font-mono text-2xl font-bold text-[#F3D27A] tabular-nums">
                  {srpeUa} <span className="text-xs text-slate-400">UA</span>
                </div>
              </div>

              {/* Duration Stepper */}
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900">Duración de la sesión</span>
                  <span className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                    {minutes} min
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMinutes((m) => Math.max(15, m - 5))}
                    aria-label="Restar 5 minutos"
                    className="min-w-[44px] min-h-[44px] rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <div className="flex-1 grid grid-cols-4 gap-1">
                    {[45, 60, 75, 90].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setMinutes(preset)}
                        className={`min-h-[44px] rounded-xl font-mono text-xs font-bold border transition-colors ${
                          minutes === preset
                            ? 'bg-[#0B0D11] text-[#F3D27A] border-[#0B0D11]'
                            : 'bg-white text-slate-700 border-slate-200'
                        }`}
                      >
                        {preset}&apos;
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setMinutes((m) => Math.min(180, m + 5))}
                    aria-label="Sumar 5 minutos"
                    className="min-w-[44px] min-h-[44px] rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Borg CR-10 Selection */}
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-900">
                  Percepción de Esfuerzo (Borg CR-10)
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {BORG_OPTIONS.map((opt) => {
                    const selected = rpe === opt.val;
                    return (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setRpe(opt.val)}
                        className={`min-h-[44px] px-3 rounded-xl flex items-center justify-between border transition-colors text-left ${
                          selected
                            ? 'bg-[#0B0D11] text-[#F3D27A] border-[#0B0D11]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <span className="text-xs font-medium">{opt.label}</span>
                        <span className="font-mono text-sm font-bold tabular-nums">{opt.val}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {instrument === 'restq36' && (
            <>
              <div className="rounded-2xl bg-[#0B0D11] text-white p-3.5 grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="text-[10px] uppercase text-slate-400">Estrés</div>
                  <div className="font-mono text-lg font-bold text-amber-300 tabular-nums">
                    {stressAvg.toFixed(1)}
                  </div>
                </div>
                <div className="border-x border-white/10">
                  <div className="text-[10px] uppercase text-slate-400">Recup.</div>
                  <div className="font-mono text-lg font-bold text-emerald-300 tabular-nums">
                    {recoveryAvg.toFixed(1)}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase text-slate-400">Balance</div>
                  <div className="font-mono text-lg font-bold text-[#F3D27A] tabular-nums">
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
                      : 'text-slate-600'
                  }`}
                >
                  Estrés (6 escalas)
                </button>
                <button
                  type="button"
                  onClick={() => setRestqTab('recovery')}
                  className={`min-h-[44px] rounded-lg text-xs font-bold transition-colors ${
                    restqTab === 'recovery'
                      ? 'bg-[#0B0D11] text-[#F3D27A]'
                      : 'text-slate-600'
                  }`}
                >
                  Recuperación (6)
                </button>
              </div>

              <div className="space-y-3">
                {(restqTab === 'stress' ? RESTQ_SCALES.stress : RESTQ_SCALES.recovery).map(
                  (label, idx) => {
                    const values = restqTab === 'stress' ? stVals : rcVals;
                    const current = values[idx];
                    return (
                      <div key={label} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-800">{label}</span>
                          <span className="font-mono font-bold text-[#9A6B16] tabular-nums">
                            {current} / 6
                          </span>
                        </div>
                        <div className="grid grid-cols-7 gap-1">
                          {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                            <button
                              key={n}
                              type="button"
                              onClick={() => {
                                if (restqTab === 'stress') {
                                  setStVals((prev) => prev.map((v, i) => (i === idx ? n : v)));
                                } else {
                                  setRcVals((prev) => prev.map((v, i) => (i === idx ? n : v)));
                                }
                              }}
                              className={`min-h-[44px] rounded-xl font-mono text-xs font-bold border transition-colors ${
                                current === n
                                  ? 'bg-[#0B0D11] text-[#F3D27A] border-[#0B0D11]'
                                  : 'bg-slate-50 text-slate-700 border-slate-200'
                              }`}
                            >
                              {n}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>0 = Nunca</span>
                <span>6 = Siempre (últimos 3 días)</span>
              </div>
            </>
          )}
        </div>

        {/* Sticky Bottom CTA */}
        <div className="p-4 border-t border-slate-100 bg-white shrink-0">
          <button
            type="button"
            onClick={handleConfirm}
            className="w-full min-h-[48px] rounded-xl bg-[#0B0D11] hover:bg-slate-800 text-[#F3D27A] font-display text-sm font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <Send className="w-4 h-4" />
            <span>Enviar respuesta al Área Médica</span>
            <Check className="w-4 h-4 opacity-70" />
          </button>
        </div>
      </div>
    </div>
  );
};
