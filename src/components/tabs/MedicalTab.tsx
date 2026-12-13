import React from 'react';
import {
  Activity,
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  HeartPulse,
  ShieldAlert,
  Stethoscope,
  Timer,
} from 'lucide-react';
import {
  KinesioSession,
  MEDICAL_INSTRUMENTS,
  MedicalInstrumentKey,
  Player,
  ScheduledMedTest,
  ScheduledPhysicalTest,
  TODAY,
  formatShortDateEs,
  getDecemberDateStrip,
  getScheduledPhysicalTestsForDate,
  getScheduledTestsForDate,
  hasPlayerAnsweredTestOnDate,
} from '../../data/clubData';

interface MedicalTabProps {
  player: Player;
  scheduledMedTests: ScheduledMedTest[];
  scheduledPhysicalTests: ScheduledPhysicalTest[];
  groupRecoverySessions: KinesioSession[];
  selectedDate: string;
  onSelectDate: (iso: string) => void;
  onOpenTest: (instrument: MedicalInstrumentKey, dateIso: string) => void;
}

function getLatestSummary(player: Player, key: MedicalInstrumentKey): {
  value: string;
  interpretation: string;
  tone: 'good' | 'warn' | 'alert' | 'neutral';
  meta: string;
} {
  if (key === 'hooper') {
    const latest = player.medicalAssessments.hooper[player.medicalAssessments.hooper.length - 1];
    if (!latest) return { value: 'Sin registro', interpretation: 'Pendiente de completar', tone: 'neutral', meta: '' };
    const tone = latest.total >= 18 ? 'alert' : latest.total >= 13 ? 'warn' : 'good';
    const interpretation =
      latest.total >= 18
        ? 'Alerta de fatiga · avisar al staff'
        : latest.total >= 13
          ? 'Precaución · regular intensidad'
          : 'Estado óptimo de bienestar';
    return {
      value: `${latest.total} / 28`,
      interpretation,
      tone,
      meta: `${formatShortDateEs(latest.date)} · ${latest.time}`,
    };
  }
  if (key === 'tqr') {
    const latest = player.medicalAssessments.tqr[player.medicalAssessments.tqr.length - 1];
    if (!latest) return { value: 'Sin registro', interpretation: 'Pendiente de completar', tone: 'neutral', meta: '' };
    const tone = latest.score >= 13 ? 'good' : 'warn';
    return {
      value: `${latest.score} / 20`,
      interpretation: latest.score >= 13 ? 'Recuperación adecuada' : 'Recuperación insuficiente',
      tone,
      meta: `${formatShortDateEs(latest.date)} · ${latest.time}`,
    };
  }
  if (key === 'srpe') {
    const latest = player.medicalAssessments.srpe[player.medicalAssessments.srpe.length - 1];
    if (!latest) return { value: 'Sin registro', interpretation: 'Registrar 20 min post-sesión', tone: 'neutral', meta: '' };
    const tone = latest.ua >= 600 ? 'warn' : 'good';
    return {
      value: `${latest.ua} UA`,
      interpretation: `RPE ${latest.rpe} × ${latest.minutes} min`,
      tone,
      meta: `${formatShortDateEs(latest.date)} · ${latest.time}`,
    };
  }
  const latest = player.medicalAssessments.restq36[player.medicalAssessments.restq36.length - 1];
  if (!latest) return { value: 'Sin registro', interpretation: 'Control semanal / quincenal', tone: 'neutral', meta: '' };
  const tone = latest.balance >= 1 ? 'good' : latest.balance >= 0 ? 'warn' : 'alert';
  return {
    value: `Bal. ${latest.balance >= 0 ? '+' : ''}${latest.balance.toFixed(1)}`,
    interpretation: `Estrés ${latest.stressAvg.toFixed(1)} · Recup. ${latest.recoveryAvg.toFixed(1)}`,
    tone,
    meta: `${formatShortDateEs(latest.date)} · ${latest.time}`,
  };
}

export const MedicalTab: React.FC<MedicalTabProps> = ({
  player,
  scheduledMedTests,
  scheduledPhysicalTests,
  groupRecoverySessions,
  selectedDate,
  onSelectDate,
  onOpenTest,
}) => {
  const days = getDecemberDateStrip();
  const scheduledForDate = getScheduledTestsForDate(scheduledMedTests, selectedDate, player.id);
  const scheduledKeys = new Set(scheduledForDate.map((s) => s.instrument));

  const answeredCount = MEDICAL_INSTRUMENTS.filter((inst) =>
    hasPlayerAnsweredTestOnDate(player, inst.key, selectedDate)
  ).length;
  const totalScheduled = Math.max(scheduledForDate.length, 1);
  const answeredScheduled = scheduledForDate.filter((s) =>
    hasPlayerAnsweredTestOnDate(player, s.instrument, selectedDate)
  ).length;

  const progressPct = Math.round((answeredScheduled / totalScheduled) * 100);
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progressPct / 100) * circumference;

  const physScheduledForDay = getScheduledPhysicalTestsForDate(
    scheduledPhysicalTests,
    selectedDate,
    player.id
  );

  const kinesioForDay = [
    ...player.kinesioSessions.filter((k) => k.date === selectedDate),
    ...groupRecoverySessions.filter((k) => k.date === selectedDate),
  ];

  const latestPhysical = player.physicalTests[0];
  const isOptimal = player.clinicalStatus === 'Óptimo';

  return (
    <div className="space-y-4 pb-6">
      {/* Daily Readiness Ring Hero */}
      <section className="rounded-2xl bg-[#0B0D11] text-white p-4">
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 64 64" className="w-16 h-16 -rotate-90" aria-hidden="true">
              <circle
                cx="32"
                cy="32"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="5"
              />
              <circle
                cx="32"
                cy="32"
                r={radius}
                fill="none"
                stroke={progressPct === 100 ? '#34D399' : '#F3D27A'}
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-all duration-300"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono text-sm font-bold text-white tabular-nums leading-none">
                {answeredScheduled}/{scheduledForDate.length}
              </span>
              <span className="text-[8px] uppercase tracking-wider text-slate-400 mt-0.5">
                Tests
              </span>
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F3D27A]">
              <HeartPulse className="w-3.5 h-3.5" />
              Área Médica y Bienestar
            </div>
            <h2 className="font-display text-base font-bold text-white mt-0.5">
              {answeredScheduled === scheduledForDate.length && scheduledForDate.length > 0
                ? 'Controles del día al día'
                : `Tienes ${scheduledForDate.length - answeredScheduled} test(s) pendiente(s)`}
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Estado clínico:{' '}
              <span
                className={
                  isOptimal
                    ? 'text-emerald-300 font-semibold'
                    : player.clinicalStatus === 'Lesión'
                      ? 'text-rose-300 font-semibold'
                      : 'text-amber-300 font-semibold'
                }
              >
                {player.clinicalStatus}
              </span>{' '}
              · {answeredCount}/4 registrados
            </p>
          </div>
        </div>

        {/* Active Clinical Alert / Injury Prognosis */}
        {!isOptimal && player.injuryData.diagnosis && (
          <div className="mt-3.5 pt-3 border-t border-white/10 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="flex items-center gap-1.5 font-semibold text-amber-300">
                {player.clinicalStatus === 'Lesión' ? (
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                ) : (
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                )}
                {player.injuryData.diagnosis}
              </span>
              <span className="font-mono text-[11px] text-slate-300 shrink-0">
                Alta est. {formatShortDateEs(player.injuryData.returnDate)}
              </span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">{player.injuryData.notes}</p>
          </div>
        )}
      </section>

      {/* Medical Date Scroller */}
      <section className="space-y-2">
        <div className="flex items-center justify-between px-0.5">
          <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#C58F24]" />
            Fecha de Respuesta
          </span>
          <span className="text-[11px] font-mono text-slate-500">
            {formatShortDateEs(selectedDate)}
          </span>
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {days.map((d) => {
            const active = d.iso === selectedDate;
            const isToday = d.iso === TODAY;
            const req = getScheduledTestsForDate(scheduledMedTests, d.iso, player.id);
            const done = req.filter((t) => hasPlayerAnsweredTestOnDate(player, t.instrument, d.iso)).length;
            const allDone = req.length > 0 && done === req.length;

            return (
              <button
                key={d.iso}
                type="button"
                onClick={() => onSelectDate(d.iso)}
                className={`min-w-[54px] min-h-[60px] rounded-xl px-2 py-2 flex flex-col items-center justify-between border transition-colors shrink-0 ${
                  active
                    ? 'bg-[#0B0D11] text-white border-[#0B0D11]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                <span
                  className={`text-[10px] font-semibold uppercase ${
                    active ? 'text-[#F3D27A]' : isToday ? 'text-[#C58F24]' : 'text-slate-400'
                  }`}
                >
                  {isToday ? 'Hoy' : d.dayName}
                </span>
                <span className="font-mono text-sm font-bold tabular-nums">{d.dayNum}</span>
                <span
                  className={`text-[9px] font-mono font-bold tabular-nums ${
                    allDone
                      ? active
                        ? 'text-emerald-300'
                        : 'text-emerald-600'
                      : active
                        ? 'text-slate-300'
                        : 'text-slate-400'
                  }`}
                >
                  {done}/{req.length}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive Medical Questionnaires (ONLY interactive write section) */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-0.5">
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 tracking-tight">
              Cuestionarios Médicos
            </h3>
            <p className="text-[11px] text-slate-500">
              Acceso directo · tus respuestas llegan al Kinesiólogo
            </p>
          </div>
          <ClipboardCheck className="w-4 h-4 text-[#C58F24]" />
        </div>

        <div className="space-y-2.5">
          {MEDICAL_INSTRUMENTS.map((inst) => {
            const answeredOnDate = hasPlayerAnsweredTestOnDate(player, inst.key, selectedDate);
            const isScheduledToday = scheduledKeys.has(inst.key);
            const summary = getLatestSummary(player, inst.key);
            const toneColor =
              summary.tone === 'good'
                ? 'text-emerald-700'
                : summary.tone === 'warn'
                  ? 'text-amber-700'
                  : summary.tone === 'alert'
                    ? 'text-rose-700'
                    : 'text-slate-500';

            return (
              <article
                key={inst.key}
                className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                      {answeredOnDate ? (
                        <span className="flex items-center gap-1 text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          Respondido ({formatShortDateEs(selectedDate)})
                        </span>
                      ) : isScheduledToday ? (
                        <span className="flex items-center gap-1 text-amber-700">
                          <Clock className="w-3.5 h-3.5 shrink-0" />
                          Programado · Pendiente
                        </span>
                      ) : (
                        <span className="text-slate-500">Disponible bajo demanda</span>
                      )}
                    </div>
                    <h4 className="font-display text-base font-bold text-slate-900 mt-0.5">
                      {inst.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">{inst.measures}</p>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                      {summary.value}
                    </div>
                    <div className={`text-[10px] font-medium ${toneColor}`}>
                      {summary.meta || inst.when}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <div className="min-w-0">
                    <div className={`text-xs font-medium truncate ${toneColor}`}>
                      {summary.interpretation}
                    </div>
                    <div className="text-[10px] text-slate-400">{inst.scale}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenTest(inst.key, selectedDate)}
                    className={`min-h-[44px] px-4 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                      answeredOnDate
                        ? 'bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-200'
                        : 'bg-[#0B0D11] text-[#F3D27A] hover:bg-slate-800'
                    }`}
                  >
                    {answeredOnDate ? 'Actualizar' : 'Responder'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Scheduled Physical Tests on Selected Date */}
      {physScheduledForDay.length > 0 && (
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
            <Timer className="w-4 h-4 text-[#C58F24]" />
            Evaluaciones Físicas del Día
          </div>
          {physScheduledForDay.map((pt) => (
            <div
              key={pt.id}
              className="rounded-xl bg-slate-50 border border-slate-200/70 p-3 space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900">{pt.testName}</span>
                <span className="font-mono text-[11px] text-[#9A6B16]">{pt.time}</span>
              </div>
              <p className="text-[11px] text-slate-600">{pt.notes}</p>
              <div className="text-[10px] text-slate-500">Evaluador: {pt.evaluator}</div>
            </div>
          ))}
        </section>
      )}

      {/* Kinesiología / Recovery Sessions */}
      {kinesioForDay.length > 0 && (
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
              <Stethoscope className="w-4 h-4 text-[#C58F24]" />
              Kinesiología y Recuperación
            </div>
            <span className="text-[11px] font-mono text-slate-500">
              {formatShortDateEs(selectedDate)}
            </span>
          </div>

          {kinesioForDay.map((ks) => (
            <div
              key={ks.id}
              className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 space-y-2.5"
            >
              <div>
                <div className="text-[11px] font-semibold text-[#9A6B16]">
                  {ks.phase} · {ks.turn}
                </div>
                <div className="text-xs font-bold text-slate-900 mt-0.5">{ks.title}</div>
                <div className="text-[11px] text-slate-500">{ks.kinesiologist}</div>
              </div>

              {/* Visual EVA Pain Pre -> Post comparison */}
              <div className="rounded-lg bg-white border border-slate-200 p-2.5">
                <div className="flex items-center justify-between text-[11px] text-slate-600 mb-1.5">
                  <span>Dolor percibido (EVA 0–10)</span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">
                    Pre {ks.painPre} → Post {ks.painPost}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-amber-500 rounded-full"
                        style={{ width: `${ks.painPre * 10}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-emerald-600 rounded-full"
                        style={{ width: `${ks.painPost * 10}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <ul className="space-y-1.5">
                {ks.activities.map((act, i) => (
                  <li key={i} className="text-xs text-slate-700 flex items-start justify-between gap-2">
                    <span className="min-w-0">
                      <span className="font-semibold text-slate-900">{act.exercise}</span>
                      <span className="block text-[11px] text-slate-500">{act.description}</span>
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-slate-700 shrink-0">
                      {act.measureValue}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* Physical Benchmarks (Read-Only) */}
      {latestPhysical && (
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900">
                Última Batería Física
              </h3>
              <p className="text-[11px] text-slate-500">
                {formatShortDateEs(latestPhysical.date)} · {latestPhysical.evaluator}
              </p>
            </div>
            <Activity className="w-4 h-4 text-slate-400" />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5 text-center">
              <div className="text-[10px] text-slate-500 uppercase">30m Sprint</div>
              <div className="font-mono text-sm font-bold text-slate-900 tabular-nums mt-0.5">
                {latestPhysical.sprint30}s
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5 text-center">
              <div className="text-[10px] text-slate-500 uppercase">Yo-Yo IR1</div>
              <div className="font-mono text-sm font-bold text-slate-900 tabular-nums mt-0.5">
                {latestPhysical.yoyo}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5 text-center">
              <div className="text-[10px] text-slate-500 uppercase">Salto CMJ</div>
              <div className="font-mono text-sm font-bold text-slate-900 tabular-nums mt-0.5">
                {latestPhysical.cmj} cm
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5 text-center">
              <div className="text-[10px] text-slate-500 uppercase">Agilidad</div>
              <div className="font-mono text-sm font-bold text-slate-900 tabular-nums mt-0.5">
                {latestPhysical.agility}s
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5 text-center">
              <div className="text-[10px] text-slate-500 uppercase">% Grasa</div>
              <div className="font-mono text-sm font-bold text-slate-900 tabular-nums mt-0.5">
                {latestPhysical.fat}%
              </div>
            </div>
            {latestPhysical.extras[0] && (
              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5 text-center">
                <div className="text-[10px] text-slate-500 uppercase truncate">
                  {latestPhysical.extras[0].name}
                </div>
                <div className="font-mono text-sm font-bold text-slate-900 tabular-nums mt-0.5">
                  {latestPhysical.extras[0].value}
                </div>
              </div>
            )}
          </div>
          {latestPhysical.notes && (
            <p className="text-[11px] text-slate-600">{latestPhysical.notes}</p>
          )}
        </section>
      )}
    </div>
  );
};
