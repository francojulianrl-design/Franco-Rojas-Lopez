import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Brain,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  Droplets,
  Lock,
  Phone,
  ShieldAlert,
  Star,
  TrendingDown,
  TrendingUp,
  UserCheck,
  Utensils,
} from 'lucide-react';
import {
  ATTR_SCHEMA,
  KEY_ATTRS_BY_LINE,
  KinesioSession,
  MEDICAL_INSTRUMENTS,
  MedicalInstrumentKey,
  POSITIONS_CATALOG,
  Player,
  ROLE_DESCRIPTIONS_CP,
  ROLE_DESCRIPTIONS_SP,
  ScheduledMedTest,
  TODAY,
  TeamNutritionPlan,
  TrainingSession,
  aggregateMatchStats,
  computePlayerGroupTrainingGrade,
  getEffectiveNutritionPlan,
  getPlayerDailyTestsOverview,
  getPosObj,
  getRoleShortAbbr,
} from '../../data/clubData';
import { PlayerAvatarSvg } from '../FutbolInLogo';
import { ClubCrestBadge } from '../ClubCrestBadge';

interface OverviewTabProps {
  player: Player;
  clubName?: string;
  clubCrest?: string;
  isSoloPlayer?: boolean;
  groupTrainings: TrainingSession[];
  groupRecoverySessions: KinesioSession[];
  scheduledMedTests: ScheduledMedTest[];
  teamNutritionPlan?: TeamNutritionPlan;
  onGoToMedical: () => void;
  onGoToKinesio: () => void;
  onGoToTraining: () => void;
  onOpenTest: (instrument: MedicalInstrumentKey, dateIso: string) => void;
}

const SURVEY_SHORT_LABELS: Record<MedicalInstrumentKey, string> = {
  hooper: '¿Cómo llegas hoy? (Hooper)',
  tqr: 'Batería de recuperación (TQR)',
  srpe: 'Esfuerzo del entreno (s-RPE)',
  restq36: 'Balance semanal (RESTQ)',
};

type AttrCategory = 'tecnico' | 'mental' | 'fisico';

function computeRadarAxes(player: Player): { label: string; value: number }[] {
  const t = player.stats.tecnico;
  const m = player.stats.mental;
  const f = player.stats.fisico;
  const avg = (vals: number[]) => {
    const valid = vals.filter((v) => typeof v === 'number');
    if (!valid.length) return 10;
    return Number((valid.reduce((a, b) => a + b, 0) / valid.length).toFixed(1));
  };

  return [
    { label: 'Defensa', value: avg([t['Entradas'], t['Marcaje'], m['Colocación']]) },
    { label: 'Físico', value: avg([f['Fuerza'], f['Resistencia'], f['Equilibrio'], f['Recup. física']]) },
    { label: 'Velocidad', value: avg([f['Velocidad'], f['Aceleración'], f['Agilidad']]) },
    { label: 'Visión', value: avg([m['Visión'], t['Pases'], m['Decisiones']]) },
    { label: 'Ataque', value: avg([t['Remate'], m['Desmarques'], t['Tiros lejanos']]) },
    { label: 'Técnica', value: avg([t['Control'], t['Técnica'], t['Regate']]) },
    { label: 'Aéreo', value: avg([t['Cabeceo'], f['Alcance de salto'], m['Valentía']]) },
    { label: 'Mental', value: avg([m['Anticipación'], m['Concentración'], m['Serenidad'], m['Determinación']]) },
  ];
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  player,
  clubName,
  clubCrest,
  isSoloPlayer = false,
  groupTrainings,
  groupRecoverySessions,
  scheduledMedTests,
  teamNutritionPlan,
  onGoToMedical,
  onGoToKinesio,
  onGoToTraining,
  onOpenTest,
}) => {
  const [attrCat, setAttrCat] = useState<AttrCategory>('tecnico');
  const nutritionPlan = useMemo(
    () => getEffectiveNutritionPlan(player, teamNutritionPlan),
    [player, teamNutritionPlan]
  );
  const groupGrade = useMemo(
    () => computePlayerGroupTrainingGrade(player.id, groupTrainings),
    [player.id, groupTrainings]
  );

  const dailyTests = useMemo(
    () =>
      getPlayerDailyTestsOverview(
        player,
        groupTrainings,
        groupRecoverySessions,
        scheduledMedTests,
        TODAY
      ),
    [player, groupTrainings, groupRecoverySessions, scheduledMedTests]
  );
  const pendingToday = useMemo(
    () => [...dailyTests.missingScheduled, ...dailyTests.blockedScheduled],
    [dailyTests]
  );
  const answeredTodayCount = dailyTests.completedScheduled.length;
  const surveysUpToDate = pendingToday.length === 0;

  const posObj = getPosObj(player.posCode);
  const keyAttrs = useMemo(() => new Set(KEY_ATTRS_BY_LINE[posObj.line] || []), [posObj.line]);
  const radarAxes = useMemo(() => computeRadarAxes(player), [player]);
  const perf = useMemo(() => aggregateMatchStats(player.matchLogs, 'competition'), [player.matchLogs]);

  const { strengths, weaknesses } = useMemo(() => {
    const all: { name: string; value: number }[] = [];
    (['tecnico', 'mental', 'fisico'] as AttrCategory[]).forEach((cat) => {
      Object.entries(player.stats[cat]).forEach(([name, value]) => {
        all.push({ name, value });
      });
    });
    const sorted = [...all].sort((a, b) => b.value - a.value);
    return {
      strengths: sorted.slice(0, 4),
      weaknesses: sorted.slice(-3).reverse(),
    };
  }, [player]);

  const isOptimal = player.clinicalStatus === 'Óptimo';
  const isInjury = player.clinicalStatus === 'Lesión' || player.clinicalStatus === 'Probable Lesión';

  // Octagon Radar geometry — fills full card width while keeping all 8 labels inside viewBox
  const cx = 160;
  const cy = 128;
  const maxR = 92;
  const rings = [0.25, 0.5, 0.75, 1];

  const getPoint = (idx: number, ratio: number) => {
    const angle = (Math.PI * 2 * idx) / 8 - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
    };
  };

  const dataPolygon = radarAxes
    .map((axis, i) => {
      const pt = getPoint(i, Math.min(20, Math.max(2, axis.value)) / 20);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="space-y-4 pb-6">
      {/* Athletic Hero Identity Card */}
      <section className="rounded-2xl bg-[#0B0D11] text-white p-4 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 92% 10%, rgba(243,210,122,0.42), transparent 55%)',
          }}
        />

        {/* Band 1: Club & Mode */}
        <div className="relative flex items-center justify-between gap-2 pb-3 mb-3.5 border-b border-white/10">
          <div className="flex items-center gap-2 min-w-0">
            <ClubCrestBadge
              clubName={clubName}
              clubCrest={clubCrest}
              isSolo={isSoloPlayer}
              className="w-6 h-6 shrink-0"
            />
            <span className="text-xs font-display font-bold text-[#F3D27A] truncate">
              {isSoloPlayer ? 'Seguimiento Individual · Fútbol in' : clubName || 'Plantel Principal'}
            </span>
          </div>
          <span className="text-[11px] font-medium text-slate-400 whitespace-nowrap shrink-0">
            {isSoloPlayer ? 'Admin DT' : 'Plantel'}
          </span>
        </div>

        {/* Band 2: Full-Width Player Identity (no competing side columns) */}
        <div className="relative flex items-center gap-3.5">
          <PlayerAvatarSvg
            name={player.name}
            number={player.number}
            photo={player.photo}
            className="w-16 h-16 shrink-0"
          />
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs font-medium text-[#F3D27A]">
              <span className="font-mono font-bold tabular-nums">#{player.number}</span>
              <span className="text-slate-500" aria-hidden="true">·</span>
              <span>{posObj.short}</span>
              <span className="text-slate-500" aria-hidden="true">·</span>
              <span className="text-slate-300">{player.nat}</span>
            </div>

            <h2 className="font-display text-[21px] font-bold tracking-tight text-white leading-tight break-words">
              {player.name}
            </h2>

            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs pt-0.5">
              {isOptimal ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              ) : isInjury ? (
                <ShieldAlert className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              ) : (
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              )}
              <span
                className={`font-medium ${
                  isOptimal ? 'text-emerald-300' : isInjury ? 'text-rose-300' : 'text-amber-300'
                }`}
              >
                {player.clinicalStatus}
              </span>
              <span className="text-slate-500" aria-hidden="true">·</span>
              <span className="text-slate-300">{player.availability.status}</span>
            </div>
          </div>
        </div>

        {/* Band 3: Performance Scores (dedicated row, zero overlap) */}
        <div
          className={`relative mt-4 pt-3.5 border-t border-white/10 ${
            !isSoloPlayer ? 'grid grid-cols-2 divide-x divide-white/10' : 'flex items-center justify-between'
          }`}
        >
          {!isSoloPlayer && (
            <div className="pr-3.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-slate-400">Entreno</div>
                <div className="text-[11px] font-mono text-slate-400 tabular-nums mt-0.5">
                  {groupGrade.count > 0 ? `${groupGrade.count} ses.` : 'Escala 0–7'}
                </div>
              </div>
              <div className="font-mono text-[22px] font-bold text-emerald-300 tabular-nums leading-none shrink-0">
                {groupGrade.count > 0 ? groupGrade.avgText : '—'}
              </div>
            </div>
          )}
          <div
            className={`${
              !isSoloPlayer ? 'pl-3.5' : 'w-full'
            } flex items-center justify-between gap-2`}
          >
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-slate-400">Nota DT</div>
              <div className="text-[11px] font-mono text-slate-400 tabular-nums mt-0.5">
                {perf.total.pj} PJ
              </div>
            </div>
            <div className="font-mono text-[22px] font-bold text-[#F3D27A] tabular-nums leading-none shrink-0">
              {perf.total.avgRating}
            </div>
          </div>
        </div>

        {/* Band 4: Biometrics (spacious 2x2 grid so values never clip or wrap awkwardly) */}
        <div className="relative mt-3.5 pt-3.5 border-t border-white/10 grid grid-cols-2 gap-x-4 gap-y-2.5">
          <div>
            <div className="text-[11px] text-slate-400">Edad</div>
            <div className="font-mono text-[13px] font-semibold text-white tabular-nums mt-0.5">
              {player.age} años
            </div>
          </div>
          <div>
            <div className="text-[11px] text-slate-400">Talla / Peso</div>
            <div className="font-mono text-[13px] font-semibold text-white tabular-nums mt-0.5 whitespace-nowrap">
              {player.height} cm · {player.weight} kg
            </div>
          </div>
          <div>
            <div className="text-[11px] text-slate-400">Pierna hábil</div>
            <div className="text-[13px] font-semibold text-white mt-0.5">{player.foot}</div>
          </div>
          <div>
            <div className="text-[11px] text-slate-400">Grupo sanguíneo</div>
            <div className="font-mono text-[13px] font-semibold text-[#F3D27A] mt-0.5">
              {player.medical.blood}
            </div>
          </div>
        </div>

        {!isOptimal && player.injuryData.diagnosis && (
          <button
            type="button"
            onClick={onGoToMedical}
            className="relative mt-3.5 w-full min-h-[44px] rounded-xl bg-white/8 hover:bg-white/12 transition-colors px-3 py-2.5 flex items-center justify-between gap-2 text-left"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-amber-300">
                Seguimiento Médico Activo
              </div>
              <div className="text-xs text-slate-200 leading-snug line-clamp-2 mt-0.5">
                {player.injuryData.diagnosis}
              </div>
            </div>
            <span className="text-xs font-semibold text-[#F3D27A] whitespace-nowrap shrink-0">
              Ver área →
            </span>
          </button>
        )}
      </section>

      {/* Pending Survey Alert — Shows Completed / Missing / Blocked tests for today */}
      {!surveysUpToDate && (
        <section
          className={`rounded-2xl border-2 p-3.5 space-y-2.5 ${
            answeredTodayCount === 0
              ? 'bg-rose-50 border-rose-400/90'
              : 'bg-amber-50 border-amber-400/90'
          }`}
        >
          <div className="flex items-start justify-between gap-2.5">
            <div className="flex items-start gap-2.5 min-w-0">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                  answeredTodayCount === 0
                    ? 'bg-rose-600 text-white'
                    : 'bg-amber-500 text-[#0B0D11]'
                }`}
              >
                <Clock className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div
                  className={`text-xs font-bold ${
                    answeredTodayCount === 0 ? 'text-rose-950' : 'text-amber-950'
                  }`}
                >
                  {answeredTodayCount === 0
                    ? `Tests de hoy pendientes (0/${dailyTests.scheduledCount})`
                    : `Tests hoy: ${answeredTodayCount} listo${answeredTodayCount === 1 ? '' : 's'} · ${dailyTests.missingScheduled.length} faltante${dailyTests.missingScheduled.length === 1 ? '' : 's'}${dailyTests.blockedScheduled.length > 0 ? ` · ${dailyTests.blockedScheduled.length} bloqueado` : ''}`}
                </div>
                <p
                  className={`text-[11px] mt-0.5 leading-snug ${
                    answeredTodayCount === 0 ? 'text-rose-900/90' : 'text-amber-900/90'
                  }`}
                >
                  {dailyTests.completedScheduled.length > 0
                    ? `Completados: ${dailyTests.completedScheduled.map((c) => c.shortName).join(', ')}.`
                    : 'Responde tus cuestionarios de la mañana y completa tus sesiones para habilitar el post-entreno.'}
                </p>
              </div>
            </div>
            <span
              className={`font-mono text-[11px] font-bold shrink-0 tabular-nums ${
                answeredTodayCount === 0 ? 'text-rose-900' : 'text-amber-900'
              }`}
            >
              {answeredTodayCount}/{dailyTests.scheduledCount}
            </span>
          </div>

          <div className="space-y-1.5">
            {pendingToday.map((item) => {
              const instName =
                SURVEY_SHORT_LABELS[item.instrument] ||
                MEDICAL_INSTRUMENTS.find((i) => i.key === item.instrument)?.name ||
                item.instrument;
              const isLocked = item.bucket === 'blocked';
              const goKinesio = item.availability.unlockTarget === 'kinesio';
              return (
                <div
                  key={item.instrument}
                  className={`rounded-xl bg-white border px-3 py-2 flex items-center justify-between gap-2 ${
                    isLocked
                      ? 'border-slate-200'
                      : answeredTodayCount === 0
                        ? 'border-rose-200'
                        : 'border-amber-200'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {isLocked ? (
                      <Lock className="w-4 h-4 shrink-0 text-amber-700" />
                    ) : (
                      <ClipboardCheck
                        className={`w-4 h-4 shrink-0 ${
                          answeredTodayCount === 0 ? 'text-rose-600' : 'text-amber-600'
                        }`}
                      />
                    )}
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-slate-900 truncate block">
                        {instName}
                      </span>
                      {isLocked && (
                        <span className="text-[10px] text-amber-900 block leading-snug">
                          {item.availability.missingReasons.length > 0
                            ? `Bloqueado · Falta: ${item.availability.missingReasons.join(' · ')}`
                            : 'Bloqueado · Sin entrenamiento ni kinesiología hoy'}
                        </span>
                      )}
                    </div>
                  </div>
                  {isLocked ? (
                    <button
                      type="button"
                      onClick={goKinesio ? onGoToKinesio : onGoToTraining}
                      className="min-h-[36px] px-3 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 transition-colors"
                    >
                      {goKinesio ? 'Ir a Kine' : 'Ir a Entreno'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenTest(item.instrument, TODAY)}
                      className={`min-h-[36px] px-3 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 transition-colors ${
                        answeredTodayCount === 0
                          ? 'bg-rose-600 text-white hover:bg-rose-700'
                          : 'bg-[#0B0D11] text-[#F3D27A] hover:bg-slate-800'
                      }`}
                    >
                      Responder
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Simple Daily Nutrition & Focus Quick Guide */}
      <section className="rounded-2xl bg-white border border-slate-200 p-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 tracking-tight">
              Tu Guía de Hoy
            </h3>
            <p className="text-[11px] text-slate-500">Nutrición, hidratación y enfoque mental</p>
          </div>
          <button
            type="button"
            onClick={onGoToMedical}
            className="min-h-[36px] px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 text-[11px] font-bold whitespace-nowrap shrink-0 transition-colors"
          >
            Abrir guía →
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-800">
              <Utensils className="w-3.5 h-3.5 text-[#C58F24] shrink-0" />
              Plato de Hoy
            </div>
            <div className="text-xs font-bold text-slate-900 mt-1 truncate">
              {nutritionPlan.dayType}
            </div>
            <div className="flex items-center gap-1 text-[11px] text-sky-700 font-medium mt-1">
              <Droplets className="w-3 h-3 shrink-0" />
              <span className="font-mono tabular-nums">Meta {nutritionPlan.hydrationGoalL} L agua</span>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-violet-800">
              <Brain className="w-3.5 h-3.5 text-violet-600 shrink-0" />
              Rutina Mental
            </div>
            <div className="text-xs font-semibold text-slate-900 mt-1 line-clamp-2 leading-snug">
              {player.psychology?.focusRoutine || 'Respiración 4-7-8 (2 min antes de salir)'}
            </div>
          </div>
        </div>
      </section>

      {/* Octagon Radar Profile */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4">
        <div className="flex items-center justify-between mb-1">
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 tracking-tight">
              Perfil Octagonal
            </h3>
            <p className="text-xs text-slate-500">Equilibrio técnico, táctico y físico (0–20)</p>
          </div>
          <span className="text-xs font-medium text-slate-500">{player.personality}</span>
        </div>

        <div className="my-1 -mx-1">
          <svg
            viewBox="0 0 320 256"
            className="w-full h-auto block"
            role="img"
            aria-label="Radar octagonal de atributos del jugador"
          >
            {/* Concentric octagon rings */}
            {rings.map((ratio) => {
              const pts = radarAxes
                .map((_, i) => {
                  const p = getPoint(i, ratio);
                  return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                })
                .join(' ');
              return (
                <polygon
                  key={ratio}
                  points={pts}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth={ratio === 1 ? '1.3' : '0.85'}
                />
              );
            })}
            {/* Axis spokes */}
            {radarAxes.map((_, i) => {
              const outer = getPoint(i, 1);
              return (
                <line
                  key={i}
                  x1={cx}
                  y1={cy}
                  x2={outer.x}
                  y2={outer.y}
                  stroke="#E2E8F0"
                  strokeWidth="0.85"
                />
              );
            })}
            {/* Filled radar polygon */}
            <polygon
              points={dataPolygon}
              fill="rgba(197, 143, 36, 0.22)"
              stroke="#C58F24"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Vertices & labels */}
            {radarAxes.map((axis, i) => {
              const pt = getPoint(i, Math.min(20, Math.max(2, axis.value)) / 20);
              const angle = (Math.PI * 2 * i) / 8 - Math.PI / 2;
              const cos = Math.cos(angle);
              const sin = Math.sin(angle);
              const isTop = i === 0;
              const isBottom = i === 4;
              const isSide = i === 2 || i === 6;

              const lblX = isTop || isBottom
                ? cx
                : isSide
                  ? cx + Math.sign(cos) * (maxR + 8)
                  : cx + Math.sign(cos) * 76;
              const labelY = isTop
                ? 14
                : isBottom
                  ? 236
                  : isSide
                    ? cy - 2
                    : cy + Math.sign(sin) * 74 - 2;
              const valueY = labelY + 11;
              const anchor = isTop || isBottom ? 'middle' : cos > 0 ? 'start' : 'end';

              return (
                <g key={axis.label}>
                  <circle cx={pt.x} cy={pt.y} r="3.2" fill="#0B0D11" stroke="#F3D27A" strokeWidth="1.5" />
                  <text
                    x={lblX}
                    y={labelY}
                    textAnchor={anchor}
                    fill="#334155"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {axis.label}
                  </text>
                  <text
                    x={lblX}
                    y={valueY}
                    textAnchor={anchor}
                    fill="#9A6B16"
                    fontSize="9.5"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {axis.value}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Destaca en / A mejorar */}
        <div className="mt-2 pt-3 border-t border-slate-100 grid grid-cols-2 gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 uppercase tracking-wider mb-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              Destaca en
            </div>
            <ul className="space-y-1">
              {strengths.map((s) => (
                <li key={s.name} className="flex items-center justify-between text-xs text-slate-700">
                  <span className="truncate pr-1">{s.name}</span>
                  <span className="font-mono font-bold text-emerald-700 tabular-nums">{s.value}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border-l border-slate-100 pl-3">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-700 uppercase tracking-wider mb-1.5">
              <TrendingDown className="w-3.5 h-3.5" />
              A potenciar
            </div>
            <ul className="space-y-1">
              {weaknesses.map((w) => (
                <li key={w.name} className="flex items-center justify-between text-xs text-slate-700">
                  <span className="truncate pr-1">{w.name}</span>
                  <span className="font-mono font-semibold text-slate-500 tabular-nums">{w.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Pitch Positions & Dual Tactical Roles */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3.5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 tracking-tight">
              Posiciones y Roles Tácticos
            </h3>
            <p className="text-xs text-slate-500">Dominio espacial en cancha (16 zonas)</p>
          </div>
          <Compass className="w-4 h-4 text-slate-400" />
        </div>

        {/* Horizontal 16-zone Pitch */}
        <div className="relative w-full aspect-[16/10] rounded-xl pitch-stripes-horiz overflow-hidden border border-emerald-900/40">
          {/* Pitch SVG lines */}
          <svg
            viewBox="0 0 160 100"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <rect x="4" y="4" width="152" height="92" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1" />
            <line x1="80" y1="4" x2="80" y2="96" stroke="rgba(255,255,255,0.42)" strokeWidth="1" />
            <circle cx="80" cy="50" r="14" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1" />
            <circle cx="80" cy="50" r="1.4" fill="rgba(255,255,255,0.6)" />
            <rect x="4" y="24" width="22" height="52" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1" />
            <rect x="4" y="37" width="8" height="26" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1" />
            <rect x="134" y="24" width="22" height="52" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1" />
            <rect x="148" y="37" width="8" height="26" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1" />
          </svg>

          {/* 16 Position Markers */}
          {POSITIONS_CATALOG.map((pos) => {
            const level = player.positions[pos.code];
            const isPrimary = pos.code === player.posCode;
            if (!level) {
              return (
                <div
                  key={pos.code}
                  style={{ left: `${pos.coord.x}%`, top: `${pos.coord.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white/15"
                  title={pos.label}
                />
              );
            }
            const colorCls =
              level === 'Natural'
                ? 'bg-emerald-400 text-[#0B0D11] border-white'
                : level === 'Eficaz'
                  ? 'bg-[#F3D27A] text-[#0B0D11] border-white'
                  : 'bg-amber-500 text-white border-white/80';

            return (
              <div
                key={pos.code}
                style={{ left: `${pos.coord.x}%`, top: `${pos.coord.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                title={`${pos.label} · ${level}`}
              >
                <span
                  className={`${colorCls} ${
                    isPrimary ? 'w-6 h-6 ring-2 ring-white/80' : 'w-4 h-4'
                  } rounded-full border flex items-center justify-center font-mono text-[8px] font-bold shadow-sm`}
                >
                  {isPrimary ? pos.short.split(' ')[0] : ''}
                </span>
              </div>
            );
          })}

          <div className="absolute bottom-1.5 left-2 right-2 flex items-center justify-between text-[9px] text-white/80 font-medium">
            <span>Ataque →</span>
            <span>Natural · Eficaz · Competente</span>
          </div>
        </div>

        {/* Dual Roles: CP & SP */}
        <div className="grid grid-cols-1 gap-2.5">
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                Con Balón (CP)
              </span>
              <span className="font-mono text-[11px] font-bold text-slate-900">
                {getRoleShortAbbr(player.roleCP)}
              </span>
            </div>
            <div className="text-xs font-semibold text-slate-900 mt-1">{player.roleCP}</div>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
              {ROLE_DESCRIPTIONS_CP[player.roleCP] || 'Rol asignado en fase ofensiva con posesión.'}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
                Sin Balón (SP)
              </span>
              <span className="font-mono text-[11px] font-bold text-slate-900">
                {getRoleShortAbbr(player.roleSP)}
              </span>
            </div>
            <div className="text-xs font-semibold text-slate-900 mt-1">{player.roleSP}</div>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
              {ROLE_DESCRIPTIONS_SP[player.roleSP] || 'Rol asignado en fase defensiva y presión.'}
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Attributes with Category Switcher */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 tracking-tight">
              Atributos del Jugador
            </h3>
            <p className="text-xs text-slate-500">Estrella dorada = clave para {posObj.line}</p>
          </div>
          <Activity className="w-4 h-4 text-slate-400" />
        </div>

        <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl mb-3">
          {(
            [
              { id: 'tecnico', label: 'Técnico' },
              { id: 'mental', label: 'Mental' },
              { id: 'fisico', label: 'Físico' },
            ] as { id: AttrCategory; label: string }[]
          ).map((tab) => {
            const active = attrCat === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setAttrCat(tab.id)}
                className={`min-h-[44px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#0B0D11] text-[#F3D27A] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          {ATTR_SCHEMA[attrCat].map((attrName) => {
            const val = player.stats[attrCat][attrName] ?? 10;
            const isKey = keyAttrs.has(attrName);
            const pct = Math.min(100, Math.round((val / 20) * 100));
            const barColor =
              val >= 15 ? 'bg-emerald-600' : val >= 12 ? 'bg-[#C58F24]' : 'bg-slate-400';

            return (
              <div key={attrName} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={`flex items-center gap-1.5 ${
                      isKey ? 'font-semibold text-slate-900' : 'text-slate-600'
                    }`}
                  >
                    {isKey && <Star className="w-3 h-3 text-[#C58F24] fill-[#C58F24] shrink-0" />}
                    {attrName}
                  </span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">{val}</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${barColor} transition-all duration-200`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Compact Personal & Emergency Info */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
          <UserCheck className="w-4 h-4 text-[#C58F24]" />
          Ficha de Contacto y Control
        </div>
        <div className="space-y-2 text-xs text-slate-600">
          <div className="flex items-center justify-between py-1 border-b border-slate-100">
            <span>Teléfono jugador</span>
            <span className="font-mono text-slate-900 flex items-center gap-1">
              <Phone className="w-3 h-3 text-slate-400" />
              {player.phone}
            </span>
          </div>
          <div className="flex items-center justify-between py-1 border-b border-slate-100">
            <span>Emergencia ({player.emergency.relation})</span>
            <span className="font-mono text-slate-900">{player.emergency.phone}</span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span>Último chequeo médico</span>
            <span className="font-mono text-slate-900">{player.medical.lastCheck}</span>
          </div>
        </div>
      </section>
    </div>
  );
};
