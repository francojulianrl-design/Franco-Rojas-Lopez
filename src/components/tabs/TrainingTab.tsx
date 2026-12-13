import React from 'react';
import {
  Calendar,
  Clock,
  Dumbbell,
  ExternalLink,
  Flame,
  Layers,
  Target,
  Trophy,
  User,
  Users,
} from 'lucide-react';
import {
  Player,
  ScheduledMatch,
  TODAY,
  TrainingSession,
  formatShortDateEs,
  getDecemberDateStrip,
} from '../../data/clubData';

interface TrainingTabProps {
  player: Player;
  groupTrainings: TrainingSession[];
  scheduledMatches: ScheduledMatch[];
  selectedDate: string;
  onSelectDate: (iso: string) => void;
}

function getLoadStyle(load: string): string {
  if (load === 'Alta') return 'text-rose-700';
  if (load === 'Media') return 'text-amber-700';
  return 'text-emerald-700';
}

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
              <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">{act.description}</p>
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

      {session.media?.url && (
        <a
          href={session.media.url}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] w-full rounded-xl bg-slate-100 hover:bg-slate-200/80 transition-colors px-3 py-2 flex items-center justify-between text-xs font-semibold text-slate-800"
        >
          <span className="truncate">{session.media.label || 'Ver material de referencia'}</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#C58F24]" />
        </a>
      )}
    </article>
  );
};

export const TrainingTab: React.FC<TrainingTabProps> = ({
  player,
  groupTrainings,
  scheduledMatches,
  selectedDate,
  onSelectDate,
}) => {
  const days = getDecemberDateStrip();
  const groupForDay = groupTrainings.filter((g) => g.date === selectedDate);
  const indivForDay = player.individualTrainings.filter((i) => i.date === selectedDate);
  const matchForDay = scheduledMatches.find((m) => m.date === selectedDate);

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
                          className={`w-2.5 h-full rounded-full ${
                            active ? 'bg-emerald-400' : 'bg-emerald-600'
                          }`}
                        />
                      )}
                      {hasIndiv && (
                        <span
                          className={`w-2.5 h-full rounded-full ${
                            active ? 'bg-[#F3D27A]' : 'bg-[#C58F24]'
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
        {!matchForDay && groupForDay.length === 0 && indivForDay.length === 0 && (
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
    </div>
  );
};
