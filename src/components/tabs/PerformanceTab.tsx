import React, { useMemo, useState } from 'react';
import { Award, BarChart3, Clock, Crosshair, ShieldCheck, Target } from 'lucide-react';
import {
  Player,
  aggregateMatchStats,
  formatShortDateEs,
  getPosObj,
} from '../../data/clubData';

interface PerformanceTabProps {
  player: Player;
}

export const PerformanceTab: React.FC<PerformanceTabProps> = ({ player }) => {
  const [groupBy, setGroupBy] = useState<'competition' | 'posCode'>('competition');

  const agg = useMemo(
    () => aggregateMatchStats(player.matchLogs, groupBy),
    [player.matchLogs, groupBy]
  );

  const ratingNum = Number(agg.total.avgRating) || 0;
  const ratingPct = Math.min(100, Math.round((ratingNum / 10) * 100));
  const r = 30;
  const c = 2 * Math.PI * r;
  const offset = c - (ratingPct / 100) * c;

  return (
    <div className="space-y-4 pb-6">
      {/* Coach Rating Hero */}
      <section className="rounded-2xl bg-[#0B0D11] text-white p-4">
        <div className="flex items-center gap-4">
          <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 76 76" className="w-20 h-20 -rotate-90" aria-hidden="true">
              <circle
                cx="38"
                cy="38"
                r={r}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="5.5"
              />
              <circle
                cx="38"
                cy="38"
                r={r}
                fill="none"
                stroke="#F3D27A"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeDasharray={c}
                strokeDashoffset={offset}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono text-lg font-bold text-[#F3D27A] tabular-nums leading-none">
                {agg.total.avgRating}
              </span>
              <span className="text-[8px] uppercase tracking-wider text-slate-400 mt-0.5">
                / 10
              </span>
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F3D27A]">
              <Award className="w-3.5 h-3.5" />
              Rendimiento Temporada
            </div>
            <h2 className="font-display text-lg font-bold text-white mt-0.5">
              Nota Promedio DT
            </h2>
            <p className="text-xs text-slate-300 mt-0.5 font-mono tabular-nums">
              {agg.total.pj} partidos · {agg.total.min} min jugados
            </p>
          </div>
        </div>

        {/* 2x2 Key Performance Metrics */}
        <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-white/6 p-2.5">
            <div className="text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <Target className="w-3 h-3 text-[#F3D27A]" />
              Goles / Asistencias
            </div>
            <div className="font-mono text-base font-bold text-white tabular-nums mt-0.5">
              {agg.total.goals}G · {agg.total.assists}A
            </div>
          </div>
          <div className="rounded-xl bg-white/6 p-2.5">
            <div className="text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              Recuperaciones
            </div>
            <div className="font-mono text-base font-bold text-white tabular-nums mt-0.5">
              {agg.total.rec} balones
            </div>
          </div>
          <div className="rounded-xl bg-white/6 p-2.5">
            <div className="text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <Crosshair className="w-3 h-3 text-[#F3D27A]" />
              Tiros (Arco / Desv.)
            </div>
            <div className="font-mono text-base font-bold text-white tabular-nums mt-0.5">
              {agg.total.shotsOn} / {agg.total.shotsOff}
            </div>
          </div>
          <div className="rounded-xl bg-white/6 p-2.5">
            <div className="text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-300" />
              Faltas (Fav / Con)
            </div>
            <div className="font-mono text-base font-bold text-white tabular-nums mt-0.5">
              {agg.total.foulFavor} / {agg.total.foulContra}
            </div>
          </div>
        </div>
      </section>

      {/* Breakdown Toggle: Por Competición / Por Posición */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-sm font-bold text-slate-900">Desglose Acumulado</h3>
          <BarChart3 className="w-4 h-4 text-slate-400" />
        </div>

        <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setGroupBy('competition')}
            className={`min-h-[44px] rounded-lg text-xs font-semibold transition-colors ${
              groupBy === 'competition'
                ? 'bg-[#0B0D11] text-[#F3D27A]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Por Competición
          </button>
          <button
            type="button"
            onClick={() => setGroupBy('posCode')}
            className={`min-h-[44px] rounded-lg text-xs font-semibold transition-colors ${
              groupBy === 'posCode'
                ? 'bg-[#0B0D11] text-[#F3D27A]'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Por Posición
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {agg.rows.map((row) => {
            const label =
              groupBy === 'posCode' ? getPosObj(row.key).short : row.key;
            return (
              <div
                key={row.key}
                className="py-2.5 flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-slate-900 truncate">{label}</div>
                  <div className="text-[11px] text-slate-500 font-mono tabular-nums">
                    {row.pj} PJ · {row.min}&apos; · {row.goals}G {row.assists}A
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono text-sm font-bold text-[#9A6B16] tabular-nums">
                    {row.avgRating}
                  </div>
                  <div className="text-[10px] text-slate-400">Nota DT</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Match-by-Match Videoanalysis Cards */}
      <section className="space-y-2.5">
        <h3 className="font-display text-sm font-bold text-slate-900 px-0.5">
          Bitácora de Partidos y Videoanálisis
        </h3>

        {player.matchLogs.map((log) => (
          <article
            key={log.id}
            className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[11px] text-slate-500 font-mono">
                  {formatShortDateEs(log.date)} · {log.competition}
                </div>
                <h4 className="font-display text-base font-bold text-slate-900 mt-0.5">
                  vs {log.opponent}
                </h4>
                <div className="text-[11px] text-slate-600 mt-0.5 font-mono tabular-nums">
                  {getPosObj(log.posCode).short} · {log.minutes}&apos; · {log.goals}G {log.assists}A
                  {log.yellow > 0 ? ` · ${log.yellow} TA` : ''}
                  {log.red > 0 ? ` · ${log.red} TR` : ''}
                </div>
              </div>

              <div className="rounded-xl bg-[#0B0D11] text-[#F3D27A] px-3 py-1.5 text-center shrink-0">
                <div className="font-mono text-base font-bold tabular-nums leading-none">
                  {log.coachRating.toFixed(1)}
                </div>
                <div className="text-[8px] uppercase text-slate-400 mt-0.5">DT</div>
              </div>
            </div>

            {log.videoStats && (
              <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3 grid grid-cols-3 gap-2 text-center">
                <div>
                  <div className="text-[10px] text-slate-500">Recup.</div>
                  <div className="font-mono text-xs font-bold text-slate-900 tabular-nums mt-0.5">
                    {log.videoStats.rec}
                  </div>
                </div>
                <div className="border-x border-slate-200/80">
                  <div className="text-[10px] text-slate-500">Tiros Arco/Desv</div>
                  <div className="font-mono text-xs font-bold text-slate-900 tabular-nums mt-0.5">
                    {log.videoStats.shotsOn} / {log.videoStats.shotsOff}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-500">Zona clave</div>
                  <div className="text-[11px] font-semibold text-emerald-700 truncate mt-0.5 px-1">
                    {log.videoStats.zonesText}
                  </div>
                </div>
              </div>
            )}

            {log.notes && (
              <p className="text-xs text-slate-600 leading-relaxed">{log.notes}</p>
            )}
          </article>
        ))}
      </section>
    </div>
  );
};
