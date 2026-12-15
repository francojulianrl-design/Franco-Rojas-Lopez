import React, { useState } from 'react';
import {
  Activity,
  Calendar,
  Clock,
  Dumbbell,
  ExternalLink,
  Flame,
  Layers,
  Play,
  Target,
  Timer,
  Trophy,
  User,
  Users,
  X,
} from 'lucide-react';
import {
  Player,
  ScheduledMatch,
  ScheduledPhysicalTest,
  TODAY,
  TrainingSession,
  formatShortDateEs,
  getDecemberDateStrip,
  getScheduledPhysicalTestsForDate,
  getVideoEmbedInfo,
  isStaffOnlyPhysicalEntry,
} from '../../data/clubData';

interface TrainingTabProps {
  player: Player;
  groupTrainings: TrainingSession[];
  scheduledMatches: ScheduledMatch[];
  scheduledPhysicalTests: ScheduledPhysicalTest[];
  selectedDate: string;
  onSelectDate: (iso: string) => void;
}

function getLoadStyle(load: string): string {
  if (load === 'Alta') return 'text-rose-700';
  if (load === 'Media') return 'text-amber-700';
  return 'text-emerald-700';
}

const ActivityVideoPreview: React.FC<{ url?: string; title: string }> = ({ url, title }) => {
  const [open, setOpen] = useState(false);
  const info = getVideoEmbedInfo(url);
  if (!info) return null;

  if (info.kind === 'link') {
    return (
      <a
        href={info.original}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-300/70 text-[11px] font-bold text-amber-900 hover:bg-[#0B0D11] hover:text-[#F3D27A] hover:border-[#0B0D11] transition-colors"
      >
        <Play className="w-3 h-3 fill-current shrink-0" />
        <span>Ver video</span>
        <ExternalLink className="w-3 h-3 shrink-0" />
      </a>
    );
  }

  return (
    <div className="mt-2 space-y-2">
      <div className="flex items-center gap-2 flex-wrap">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-300/70 text-[11px] font-bold text-amber-900 hover:bg-[#0B0D11] hover:text-[#F3D27A] hover:border-[#0B0D11] transition-colors"
        >
          {open ? <X className="w-3 h-3 shrink-0" /> : <Play className="w-3 h-3 fill-current shrink-0" />}
          <span>{open ? 'Ocultar video' : 'Ver video'}</span>
        </button>
        <a
          href={info.original}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-slate-900"
        >
          <span>Abrir enlace</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
      {open && (
        <div className="rounded-lg overflow-hidden bg-[#0B0D11] border border-slate-200">
          {info.kind === 'iframe' ? (
            <iframe
              src={info.src}
              title={`Video: ${title}`}
              className="w-full aspect-video border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              referrerPolicy="no-referrer"
            />
          ) : (
            <video src={info.src} controls className="w-full max-h-56 bg-black" />
          )}
        </div>
      )}
    </div>
  );
};

const SessionCard: React.FC<{
  session: TrainingSession;
  scopeLabel: string;
  isIndividual?: boolean;
}> = ({ session, scopeLabel, isIndividual = false }) => {
  return (
    <article className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            {isIndividual ? (
              <User className="w-3.5 h-3.5 text-[#C58F24]" />
            ) : (
              <Users className="w-3.5 h-3.5 text-slate-600" />
            )}
            <span>{scopeLabel}</span>
            <span>·</span>
            <span className={getLoadStyle(session.load)}>Carga {session.load}</span>
          </div>
          <h4 className="font-display text-base font-bold text-slate-900 mt-1 leading-snug">
            {session.title}
          </h4>
        </div>
        <div className="text-right shrink-0">
          <div className="flex items-center gap-1 text-[11px] font-mono text-slate-500">
            <Clock className="w-3 h-3" />
            <span>{session.turn}</span>
          </div>
        </div>
      </div>

      {/* Exercise Timeline */}
      <div className="space-y-2.5 pt-1">
        {session.activities.map((act, idx) => (
          <div
            key={`${session.id}_${idx}`}
            className="rounded-xl bg-slate-50 border border-slate-200/70 p-3 flex items-start gap-3"
          >
            <div className="w-6 h-6 rounded-lg bg-[#0B0D11] text-[#F3D27A] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
              {idx + 1}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                <span className="font-semibold text-slate-700">{act.type}</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {act.measureValue}
                </span>
              </div>
              <div className="text-xs font-semibold text-slate-900 mt-0.5">{act.exercise}</div>
              {act.description && (
                <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">{act.description}</p>
              )}
              <ActivityVideoPreview url={act.videoUrl} title={act.exercise} />
            </div>
          </div>
        ))}
      </div>

      {session.notes && (
        <p className="text-xs text-slate-600 pt-2 border-t border-slate-100 leading-relaxed">
          <span className="font-semibold text-slate-800">Nota técnica: </span>
          {session.notes}
        </p>
      )}
    </article>
  );
};

export const TrainingTab: React.FC<TrainingTabProps> = ({
  player,
  groupTrainings,
  scheduledMatches,
  scheduledPhysicalTests,
  selectedDate,
  onSelectDate,
}) => {
  const days = getDecemberDateStrip();
  const groupForDay = groupTrainings.filter((g) => g.date === selectedDate);
  const indivForDay = player.individualTrainings.filter((i) => i.date === selectedDate);
  const matchForDay = scheduledMatches.find((m) => m.date === selectedDate);
  const physScheduledForDay = getScheduledPhysicalTestsForDate(
    scheduledPhysicalTests,
    selectedDate,
    player.id
  );
  const visiblePhysicalTests = player.physicalTests.filter((pt) => !isStaffOnlyPhysicalEntry(pt));

  return (
    <div className="space-y-4 pb-6">
      {/* Training Profile Summary Hero */}
      <section className="rounded-2xl bg-[#0B0D11] text-white p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F3D27A]">
              <Target className="w-3.5 h-3.5" />
              Plan Semanal del Jugador
            </div>
            <h2 className="font-display text-lg font-bold text-white mt-1 leading-tight">
              {player.trainingProfile.objective}
            </h2>
          </div>
          <div className="text-right shrink-0">
            <div className="text-[10px] uppercase tracking-wider text-slate-400">Carga</div>
            <div className="flex items-center justify-end gap-1 font-display text-base font-bold text-[#F3D27A]">
              <Flame className="w-4 h-4" />
              {player.trainingProfile.workload}
            </div>
          </div>
        </div>

        <div className="mt-3.5 pt-3 border-t border-white/10 grid grid-cols-2 gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <Users className="w-4 h-4 text-[#F3D27A] shrink-0" />
            <div>
              <div className="font-mono font-bold text-white tabular-nums">
                {groupTrainings.length} sesiones
              </div>
              <div className="text-[10px] text-slate-400">Plan grupal diciembre</div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <Dumbbell className="w-4 h-4 text-[#F3D27A] shrink-0" />
            <div>
              <div className="font-mono font-bold text-white tabular-nums">
                {player.individualTrainings.length} asignadas
              </div>
              <div className="text-[10px] text-slate-400">Trabajo individual</div>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Date Scroller */}
      <section className="space-y-2">
        <div className="flex items-center justify-between px-0.5">
          <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#C58F24]" />
            Agenda de Entrenamientos
          </span>
          <span className="text-[11px] font-mono text-slate-500">
            {formatShortDateEs(selectedDate)}
          </span>
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {days.map((d) => {
            const active = d.iso === selectedDate;
            const isToday = d.iso === TODAY;
            const hasGroup = groupTrainings.some((g) => g.date === d.iso);
            const hasIndiv = player.individualTrainings.some((i) => i.date === d.iso);
            const hasMatch = scheduledMatches.some((m) => m.date === d.iso);
            const hasPhys = getScheduledPhysicalTestsForDate(
              scheduledPhysicalTests,
              d.iso,
              player.id
            ).length > 0;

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
                <span className="h-1 w-6 rounded-full overflow-hidden flex gap-0.5 justify-center">
                  {hasMatch ? (
                    <span className="w-full h-full bg-[#C58F24]" />
                  ) : (
                    <>
                      {hasGroup && (
                        <span
                          className={`w-2 h-full rounded-full ${
                            active ? 'bg-emerald-400' : 'bg-emerald-600'
                          }`}
                        />
                      )}
                      {hasIndiv && (
                        <span
                          className={`w-2 h-full rounded-full ${
                            active ? 'bg-[#F3D27A]' : 'bg-[#C58F24]'
                          }`}
                        />
                      )}
                      {hasPhys && (
                        <span
                          className={`w-2 h-full rounded-full ${
                            active ? 'bg-sky-300' : 'bg-sky-500'
                          }`}
                        />
                      )}
                    </>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Matchday Notice if selected date is matchday */}
      {matchForDay && (
        <section className="rounded-2xl bg-emerald-950 text-white p-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#F3D27A] uppercase tracking-wider">
              <Trophy className="w-3.5 h-3.5" />
              Día de Partido · {matchForDay.competition}
            </div>
            <div className="font-display text-base font-bold mt-0.5">
              vs {matchForDay.rival} ({matchForDay.venue})
            </div>
            <div className="text-xs text-emerald-200 mt-0.5 font-mono">
              Inicio {matchForDay.time} hrs
            </div>
          </div>
        </section>
      )}

      {/* Sessions for selected day */}
      <div className="space-y-3">
        {indivForDay.map((s) => (
          <SessionCard key={s.id} session={s} scopeLabel="Sesión Individual" isIndividual />
        ))}
        {groupForDay.map((s) => (
          <SessionCard key={s.id} session={s} scopeLabel="Sesión Grupal" />
        ))}
        {!matchForDay &&
          groupForDay.length === 0 &&
          indivForDay.length === 0 &&
          physScheduledForDay.length === 0 && (
            <div className="rounded-2xl bg-white border border-slate-200 p-6 text-center">
              <Layers className="w-6 h-6 text-slate-300 mx-auto mb-2" />
              <div className="text-sm font-semibold text-slate-800">
                Jornada de descanso o regeneración
              </div>
              <p className="text-xs text-slate-500 mt-1">
                No hay sesiones programadas para el {formatShortDateEs(selectedDate)}.
              </p>
            </div>
          )}
      </div>

      {/* Scheduled Physical Tests on Selected Date */}
      {physScheduledForDay.length > 0 && (
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
            <Timer className="w-4 h-4 text-[#C58F24]" />
            Pruebas Físicas del Día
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
              {pt.notes && <p className="text-[11px] text-slate-600">{pt.notes}</p>}
              <div className="text-[10px] text-slate-500">Evaluador: {pt.evaluator}</div>
            </div>
          ))}
        </section>
      )}

      {/* Upcoming Individual Plan Preview */}
      {player.individualTrainings.length > 0 && (
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-slate-900">
              Tus Sesiones Individuales
            </h3>
            <span className="font-mono text-xs text-slate-500">
              {player.individualTrainings.length} total
            </span>
          </div>
          {player.individualTrainings.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectDate(s.date)}
              className="w-full min-h-[44px] rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors p-3 text-left flex items-center justify-between gap-2 border border-slate-200/70"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-[#9A6B16] font-semibold">
                  {formatShortDateEs(s.date)} · {s.turn}
                </div>
                <div className="text-xs font-semibold text-slate-900 truncate mt-0.5">
                  {s.title}
                </div>
              </div>
              <span className="text-xs font-semibold text-slate-500 shrink-0">Ver →</span>
            </button>
          ))}
        </section>
      )}

      {/* Physical Results (Unified Pruebas Físicas with individual grading) */}
      {visiblePhysicalTests.length > 0 && (() => {
        type MobilePhysCard = {
          id: string;
          title: string;
          date: string;
          headline: string;
          grade: string;
          tone: 'great' | 'good' | 'warn' | 'alert';
          meaning: string;
          evaluator: string;
          notes?: string;
        };

        const toneBadgeCls = (tone: MobilePhysCard['tone']) =>
          tone === 'great'
            ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
            : tone === 'good'
              ? 'bg-sky-100 text-sky-800 border-sky-200'
              : tone === 'warn'
                ? 'bg-amber-100 text-amber-800 border-amber-200'
                : 'bg-rose-100 text-rose-800 border-rose-200';

        const cards: MobilePhysCard[] = [];
        visiblePhysicalTests.forEach((pt, idx) => {
          const cat = pt.category || 'standard';
          const baseKey = pt.id || `${pt.date}_${idx}`;
          if (cat !== 'standard') {
            const statusText =
              pt.fvSprint?.deficit ||
              pt.forcePlatform?.status ||
              pt.nordBord?.status ||
              pt.forceFrame?.status ||
              'Evaluado';
            const tone: MobilePhysCard['tone'] =
              statusText === 'Alerta'
                ? 'alert'
                : statusText === 'Precaución' ||
                    statusText === 'Déficit de Fuerza' ||
                    statusText === 'Déficit de Velocidad'
                  ? 'warn'
                  : statusText === 'Óptimo' || statusText === 'Equilibrado'
                    ? 'great'
                    : 'good';
            const subNote =
              pt.fvSprint?.recommendation ||
              pt.nordBord?.interpretation ||
              pt.forceFrame?.interpretation ||
              '';
            cards.push({
              id: baseKey,
              title: pt.protocolLabel || 'Prueba Física',
              date: pt.date,
              headline: pt.summaryLine || 'Evaluado',
              grade: statusText,
              tone,
              meaning: subNote,
              evaluator: pt.evaluator,
              notes: pt.notes,
            });
            return;
          }

          if (pt.sprint30 > 0) {
            const v = pt.sprint30;
            const tone: MobilePhysCard['tone'] =
              v <= 4.05 ? 'great' : v <= 4.3 ? 'good' : v <= 4.55 ? 'warn' : 'alert';
            const grade =
              v <= 4.05 ? 'Excelente' : v <= 4.3 ? 'Bueno' : v <= 4.55 ? 'Atención' : 'A mejorar';
            const meaning =
              v <= 4.05
                ? 'Muy rápido en 30 metros.'
                : v <= 4.3
                  ? 'Buena velocidad en 30 metros.'
                  : 'Velocidad en 30 metros mejorable.';
            cards.push({
              id: `${baseKey}_s30`,
              title: 'Velocidad 30m',
              date: pt.date,
              headline: `${v}s`,
              grade,
              tone,
              meaning,
              evaluator: pt.evaluator,
              notes: pt.notes,
            });
          }

          if (pt.yoyo > 0) {
            const v = pt.yoyo;
            const tone: MobilePhysCard['tone'] =
              v >= 19 ? 'great' : v >= 16 ? 'good' : v >= 13 ? 'warn' : 'alert';
            const grade =
              v >= 19 ? 'Excelente' : v >= 16 ? 'Bueno' : v >= 13 ? 'Atención' : 'A mejorar';
            const meaning =
              v >= 19
                ? 'Gran resistencia para todo el partido.'
                : v >= 16
                  ? 'Buena base de resistencia.'
                  : 'Resistencia por mejorar.';
            cards.push({
              id: `${baseKey}_yoyo`,
              title: 'Resistencia (Test Yo-Yo)',
              date: pt.date,
              headline: `Nv ${v}`,
              grade,
              tone,
              meaning,
              evaluator: pt.evaluator,
              notes: pt.notes,
            });
          }

          if (pt.cmj > 0) {
            const v = pt.cmj;
            const tone: MobilePhysCard['tone'] =
              v >= 40 ? 'great' : v >= 34 ? 'good' : v >= 28 ? 'warn' : 'alert';
            const grade =
              v >= 40 ? 'Excelente' : v >= 34 ? 'Bueno' : v >= 28 ? 'Atención' : 'A mejorar';
            const meaning =
              v >= 40
                ? 'Gran potencia de salto vertical.'
                : v >= 34
                  ? 'Salto vertical adecuado.'
                  : 'Salto vertical mejorable.';
            cards.push({
              id: `${baseKey}_cmj`,
              title: 'Salto Vertical (CMJ)',
              date: pt.date,
              headline: `${v} cm`,
              grade,
              tone,
              meaning,
              evaluator: pt.evaluator,
              notes: pt.notes,
            });
          }

          if (pt.agility > 0) {
            const v = pt.agility;
            const tone: MobilePhysCard['tone'] =
              v <= 9.6 ? 'great' : v <= 10.4 ? 'good' : v <= 11.2 ? 'warn' : 'alert';
            const grade =
              v <= 9.6 ? 'Excelente' : v <= 10.4 ? 'Bueno' : v <= 11.2 ? 'Atención' : 'A mejorar';
            const meaning =
              v <= 9.6
                ? 'Muy ágil en cambios de dirección.'
                : v <= 10.4
                  ? 'Buena agilidad en giros y frenadas.'
                  : 'Agilidad mejorable.';
            cards.push({
              id: `${baseKey}_ag`,
              title: 'Agilidad (T-Test)',
              date: pt.date,
              headline: `${v}s`,
              grade,
              tone,
              meaning,
              evaluator: pt.evaluator,
              notes: pt.notes,
            });
          }

          if (pt.fat > 0) {
            const v = pt.fat;
            const tone: MobilePhysCard['tone'] =
              v >= 8 && v <= 12
                ? 'great'
                : (v >= 6.5 && v < 8) || (v > 12 && v <= 14.5)
                  ? 'warn'
                  : 'alert';
            const grade = tone === 'great' ? 'Óptimo' : tone === 'warn' ? 'Atención' : 'A mejorar';
            const meaning =
              tone === 'great'
                ? 'Composición corporal en rango óptimo.'
                : 'Revisar referencia junto al área de Nutrición.';
            cards.push({
              id: `${baseKey}_fat`,
              title: '% Grasa Corporal',
              date: pt.date,
              headline: `${v}%`,
              grade,
              tone,
              meaning,
              evaluator: pt.evaluator,
              notes: pt.notes,
            });
          }

          (pt.extras || []).forEach((ext, eIdx) => {
            if (!ext?.name || !ext?.value) return;
            cards.push({
              id: `${baseKey}_ext_${eIdx}`,
              title: ext.name,
              date: pt.date,
              headline: `${ext.value}${ext.unit ? ` ${ext.unit}` : ''}`,
              grade: 'Evaluado',
              tone: 'good',
              meaning: 'Prueba física personalizada registrada.',
              evaluator: pt.evaluator,
              notes: pt.notes,
            });
          });
        });

        if (cards.length === 0) return null;

        return (
          <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Tus Pruebas Físicas
                </h3>
                <p className="text-[11px] text-slate-500">
                  Resultados y calificaciones individuales
                </p>
              </div>
              <Activity className="w-4 h-4 text-[#C58F24]" />
            </div>

            <div className="space-y-2.5">
              {cards.slice(0, 12).map((c) => (
                <div
                  key={c.id}
                  className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900">{c.title}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${toneBadgeCls(c.tone)}`}
                    >
                      {c.grade}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="font-mono text-sm font-bold text-slate-900 leading-snug">
                      {c.headline}
                    </div>
                    <span className="font-mono text-[10px] text-slate-500 shrink-0">
                      {formatShortDateEs(c.date)}
                    </span>
                  </div>
                  {c.meaning && (
                    <p className="text-[11px] text-slate-600 leading-snug">{c.meaning}</p>
                  )}
                  <div className="text-[10px] text-slate-500 truncate">
                    {c.evaluator}
                    {c.notes ? ` · ${c.notes}` : ''}
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })()}
    </div>
  );
};
