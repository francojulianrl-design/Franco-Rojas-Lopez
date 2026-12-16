import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Clock,
  Dumbbell,
  Flame,
  Layers,
  Lock,
  Target,
  Timer,
  Trophy,
  User,
  Users,
} from 'lucide-react';
import {
  KinesioSession,
  Player,
  ScheduledMatch,
  ScheduledPhysicalTest,
  TODAY,
  TrainingSession,
  computePlayerGroupTrainingGrade,
  formatShortDateEs,
  getDecemberDateStrip,
  getGroupSessionCompletedAt,
  getPlayerGradeInGroupSession,
  getPlayerTrainingStatusForDate,
  getScheduledPhysicalTestsForDate,
  hasPlayerAnsweredTestOnDate,
  isGroupSessionCompletedByPlayer,
  isStaffOnlyPhysicalEntry,
} from '../../data/clubData';
import { PlayerVideoPreview } from '../PlayerVideoPreview';

interface TrainingTabProps {
  player: Player;
  isSoloPlayer?: boolean;
  groupTrainings: TrainingSession[];
  groupRecoverySessions: KinesioSession[];
  scheduledMatches: ScheduledMatch[];
  scheduledPhysicalTests: ScheduledPhysicalTest[];
  selectedDate: string;
  onSelectDate: (iso: string) => void;
  onMarkTrainingComplete: (scope: 'individual' | 'group', sessionId: string) => void;
  onOpenPostTrainingTest: (dateIso: string) => void;
  onGoToKinesio: () => void;
}

function getLoadStyle(load: string): string {
  if (load === 'Alta') return 'text-rose-700';
  if (load === 'Media') return 'text-amber-700';
  return 'text-emerald-700';
}



function getGradePillClasses(grade: number): string {
  if (grade >= 6.0) return 'bg-emerald-100 text-emerald-800 border-emerald-200';
  if (grade >= 5.0) return 'bg-sky-100 text-sky-800 border-sky-200';
  if (grade >= 4.0) return 'bg-amber-100 text-amber-800 border-amber-200';
  return 'bg-rose-100 text-rose-800 border-rose-200';
}

const SessionCard: React.FC<{
  session: TrainingSession;
  scopeLabel: string;
  isIndividual?: boolean;
  isCompleted: boolean;
  completedAt?: string;
  playerGrade?: number | null;
  onConfirmComplete?: () => void;
}> = ({
  session,
  scopeLabel,
  isIndividual = false,
  isCompleted,
  completedAt,
  playerGrade = null,
  onConfirmComplete,
}) => {
  const [confirming, setConfirming] = useState(false);

  return (
    <article
      className={`rounded-2xl bg-white border p-4 space-y-3 ${
        isCompleted ? 'border-emerald-300 ring-1 ring-emerald-200/60' : 'border-slate-200'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center flex-wrap gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            {isIndividual ? (
              <User className="w-3.5 h-3.5 text-[#C58F24]" />
            ) : (
              <Users className="w-3.5 h-3.5 text-slate-600" />
            )}
            <span>{scopeLabel}</span>
            <span>·</span>
            <span className={getLoadStyle(session.load)}>Carga {session.load}</span>
            <span
              className={`ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold normal-case tracking-normal border ${
                isCompleted
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border-amber-200'
              }`}
            >
              {isCompleted ? (
                <>
                  <Lock className="w-2.5 h-2.5" />
                  Completado
                </>
              ) : (
                'Pendiente'
              )}
            </span>
            {!isIndividual && playerGrade !== null && (
              <span
                className={`ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold normal-case tracking-normal border ${getGradePillClasses(playerGrade)}`}
              >
                Nota {playerGrade.toFixed(1)} / 7.0
              </span>
            )}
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

      {/* Exercise Timeline — always visible and playable even after marking completed */}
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
              <PlayerVideoPreview url={act.videoUrl} title={act.exercise} />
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

      {/* Irreversible Completion Control / Read-Only Completed Status */}
      <div className="pt-2 border-t border-slate-100">
        {isCompleted ? (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
              <Lock className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
              <span>
                Completado y enviado (no modificable)
                {completedAt ? ` · ${formatShortDateEs(completedAt)}` : ''}
              </span>
            </div>
            <p className="text-[11px] text-emerald-700/90 leading-snug">
              Puedes seguir viendo todos los ejercicios y videos si necesitas revisarlos o terminarlos.
            </p>
          </div>
        ) : onConfirmComplete ? (
          confirming ? (
            <div className="rounded-xl bg-amber-50 border border-amber-300 p-3 space-y-2.5">
              <p className="text-[11px] font-semibold text-amber-950 leading-snug">
                ¿Confirmar sesión completada? Una vez enviada no podrás modificar el estado, pero seguirás viendo todos los ejercicios y videos.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setConfirming(false)}
                  className="min-h-[44px] px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirming(false);
                    onConfirmComplete();
                  }}
                  className="min-h-[44px] px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Confirmar
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="w-full min-h-[44px] px-4 rounded-xl bg-[#0B0D11] hover:bg-slate-800 text-[#F3D27A] text-xs font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <Circle className="w-4 h-4 shrink-0" />
              <span>Marcar sesión como completada</span>
            </button>
          )
        ) : null}
      </div>
    </article>
  );
};

export const TrainingTab: React.FC<TrainingTabProps> = ({
  player,
  isSoloPlayer = false,
  groupTrainings,
  groupRecoverySessions,
  scheduledMatches,
  scheduledPhysicalTests,
  selectedDate,
  onSelectDate,
  onMarkTrainingComplete,
  onOpenPostTrainingTest,
  onGoToKinesio,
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
  const groupGrade = computePlayerGroupTrainingGrade(player.id, groupTrainings);
  const completedIndCount = player.individualTrainings.filter((i) => i.completed).length;
  const dayStatus = getPlayerTrainingStatusForDate(
    player,
    groupTrainings,
    selectedDate,
    groupRecoverySessions
  );
  const srpeAnswered = hasPlayerAnsweredTestOnDate(player, 'srpe', selectedDate);

  return (
    <div className="space-y-4 pb-6">
      {/* Training Profile Summary Hero */}
      <section className="rounded-2xl bg-[#0B0D11] text-white p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F3D27A]">
              <Target className="w-3.5 h-3.5" />
              Preparación Física · Plan Semanal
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

        {isSoloPlayer ? (
          <div className="mt-3.5 pt-3 border-t border-white/10 grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-1.5 text-slate-300">
              <Dumbbell className="w-4 h-4 text-[#F3D27A] shrink-0" />
              <div className="min-w-0">
                <div className="font-mono font-bold text-white tabular-nums">
                  {completedIndCount}/{player.individualTrainings.length}
                </div>
                <div className="text-[10px] text-slate-400 truncate">Sesiones individuales</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-slate-300">
              <Activity className="w-4 h-4 text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <div className="font-mono font-bold text-white tabular-nums">
                  {visiblePhysicalTests.length} eval.
                </div>
                <div className="text-[10px] text-slate-400 truncate">Pruebas físicas</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-3.5 pt-3 border-t border-white/10 grid grid-cols-3 gap-2 text-xs">
            <div className="flex items-center gap-1.5 text-slate-300">
              <Award className="w-4 h-4 text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <div className="font-mono font-bold text-white tabular-nums">
                  {groupGrade.count > 0 ? `${groupGrade.avgText} / 7` : '—'}
                </div>
                <div className="text-[10px] text-slate-400 truncate">
                  {groupGrade.count > 0 ? `Grupal (${groupGrade.count})` : 'Nota grupal'}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-slate-300">
              <Users className="w-4 h-4 text-[#F3D27A] shrink-0" />
              <div className="min-w-0">
                <div className="font-mono font-bold text-white tabular-nums">
                  {groupTrainings.length} ses.
                </div>
                <div className="text-[10px] text-slate-400 truncate">Plan grupal</div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-slate-300">
              <Dumbbell className="w-4 h-4 text-[#F3D27A] shrink-0" />
              <div className="min-w-0">
                <div className="font-mono font-bold text-white tabular-nums">
                  {completedIndCount}/{player.individualTrainings.length}
                </div>
                <div className="text-[10px] text-slate-400 truncate">Ind. comp.</div>
              </div>
            </div>
          </div>
        )}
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
          <SessionCard
            key={s.id}
            session={s}
            scopeLabel="Sesión Individual"
            isIndividual
            isCompleted={Boolean(s.completed)}
            completedAt={s.completedAt}
            onConfirmComplete={() => onMarkTrainingComplete('individual', s.id)}
          />
        ))}
        {groupForDay.map((s) => (
          <SessionCard
            key={s.id}
            session={s}
            scopeLabel="Sesión Grupal"
            isCompleted={isGroupSessionCompletedByPlayer(s, player.id)}
            completedAt={getGroupSessionCompletedAt(s, player.id)}
            playerGrade={getPlayerGradeInGroupSession(s, player.id)}
            onConfirmComplete={() => onMarkTrainingComplete('group', s.id)}
          />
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

      {/* Post-Training s-RPE Unlock Status Card */}
      {dayStatus.hasSessions && (
        <section
          className={`rounded-2xl border p-4 space-y-2.5 ${
            dayStatus.allCompleted
              ? srpeAnswered
                ? 'bg-emerald-50 border-emerald-200'
                : 'bg-[#0B0D11] text-white border-[#C58F24]/60'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          {dayStatus.allCompleted ? (
            srpeAnswered ? (
              <div className="flex items-center justify-between gap-2.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                    <span>Entrenamiento y Test Post-Entreno listos</span>
                  </div>
                  <p className="text-[11px] text-emerald-700 mt-0.5">
                    Tu respuesta de esfuerzo (s-RPE) ya fue enviada y quedó en solo lectura.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenPostTrainingTest(selectedDate)}
                  className="min-h-[40px] px-3 rounded-xl bg-white hover:bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold shrink-0 transition-colors"
                >
                  Ver enviado
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center shrink-0">
                    <ClipboardCheck className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#F3D27A]">
                      ¡Entrenamiento listo! Test Post-Entreno habilitado
                    </div>
                    <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                      Ya completaste todas tus sesiones del {formatShortDateEs(selectedDate)}. Responde ahora tu carga de esfuerzo (s-RPE).
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenPostTrainingTest(selectedDate)}
                  className="w-full min-h-[44px] px-4 rounded-xl bg-[#C58F24] hover:bg-[#b5811d] text-[#0B0D11] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Responder Test Post-Entreno (s-RPE)</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            )
          ) : (
            <div className="space-y-2.5">
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-100 border border-amber-200 text-amber-700 flex items-center justify-center shrink-0">
                  <Lock className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900">
                    Test Post-Entreno (s-RPE) bloqueado ({dayStatus.completedCount}/{dayStatus.totalSessions})
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                    {dayStatus.missingReasons.length > 0
                      ? `Falta completar: ${dayStatus.missingReasons.join(' · ')}.`
                      : 'Marca como completadas tus sesiones del día para habilitar el test post-entreno.'}
                  </p>
                </div>
              </div>
              {dayStatus.kinPending > 0 && (
                <button
                  type="button"
                  onClick={onGoToKinesio}
                  className="w-full min-h-[40px] px-3 rounded-xl bg-white hover:bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Ir a completar sesión de Kinesiología ({dayStatus.kinPending})</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              )}
            </div>
          )}
        </section>
      )}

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

      {/* Group Training Average & History (0-7) */}
      {groupGrade.entries.length > 0 && (
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-bold text-slate-900">
                Rendimiento en Entrenamientos Grupales
              </h3>
              <p className="text-[11px] text-slate-500">
                Promedio escala 0 a 7 ({groupGrade.count} {groupGrade.count === 1 ? 'sesión' : 'sesiones'})
              </p>
            </div>
            <span
              className={`font-mono text-xs font-bold px-2.5 py-1 rounded-full border shrink-0 ${
                groupGrade.avg !== null
                  ? getGradePillClasses(groupGrade.avg)
                  : 'bg-slate-100 text-slate-600 border-slate-200'
              }`}
            >
              Prom. {groupGrade.avgText} / 7.0
            </span>
          </div>
          <div className="space-y-2">
            {groupGrade.entries.slice(0, 6).map((e) => (
              <div
                key={e.sessionId}
                className="rounded-xl bg-slate-50 border border-slate-200/70 p-2.5 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">{e.title}</div>
                  <div className="text-[10px] font-mono text-slate-500">
                    {formatShortDateEs(e.date)} · {e.turn}
                  </div>
                </div>
                <span
                  className={`font-mono text-xs font-bold px-2 py-0.5 rounded-full border shrink-0 ${getGradePillClasses(e.grade)}`}
                >
                  {e.grade.toFixed(1)} / 7.0
                </span>
              </div>
            ))}
          </div>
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
              {completedIndCount}/{player.individualTrainings.length} comp.
            </span>
          </div>
          {player.individualTrainings.map((s) => (
            <div
              key={s.id}
              className={`rounded-xl p-3 flex items-center justify-between gap-2 border ${
                s.completed
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-slate-50 border-slate-200/70'
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectDate(s.date)}
                className="min-w-0 flex-1 text-left"
              >
                <div className="text-[11px] font-mono text-[#9A6B16] font-semibold">
                  {formatShortDateEs(s.date)} · {s.turn}
                </div>
                <div className="text-xs font-semibold text-slate-900 truncate mt-0.5">
                  {s.title}
                </div>
              </button>
              {s.completed ? (
                <button
                  type="button"
                  onClick={() => onSelectDate(s.date)}
                  className="min-h-[36px] px-2.5 rounded-lg text-[11px] font-bold flex items-center gap-1 shrink-0 bg-emerald-100 text-emerald-800 border border-emerald-200 hover:bg-emerald-200/70 transition-colors"
                >
                  <Lock className="w-3 h-3" />
                  <span>Ver sesión</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectDate(s.date)}
                  className="min-h-[36px] px-2.5 rounded-lg text-[11px] font-bold flex items-center gap-1 shrink-0 bg-[#0B0D11] text-[#F3D27A] hover:bg-slate-800 transition-colors"
                >
                  <span>Abrir</span>
                </button>
              )}
            </div>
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
