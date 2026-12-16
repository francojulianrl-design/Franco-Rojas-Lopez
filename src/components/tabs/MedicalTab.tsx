import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BatteryCharging,
  Brain,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Droplets,
  Eye,
  Flame,
  HeartPulse,
  Lock,
  Minus,
  Moon,
  Pill,
  Plus,
  Scale,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  Utensils,
} from 'lucide-react';
import {
  DailyTestBucket,
  KinesioSession,
  MEDICAL_INSTRUMENTS,
  MedicalInstrumentKey,
  Player,
  ScheduledMedTest,
  TODAY,
  TeamNutritionPlan,
  TrainingSession,
  formatShortDateEs,
  getDecemberDateStrip,
  getEffectiveNutritionPlan,
  getKinesioSessionCompletedAt,
  getNextScheduledDate,
  getPlayerDailyTestsOverview,
  getScheduleForInstrument,
  getScheduledTestsForDate,
  hasPlayerAnsweredTestOnDate,
  isKinesioSessionCompletedByPlayer,
} from '../../data/clubData';
import { PlayerVideoPreview } from '../PlayerVideoPreview';

interface MedicalTabProps {
  player: Player;
  groupTrainings: TrainingSession[];
  scheduledMedTests: ScheduledMedTest[];
  groupRecoverySessions: KinesioSession[];
  teamNutritionPlan?: TeamNutritionPlan;
  selectedDate: string;
  requestedSection?: PlayerMedSection | null;
  onClearRequestedSection?: () => void;
  onSelectDate: (iso: string) => void;
  onOpenTest: (instrument: MedicalInstrumentKey, dateIso: string) => void;
  onGoToTraining: () => void;
  onMarkKinesioComplete: (scope: 'individual' | 'group', sessionId: string) => void;
}

export type PlayerMedSection = 'tests' | 'nutrition' | 'kinesio';
type TestStatusFilter = 'all' | 'missing' | 'blocked' | 'completed';

const PLAYER_TEST_GUIDE: Record<
  MedicalInstrumentKey,
  { friendlyTitle: string; friendlyDesc: string; timing: string; iconBg: string }
> = {
  hooper: {
    friendlyTitle: '¿Cómo dormiste y llegas hoy?',
    friendlyDesc: 'Sueño, energía, ánimo y dolor muscular (4 preguntas rápidas)',
    timing: 'Mañana · Antes de entrenar',
    iconBg: 'bg-sky-50 text-sky-700 border-sky-200/80',
  },
  tqr: {
    friendlyTitle: 'Tu batería de recuperación',
    friendlyDesc: 'Elige del 6 al 20 cuánta energía recuperaste hoy',
    timing: 'Mañana · Al iniciar el día',
    iconBg: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  },
  srpe: {
    friendlyTitle: '¿Qué tan duro estuvo el entreno?',
    friendlyDesc: 'Se habilita al completar tus entrenamientos del día',
    timing: 'Post-Entreno · Al terminar',
    iconBg: 'bg-amber-50 text-amber-700 border-amber-200/80',
  },
  restq36: {
    friendlyTitle: 'Balance de tu semana',
    friendlyDesc: 'Cansancio y presión vs descanso y cosas buenas',
    timing: 'Semanal · Control de bienestar',
    iconBg: 'bg-violet-50 text-violet-700 border-violet-200/80',
  },
};

function renderInstrumentIcon(key: MedicalInstrumentKey) {
  if (key === 'hooper') return <Moon className="w-4 h-4" />;
  if (key === 'tqr') return <BatteryCharging className="w-4 h-4" />;
  if (key === 'srpe') return <Flame className="w-4 h-4" />;
  return <Scale className="w-4 h-4" />;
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
  groupTrainings,
  scheduledMedTests,
  groupRecoverySessions,
  teamNutritionPlan,
  selectedDate,
  requestedSection,
  onClearRequestedSection,
  onSelectDate,
  onOpenTest,
  onGoToTraining,
  onMarkKinesioComplete,
}) => {
  const [section, setSection] = useState<PlayerMedSection>('tests');
  const [testFilter, setTestFilter] = useState<TestStatusFilter>('all');
  const [confirmingKinesioId, setConfirmingKinesioId] = useState<string | null>(null);
  const waterStorageKey = `fi_water_${player.id}_${TODAY}`;

  useEffect(() => {
    if (requestedSection) {
      setSection(requestedSection);
      onClearRequestedSection?.();
    }
  }, [requestedSection, onClearRequestedSection]);

  const [glassesToday, setGlassesToday] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(waterStorageKey);
      return saved ? Math.max(0, Math.min(24, Number(saved) || 0)) : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(waterStorageKey);
      setGlassesToday(saved ? Math.max(0, Math.min(24, Number(saved) || 0)) : 0);
    } catch {
      setGlassesToday(0);
    }
  }, [waterStorageKey]);

  const updateGlasses = (delta: number) => {
    setGlassesToday((prev) => {
      const next = Math.max(0, Math.min(24, prev + delta));
      try {
        localStorage.setItem(waterStorageKey, String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const days = getDecemberDateStrip();
  const dailyOverview = useMemo(
    () =>
      getPlayerDailyTestsOverview(
        player,
        groupTrainings,
        groupRecoverySessions,
        scheduledMedTests,
        selectedDate
      ),
    [player, groupTrainings, groupRecoverySessions, scheduledMedTests, selectedDate]
  );

  const scheduledForDate = getScheduledTestsForDate(scheduledMedTests, selectedDate, player.id);
  const answeredCount = dailyOverview.completedAll.length;
  const totalScheduled = Math.max(dailyOverview.scheduledCount, 1);
  const answeredScheduled = dailyOverview.completedScheduled.length;
  const missingScheduled = dailyOverview.missingScheduled;
  const blockedScheduled = dailyOverview.blockedScheduled;
  const pendingForDateCount = missingScheduled.length + blockedScheduled.length;

  const progressPct =
    dailyOverview.scheduledCount === 0
      ? 100
      : Math.round((answeredScheduled / totalScheduled) * 100);
  const testStatus: 'none' | 'partial' | 'complete' =
    pendingForDateCount === 0
      ? 'complete'
      : answeredScheduled === 0
        ? 'none'
        : 'partial';
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progressPct / 100) * circumference;

  const kinesioForDay = useMemo(
    () => [
      ...player.kinesioSessions
        .filter((k) => k.date === selectedDate)
        .map((session) => ({ session, scope: 'individual' as const })),
      ...groupRecoverySessions
        .filter((k) => k.date === selectedDate)
        .map((session) => ({ session, scope: 'group' as const })),
    ],
    [player.kinesioSessions, groupRecoverySessions, selectedDate]
  );

  const filteredTestItems = useMemo(() => {
    if (testFilter === 'all') return dailyOverview.items;
    return dailyOverview.items.filter((item) => {
      if (testFilter === 'completed') return item.bucket === 'completed';
      if (testFilter === 'missing') return item.bucket === 'missing';
      if (testFilter === 'blocked') return item.bucket === 'blocked';
      return true;
    });
  }, [dailyOverview.items, testFilter]);

  const allKinesioSessions = useMemo(() => {
    const merged = [...player.kinesioSessions, ...groupRecoverySessions];
    return merged.sort((a, b) => a.date.localeCompare(b.date));
  }, [player.kinesioSessions, groupRecoverySessions]);

  const nutritionPlan = useMemo(
    () => getEffectiveNutritionPlan(player, teamNutritionPlan),
    [player, teamNutritionPlan]
  );
  const activeSupplements = useMemo(
    () => (player.nutrition?.supplements || []).filter((s) => s.status !== 'Pausado'),
    [player.nutrition?.supplements]
  );

  const litersConsumed = Number((glassesToday * 0.25).toFixed(2));
  const waterPct = Math.min(
    100,
    Math.round((litersConsumed / Math.max(0.5, nutritionPlan.hydrationGoalL)) * 100)
  );
  const targetGlasses = Math.max(1, Math.round(nutritionPlan.hydrationGoalL / 0.25));

  const isOptimal = player.clinicalStatus === 'Óptimo';
  const focusRoutine =
    player.psychology?.focusRoutine || 'Respiración 4-7-8 (2 min antes de salir)';
  const playerFocusTip =
    player.psychology?.playerFocusTip ||
    'Respira profundo 3 veces antes de entrar a cancha y concéntrate en tu primera acción simple.';
  const rehabGoal = player.psychology?.rehabAdherence?.weeklyGoal || '';
  const rehabPct = player.psychology?.rehabAdherence?.adherencePct;

  const ringStrokeColor =
    testStatus === 'complete'
      ? '#34D399'
      : testStatus === 'none'
        ? '#F87171'
        : '#F59E0B';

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
                stroke={ringStrokeColor}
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
              {testStatus === 'complete'
                ? scheduledForDate.length === 0
                  ? 'Sin tests pendientes'
                  : '¡Tests completos!'
                : testStatus === 'none'
                  ? 'Sin responder ningún test'
                  : `Tests a la mitad (${answeredScheduled}/${scheduledForDate.length})`}
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Estado:{' '}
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

        {/* 3-Column Daily Summary: Completados · Faltantes · Bloqueados */}
        <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-3 divide-x divide-white/10 text-center">
          <button
            type="button"
            onClick={() => {
              setSection('tests');
              setTestFilter('completed');
            }}
            className="px-1 py-0.5 hover:bg-white/5 rounded-lg transition-colors"
          >
            <div className="font-mono text-base font-bold text-emerald-300 tabular-nums leading-tight">
              {dailyOverview.completedAll.length}
            </div>
            <div className="text-[10px] font-medium text-slate-300 mt-0.5">Completados</div>
          </button>
          <button
            type="button"
            onClick={() => {
              setSection('tests');
              setTestFilter('missing');
            }}
            className="px-1 py-0.5 hover:bg-white/5 rounded-lg transition-colors"
          >
            <div
              className={`font-mono text-base font-bold tabular-nums leading-tight ${
                missingScheduled.length > 0 ? 'text-amber-300' : 'text-slate-400'
              }`}
            >
              {missingScheduled.length}
            </div>
            <div className="text-[10px] font-medium text-slate-300 mt-0.5">Faltantes</div>
          </button>
          <button
            type="button"
            onClick={() => {
              setSection('tests');
              setTestFilter('blocked');
            }}
            className="px-1 py-0.5 hover:bg-white/5 rounded-lg transition-colors"
          >
            <div
              className={`font-mono text-base font-bold tabular-nums leading-tight ${
                dailyOverview.blockedAll.length > 0 ? 'text-[#F3D27A]' : 'text-slate-400'
              }`}
            >
              {dailyOverview.blockedAll.length}
            </div>
            <div className="text-[10px] font-medium text-slate-300 mt-0.5">Bloqueados</div>
          </button>
        </div>

        {/* 3-State Test Status Alert with explicit Completed / Missing / Blocked lists */}
        <div
          className={`mt-3 rounded-xl p-3 border space-y-2.5 ${
            testStatus === 'complete'
              ? 'bg-emerald-500/15 border-emerald-400/45'
              : testStatus === 'none'
                ? 'bg-rose-500/15 border-rose-400/50'
                : 'bg-amber-500/15 border-amber-400/50'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div
              className={`flex items-center gap-1.5 text-xs font-bold ${
                testStatus === 'complete'
                  ? 'text-emerald-300'
                  : testStatus === 'none'
                    ? 'text-rose-300'
                    : 'text-amber-300'
              }`}
            >
              {testStatus === 'complete' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : testStatus === 'none' ? (
                <AlertTriangle className="w-4 h-4 shrink-0" />
              ) : (
                <Clock className="w-4 h-4 shrink-0" />
              )}
              <span>
                {testStatus === 'complete'
                  ? scheduledForDate.length === 0
                    ? `Al día (${formatShortDateEs(selectedDate)})`
                    : `Completo (${formatShortDateEs(selectedDate)})`
                  : testStatus === 'none'
                    ? `Pendiente: 0/${scheduledForDate.length} (${formatShortDateEs(selectedDate)})`
                    : `En progreso: ${answeredScheduled}/${scheduledForDate.length} (${formatShortDateEs(selectedDate)})`}
              </span>
            </div>
            <span className="font-mono text-[11px] font-bold text-white/90 tabular-nums shrink-0">
              {progressPct}%
            </span>
          </div>

          {scheduledForDate.length > 0 && (
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  testStatus === 'complete'
                    ? 'bg-emerald-400'
                    : testStatus === 'none'
                      ? 'bg-rose-400'
                      : 'bg-amber-400'
                }`}
                style={{ width: `${testStatus === 'none' ? 6 : progressPct}%` }}
              />
            </div>
          )}

          {/* Explicit breakdown lines: Completados / Faltantes / Bloqueados */}
          <div className="space-y-1.5 text-[11px] leading-snug pt-0.5">
            <div className="flex items-start justify-between gap-2">
              <span className="text-emerald-300 font-semibold shrink-0">Completados:</span>
              <span className="text-slate-100 text-right">
                {dailyOverview.completedAll.length > 0
                  ? dailyOverview.completedAll.map((t) => t.shortName).join(' · ')
                  : 'Ninguno todavía'}
              </span>
            </div>

            {missingScheduled.length > 0 && (
              <div className="flex items-start justify-between gap-2">
                <span className="text-amber-300 font-semibold shrink-0">Faltan hoy:</span>
                <span className="text-slate-100 text-right">
                  {missingScheduled.map((t) => t.shortName).join(' · ')}
                </span>
              </div>
            )}

            {dailyOverview.blockedAll.length > 0 && (
              <div className="pt-1 border-t border-white/10 space-y-1">
                {dailyOverview.blockedAll.map((item) => (
                  <div key={item.instrument} className="space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[#F3D27A] font-semibold inline-flex items-center gap-1 shrink-0">
                        <Lock className="w-3 h-3 shrink-0" />
                        Bloqueado ({item.shortName}):
                      </span>
                      <span className="text-slate-200 text-right">
                        {item.availability.missingReasons.length > 0
                          ? `Falta ${item.availability.missingReasons.join(' + ')}`
                          : 'Sin entrenamiento ni kinesiología hoy'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions for Missing & Blocked Tests */}
          {(missingScheduled.length > 0 || dailyOverview.blockedAll.length > 0) && (
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {missingScheduled.map((item) => (
                <button
                  key={item.instrument}
                  type="button"
                  onClick={() => onOpenTest(item.instrument, selectedDate)}
                  className={`min-h-[36px] px-3 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                    testStatus === 'none'
                      ? 'bg-rose-500 hover:bg-rose-400 text-white'
                      : 'bg-[#C58F24] hover:bg-[#b5811d] text-[#0B0D11]'
                  }`}
                >
                  Responder {item.shortName}
                </button>
              ))}
              {dailyOverview.blockedAll.map((item) => {
                const goKinesio = item.availability.unlockTarget === 'kinesio';
                return (
                  <button
                    key={`blk_${item.instrument}`}
                    type="button"
                    onClick={() => {
                      if (goKinesio) {
                        setSection('kinesio');
                      } else {
                        onGoToTraining();
                      }
                    }}
                    className="min-h-[36px] px-3 py-1 rounded-lg text-[11px] font-bold bg-white/12 hover:bg-white/20 text-[#F3D27A] border border-[#F3D27A]/30 flex items-center gap-1.5 transition-colors"
                  >
                    <Lock className="w-3 h-3 shrink-0" />
                    <span>{goKinesio ? 'Ir a Kinesiología' : 'Ir a Entrenamientos'}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Simple 3-Discipline Segmented Switcher */}
      <div
        role="tablist"
        aria-label="Secciones de bienestar"
        className="grid grid-cols-3 gap-1.5 bg-white border border-slate-200 p-1 rounded-2xl"
      >
        {(
          [
            { key: 'tests', label: 'Tests y Mente', icon: Brain },
            { key: 'nutrition', label: 'Nutrición', icon: Utensils },
            { key: 'kinesio', label: 'Kinesiología', icon: Stethoscope },
          ] as {
            key: PlayerMedSection;
            label: string;
            icon: React.ComponentType<{ className?: string }>;
          }[]
        ).map((tab) => {
          const Icon = tab.icon;
          const active = section === tab.key;
          const showPendingDot = tab.key === 'tests' && pendingForDateCount > 0;
          const showKinePendingDot =
            tab.key === 'kinesio' && dailyOverview.dayActivity.kinPending > 0;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSection(tab.key)}
              className={`min-h-[44px] rounded-xl px-2 py-2 flex flex-col items-center justify-center gap-0.5 transition-colors relative ${
                active
                  ? 'bg-[#0B0D11] text-[#F3D27A]'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="relative">
                <Icon className="w-4 h-4" />
                {showPendingDot && (
                  <span className="absolute -top-1 -right-2 min-w-[14px] h-[14px] px-0.5 rounded-full bg-amber-400 text-[#0B0D11] font-mono text-[9px] font-bold flex items-center justify-center">
                    {pendingForDateCount}
                  </span>
                )}
                {showKinePendingDot && (
                  <span className="absolute -top-1 -right-2 min-w-[14px] h-[14px] px-0.5 rounded-full bg-[#C58F24] text-[#0B0D11] font-mono text-[9px] font-bold flex items-center justify-center">
                    {dailyOverview.dayActivity.kinPending}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-bold leading-none whitespace-nowrap">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* SECTION 1: PSICOLOGÍA DEPORTIVA & CUESTIONARIOS */}
      {section === 'tests' && (
        <div className="space-y-4">
          {/* Date Scroller for Questionnaires */}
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
                const done = req.filter((t) =>
                  hasPlayerAnsweredTestOnDate(player, t.instrument, d.iso)
                ).length;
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

          {/* Interactive Medical Questionnaires with Status Filter */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between px-0.5">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900 tracking-tight">
                  Tests del Día ({formatShortDateEs(selectedDate)})
                </h3>
                <p className="text-[11px] text-slate-500">
                  Completados, faltantes y bloqueados por entrenamiento o kinesiología
                </p>
              </div>
              <ClipboardCheck className="w-4 h-4 text-[#C58F24]" />
            </div>

            {/* Interactive Segmented Status Filter */}
            <div
              role="tablist"
              aria-label="Filtrar tests del día"
              className="grid grid-cols-4 gap-1 bg-slate-200/75 p-1 rounded-xl"
            >
              {(
                [
                  { key: 'all', label: 'Todos', count: dailyOverview.items.length },
                  { key: 'missing', label: 'Faltan', count: dailyOverview.missingAll.length },
                  { key: 'blocked', label: 'Bloq.', count: dailyOverview.blockedAll.length },
                  { key: 'completed', label: 'Listos', count: dailyOverview.completedAll.length },
                ] as { key: TestStatusFilter; label: string; count: number }[]
              ).map((tab) => {
                const active = testFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTestFilter(tab.key)}
                    className={`min-h-[36px] rounded-lg px-1.5 py-1 text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className="font-mono text-[10px] tabular-nums opacity-75">
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {filteredTestItems.length === 0 ? (
              <div className="rounded-2xl bg-white border border-slate-200 p-4 text-center space-y-1">
                <div className="text-xs font-semibold text-slate-700">
                  {testFilter === 'missing'
                    ? 'No tienes tests faltantes disponibles para esta fecha.'
                    : testFilter === 'blocked'
                      ? 'No tienes tests bloqueados en esta fecha.'
                      : 'Aún no has completado tests en esta fecha.'}
                </div>
                <button
                  type="button"
                  onClick={() => setTestFilter('all')}
                  className="text-[11px] font-semibold text-[#9A6B16] hover:underline pt-0.5"
                >
                  Ver todos los tests
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredTestItems.map((item) => {
                  const inst = MEDICAL_INSTRUMENTS.find((i) => i.key === item.instrument)!;
                  const guide = PLAYER_TEST_GUIDE[inst.key];
                  const avail = item.availability;
                  const bucket: DailyTestBucket = item.bucket;
                  const answeredOnDate = bucket === 'completed';
                  const lockedUntilTraining = bucket === 'blocked';
                  const isScheduledToday = item.scheduledToday;
                  const scheduleRule = getScheduleForInstrument(
                    scheduledMedTests,
                    inst.key,
                    player.id
                  );
                  const activeFreq = scheduleRule?.frequency || inst.defaultFrequency;
                  const nextDueIso = scheduleRule
                    ? getNextScheduledDate(scheduleRule, selectedDate)
                    : selectedDate;
                  const summary = getLatestSummary(player, inst.key);
                  const toneColor =
                    summary.tone === 'good'
                      ? 'text-emerald-700'
                      : summary.tone === 'warn'
                        ? 'text-amber-700'
                        : summary.tone === 'alert'
                          ? 'text-rose-700'
                          : 'text-slate-500';
                  const goKinesio = avail.unlockTarget === 'kinesio';
                  const pendingTitles = avail.dayProgress?.pendingSessionTitles || [];

                  return (
                    <article
                      key={inst.key}
                      className={`rounded-2xl bg-white border p-4 space-y-3 ${
                        answeredOnDate
                          ? 'border-emerald-200'
                          : lockedUntilTraining
                            ? 'border-slate-200/90 bg-slate-50/60'
                            : bucket === 'missing'
                              ? 'border-amber-300/80'
                              : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <div
                            className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${guide.iconBg}`}
                          >
                            {renderInstrumentIcon(inst.key)}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center flex-wrap gap-x-1.5 gap-y-0.5 text-[11px] font-semibold">
                              <span className="text-[#9A6B16]">{guide.timing}</span>
                              <span className="text-slate-300" aria-hidden="true">
                                ·
                              </span>
                              {answeredOnDate ? (
                                <span className="inline-flex items-center gap-1 text-emerald-700">
                                  <CheckCircle2 className="w-3 h-3 shrink-0" />
                                  Completado · Solo lectura
                                </span>
                              ) : lockedUntilTraining ? (
                                <span className="inline-flex items-center gap-1 text-slate-700">
                                  <Lock className="w-3 h-3 shrink-0 text-amber-700" />
                                  Bloqueado
                                </span>
                              ) : isScheduledToday ? (
                                <span className="inline-flex items-center gap-1 text-amber-700">
                                  <Clock className="w-3.5 h-3.5 shrink-0" />
                                  Faltante hoy · Disponible
                                </span>
                              ) : (
                                <span className="text-slate-500">
                                  Próximo: {formatShortDateEs(nextDueIso)}
                                </span>
                              )}
                            </div>
                            <h4 className="font-display text-base font-bold text-slate-900 mt-0.5 leading-snug">
                              {guide.friendlyTitle}
                            </h4>
                            <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                              {guide.friendlyDesc}
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                            {summary.value}
                          </div>
                          <div className={`text-[10px] font-medium ${toneColor}`}>
                            {summary.meta || activeFreq}
                          </div>
                        </div>
                      </div>

                      {lockedUntilTraining && pendingTitles.length > 0 && (
                        <div className="rounded-xl bg-amber-50/80 border border-amber-200/80 px-3 py-2 space-y-1">
                          <div className="text-[11px] font-bold text-amber-950">
                            Pendiente para desbloquear este test:
                          </div>
                          <ul className="space-y-0.5 text-[11px] text-amber-900">
                            {pendingTitles.map((pt, idx) => (
                              <li key={idx} className="flex items-center gap-1.5">
                                <span className="font-semibold">{pt.label}:</span>
                                <span className="truncate">{pt.title}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                        <div className="min-w-0">
                          <div
                            className={`text-xs font-medium ${
                              lockedUntilTraining
                                ? 'text-amber-900 leading-snug'
                                : `truncate ${toneColor}`
                            }`}
                          >
                            {lockedUntilTraining ? avail.reason : summary.interpretation}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {answeredOnDate
                              ? `${inst.name} · Enviado (no modificable)`
                              : `${inst.name} · ${activeFreq}`}
                          </div>
                        </div>
                        {lockedUntilTraining ? (
                          <div className="flex items-center gap-1.5 shrink-0">
                            {avail.dayProgress &&
                              avail.dayProgress.kinPending > 0 &&
                              (avail.dayProgress.indPending > 0 ||
                                avail.dayProgress.grpPending > 0) && (
                                <button
                                  type="button"
                                  onClick={() => setSection('kinesio')}
                                  className="min-h-[44px] px-2.5 rounded-xl text-[11px] font-bold whitespace-nowrap bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 transition-colors"
                                >
                                  Kine
                                </button>
                              )}
                            <button
                              type="button"
                              onClick={() => {
                                if (goKinesio) {
                                  setSection('kinesio');
                                } else {
                                  onGoToTraining();
                                }
                              }}
                              className="min-h-[44px] px-3.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1.5 transition-colors"
                            >
                              <Lock className="w-3.5 h-3.5 shrink-0" />
                              <span>{goKinesio ? 'Ir a Kine' : 'Ir a Entreno'}</span>
                            </button>
                          </div>
                        ) : answeredOnDate ? (
                          <button
                            type="button"
                            onClick={() => onOpenTest(inst.key, selectedDate)}
                            className="min-h-[44px] px-3.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1.5 transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5 shrink-0" />
                            <span>Ver enviado</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onOpenTest(inst.key, selectedDate)}
                            className={`min-h-[44px] px-4 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                              isScheduledToday
                                ? 'bg-[#0B0D11] text-[#F3D27A] hover:bg-slate-800'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                            }`}
                          >
                            {isScheduledToday ? 'Responder' : 'Completar'}
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Simple Player Focus Routine Card (No confidential staff notes) */}
          <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-violet-50 border border-violet-200/80 text-violet-700 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    Tu Rutina de Enfoque Mental
                  </h3>
                  <p className="text-[11px] text-slate-500">Para entrenar y jugar tranquilo</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-violet-50/70 border border-violet-200/80 p-3 space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-violet-700">
                Hábito asignado
              </div>
              <div className="text-sm font-bold text-slate-900">{focusRoutine}</div>
              <p className="text-xs text-slate-700 leading-relaxed pt-0.5">{playerFocusTip}</p>
            </div>
          </section>
        </div>
      )}

      {/* SECTION 2: NUTRICIÓN DEPORTIVA SIMPLIFICADA */}
      {section === 'nutrition' && (
        <div className="space-y-4">
          {/* Visual Plate of the Day */}
          <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#9A6B16]">
                  Tu Plato de Hoy
                </div>
                <h3 className="font-display text-base font-bold text-slate-900 mt-0.5">
                  {nutritionPlan.preset.label}
                </h3>
              </div>
              <Utensils className="w-4 h-4 text-[#C58F24] shrink-0 mt-1" />
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">{nutritionPlan.playerTip}</p>

            {/* 3-Color Plate Bar */}
            <div className="space-y-2">
              <div className="h-4 w-full rounded-full overflow-hidden flex bg-slate-100 border border-slate-200/80">
                <div
                  className="bg-amber-400 h-full"
                  style={{ width: `${nutritionPlan.preset.plate.carb}%` }}
                  title={`Carbohidratos ${nutritionPlan.preset.plate.carb}%`}
                />
                <div
                  className="bg-rose-500 h-full"
                  style={{ width: `${nutritionPlan.preset.plate.prot}%` }}
                  title={`Proteína ${nutritionPlan.preset.plate.prot}%`}
                />
                <div
                  className="bg-emerald-500 h-full"
                  style={{ width: `${nutritionPlan.preset.plate.veg}%` }}
                  title={`Verduras y frutas ${nutritionPlan.preset.plate.veg}%`}
                />
              </div>

              <div className="grid grid-cols-3 gap-1.5 text-center">
                <div className="rounded-xl bg-amber-50 border border-amber-200/80 p-2">
                  <div className="font-mono text-sm font-bold text-amber-900 tabular-nums">
                    {nutritionPlan.preset.plate.carb}%
                  </div>
                  <div className="text-[10px] font-semibold text-amber-800">Energía</div>
                  <div className="text-[9px] text-slate-500">Arroz, pasta, pan</div>
                </div>
                <div className="rounded-xl bg-rose-50 border border-rose-200/80 p-2">
                  <div className="font-mono text-sm font-bold text-rose-900 tabular-nums">
                    {nutritionPlan.preset.plate.prot}%
                  </div>
                  <div className="text-[10px] font-semibold text-rose-800">Músculo</div>
                  <div className="text-[9px] text-slate-500">Pollo, huevo, atún</div>
                </div>
                <div className="rounded-xl bg-emerald-50 border border-emerald-200/80 p-2">
                  <div className="font-mono text-sm font-bold text-emerald-900 tabular-nums">
                    {nutritionPlan.preset.plate.veg}%
                  </div>
                  <div className="text-[10px] font-semibold text-emerald-800">Defensas</div>
                  <div className="text-[9px] text-slate-500">Frutas y verduras</div>
                </div>
              </div>
            </div>

            {/* Simple Before / During / After Guide */}
            <div className="space-y-2 pt-1">
              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Antes de entrenar
                </div>
                <p className="text-xs text-slate-800 mt-0.5 leading-relaxed">
                  {nutritionPlan.preTip}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Durante la sesión
                </div>
                <p className="text-xs text-slate-800 mt-0.5 leading-relaxed">
                  {nutritionPlan.duringTip}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Después (recuperación)
                </div>
                <p className="text-xs text-slate-800 mt-0.5 leading-relaxed">
                  {nutritionPlan.postTip}
                </p>
              </div>
            </div>
          </section>

          {/* Interactive Daily Water Tracker */}
          <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center">
                  <Droplets className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    Tu Agua de Hoy
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Meta diaria: <strong className="font-mono">{nutritionPlan.hydrationGoalL} L</strong> ({targetGlasses} vasos)
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono text-base font-bold text-sky-700 tabular-nums">
                  {litersConsumed} L
                </div>
                <div className="text-[10px] font-mono text-slate-500 tabular-nums">
                  {glassesToday} vasos
                </div>
              </div>
            </div>

            <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-200 ${
                  waterPct >= 100 ? 'bg-emerald-500' : 'bg-sky-500'
                }`}
                style={{ width: `${waterPct}%` }}
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateGlasses(-1)}
                disabled={glassesToday === 0}
                className="min-h-[44px] px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-xs font-bold flex items-center gap-1 transition-colors"
              >
                <Minus className="w-4 h-4" />
                <span>-1 vaso</span>
              </button>
              <button
                type="button"
                onClick={() => updateGlasses(1)}
                className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#0B0D11] hover:bg-slate-800 text-[#F3D27A] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Sumar 1 vaso (250 ml)</span>
              </button>
            </div>

            <p className="text-[11px] text-slate-600 bg-sky-50/70 border border-sky-100 rounded-xl px-3 py-2 leading-snug">
              <strong className="text-sky-900">Tip rápido:</strong> {nutritionPlan.electrolytes}. Si tu orina sale clarita, estás bien hidratado.
            </p>
          </section>

          {/* Active Supplements (only if assigned by nutritionist) */}
          {activeSupplements.length > 0 && (
            <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
                <Pill className="w-4 h-4 text-[#C58F24]" />
                Suplementación Indicada
              </div>
              <div className="space-y-2">
                {activeSupplements.map((sup) => (
                  <div
                    key={sup.id}
                    className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 flex items-start justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900">{sup.name}</div>
                      <div className="text-[11px] text-slate-600 mt-0.5">
                        {sup.timing}
                        {sup.notes ? ` · ${sup.notes}` : ''}
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold text-[#9A6B16] shrink-0">
                      {sup.dose}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* SECTION 3: ÁREA DE KINESIOLOGÍA Y RECUPERACIÓN */}
      {section === 'kinesio' && (
        <div className="space-y-4">
          {/* Clinical Status & Active Rehab Card */}
          <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center border ${
                    isOptimal
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      : player.clinicalStatus === 'Lesión'
                        ? 'bg-rose-50 border-rose-200 text-rose-700'
                        : 'bg-amber-50 border-amber-200 text-amber-700'
                  }`}
                >
                  {isOptimal ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <ShieldAlert className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900">
                    Estado Kinésico: {player.clinicalStatus}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    {isOptimal
                      ? 'Sin restricciones médicas activas'
                      : player.injuryData.diagnosis || 'Seguimiento kinésico activo'}
                  </p>
                </div>
              </div>
            </div>

            {!isOptimal && player.injuryData.diagnosis && (
              <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-amber-950">{player.injuryData.diagnosis}</span>
                  {player.injuryData.returnDate && (
                    <span className="font-mono text-[11px] text-amber-900 shrink-0">
                      Alta est. {formatShortDateEs(player.injuryData.returnDate)}
                    </span>
                  )}
                </div>
                {player.injuryData.notes && (
                  <p className="text-[11px] text-amber-950/90 leading-relaxed">
                    {player.injuryData.notes}
                  </p>
                )}
              </div>
            )}

            {rehabGoal && (
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-slate-700">Meta semanal de recuperación</span>
                  {typeof rehabPct === 'number' && (
                    <span className="font-mono font-bold text-emerald-700 tabular-nums">
                      {rehabPct}% cumplimiento
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-800">{rehabGoal}</p>
              </div>
            )}
          </section>

          {/* Kinesiología & Recovery Sessions for Selected Date */}
          <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
                <Stethoscope className="w-4 h-4 text-[#C58F24]" />
                Sesiones de Kinesiología
              </div>
              <span className="text-[11px] font-mono text-slate-500">
                {formatShortDateEs(selectedDate)}
              </span>
            </div>

            {kinesioForDay.length > 0 ? (
              <div className="space-y-3">
                {kinesioForDay.map(({ session: ks, scope }) => {
                  const isCompleted = isKinesioSessionCompletedByPlayer(
                    ks,
                    scope,
                    player.id,
                    groupTrainings
                  );
                  const completedAt = getKinesioSessionCompletedAt(
                    ks,
                    scope,
                    player.id,
                    groupTrainings
                  );
                  const confirmKey = `${scope}_${ks.id}`;
                  const isConfirming = confirmingKinesioId === confirmKey;

                  return (
                    <div
                      key={confirmKey}
                      className={`rounded-xl border p-3 space-y-2.5 ${
                        isCompleted
                          ? 'bg-emerald-50/40 border-emerald-200'
                          : 'bg-slate-50 border-slate-200/80'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="text-[11px] font-semibold text-[#9A6B16]">
                            {scope === 'group' ? 'Recuperación Grupal' : 'Kinesiología Individual'} · {ks.phase} · {ks.turn}
                          </div>
                          <div className="text-xs font-bold text-slate-900 mt-0.5">{ks.title}</div>
                          <div className="text-[11px] text-slate-500">{ks.kinesiologist}</div>
                        </div>
                        {isCompleted && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Completada
                          </span>
                        )}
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
                          <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className="h-full bg-amber-500 rounded-full"
                              style={{ width: `${ks.painPre * 10}%` }}
                            />
                          </div>
                          <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className="h-full bg-emerald-600 rounded-full"
                              style={{ width: `${ks.painPost * 10}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <ul className="space-y-2">
                        {ks.activities.map((act, i) => (
                          <li
                            key={i}
                            className="text-xs text-slate-700 rounded-lg bg-white border border-slate-200/70 p-2.5"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="min-w-0">
                                <span className="font-semibold text-slate-900">{act.exercise}</span>
                                {act.description && (
                                  <span className="block text-[11px] text-slate-500 mt-0.5">
                                    {act.description}
                                  </span>
                                )}
                              </span>
                              <span className="font-mono text-[11px] font-semibold text-slate-700 shrink-0 tabular-nums">
                                {act.measureValue}
                              </span>
                            </div>
                            <PlayerVideoPreview url={act.videoUrl} title={act.exercise} compact />
                          </li>
                        ))}
                      </ul>

                      {/* Irreversible Kinesiology Session Completion Control */}
                      <div className="pt-2 border-t border-slate-200/70">
                        {isCompleted ? (
                          <div className="flex items-center justify-between gap-2 text-[11px] text-emerald-800">
                            <span className="inline-flex items-center gap-1.5 font-semibold">
                              <Lock className="w-3.5 h-3.5 shrink-0" />
                              Sesión completada{completedAt ? ` (${formatShortDateEs(completedAt)})` : ''} · Solo lectura
                            </span>
                            <span className="text-[10px] text-slate-500">
                              Ejercicios y videos visibles
                            </span>
                          </div>
                        ) : isConfirming ? (
                          <div className="rounded-xl bg-amber-50 border border-amber-300 p-2.5 space-y-2">
                            <p className="text-[11px] text-amber-950 leading-snug">
                              ¿Confirmar que completaste esta sesión de kinesiología? No podrás cambiarla después, pero seguirás viendo los ejercicios y videos.
                            </p>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setConfirmingKinesioId(null)}
                                className="min-h-[40px] px-3 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                              >
                                Cancelar
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setConfirmingKinesioId(null);
                                  onMarkKinesioComplete(scope, ks.id);
                                }}
                                className="flex-1 min-h-[40px] px-3 rounded-lg bg-[#0B0D11] text-[#F3D27A] hover:bg-slate-800 text-xs font-bold"
                              >
                                Sí, confirmar completada
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmingKinesioId(confirmKey)}
                            className="w-full min-h-[44px] px-4 rounded-xl bg-[#0B0D11] hover:bg-slate-800 text-[#F3D27A] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                            <span>Marcar sesión de kinesiología completada</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-4 text-center">
                <p className="text-xs text-slate-600">
                  No tienes sesiones de kinesiología para el {formatShortDateEs(selectedDate)}.
                </p>
              </div>
            )}

            {/* Quick jump list for any scheduled kinesio sessions */}
            {allKinesioSessions.length > 0 && (
              <div className="pt-2 border-t border-slate-100 space-y-1.5">
                <div className="text-[11px] font-semibold text-slate-500">
                  Todas tus sesiones programadas ({allKinesioSessions.length})
                </div>
                {allKinesioSessions.map((ks) => (
                  <button
                    key={ks.id}
                    type="button"
                    onClick={() => onSelectDate(ks.date)}
                    className={`w-full min-h-[44px] rounded-xl px-3 py-2 text-left flex items-center justify-between gap-2 border transition-colors ${
                      ks.date === selectedDate
                        ? 'bg-[#0B0D11] text-white border-[#0B0D11]'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-900 border-slate-200/70'
                    }`}
                  >
                    <div className="min-w-0">
                      <div
                        className={`text-[10px] font-mono font-semibold ${
                          ks.date === selectedDate ? 'text-[#F3D27A]' : 'text-[#9A6B16]'
                        }`}
                      >
                        {formatShortDateEs(ks.date)} · {ks.turn}
                      </div>
                      <div className="text-xs font-semibold truncate">{ks.title}</div>
                    </div>
                    <span
                      className={`text-[11px] font-semibold shrink-0 ${
                        ks.date === selectedDate ? 'text-[#F3D27A]' : 'text-slate-500'
                      }`}
                    >
                      Ver →
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
