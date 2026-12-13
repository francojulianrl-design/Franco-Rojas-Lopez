import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  Info,
  MapPin,
  Shield,
  Trophy,
  UserCheck,
  UserMinus,
  Users,
} from 'lucide-react';
import {
  ClubState,
  Player,
  formatShortDateEs,
  getRoleShortAbbr,
  isPlayerAvailable,
} from '../../data/clubData';

interface NextMatchTabProps {
  player: Player;
  state: ClubState;
}

type PhaseView = 'both' | 'cp' | 'sp';

export const NextMatchTab: React.FC<NextMatchTabProps> = ({ player, state }) => {
  const [phase, setPhase] = useState<PhaseView>('both');

  const nextMatch = state.scheduledMatches[0];
  const followingMatch = state.scheduledMatches[1];

  const isStarter = state.tactics.cpSlots.some((s) => s.playerId === player.id);
  const isSub = state.tactics.subs.includes(player.id) && isPlayerAvailable(player);
  const available = isPlayerAvailable(player);

  const playerCpSlot = state.tactics.cpSlots.find((s) => s.playerId === player.id);
  const playerSpSlot = state.tactics.spSlots.find((s) => s.playerId === player.id);

  const activeSlots = phase === 'sp' ? state.tactics.spSlots : state.tactics.cpSlots;

  // Map 6 rows (0 = ST top, 5 = GK bottom) and 5 cols (0..4) to vertical pitch percentages
  const rowToY = (row: number) => 12 + row * 15.6;
  const colToX = (col: number) => 14 + col * 18;

  const subsPlayers = state.tactics.subs
    .map((id) => state.squad.find((p) => p.id === id))
    .filter((p): p is Player => p !== undefined && isPlayerAvailable(p));

  const unavailablePlayers = state.squad.filter((p) => !isPlayerAvailable(p));

  return (
    <div className="space-y-4 pb-6">
      {/* Matchday Hero Card */}
      {nextMatch && (
        <section className="rounded-2xl bg-[#0B0D11] text-white p-4 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 0%, rgba(243,210,122,0.45), transparent 60%)',
            }}
          />
          <div className="relative">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#F3D27A]">
              <span className="flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5" />
                {nextMatch.competition}
              </span>
              <span className="flex items-center gap-1 text-slate-300">
                <MapPin className="w-3 h-3" />
                {nextMatch.venue}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">
                  Próximo Encuentro
                </div>
                <h2 className="font-display text-xl font-bold text-white leading-tight mt-0.5">
                  Mi Club FC <span className="text-[#F3D27A]">vs</span> {nextMatch.rival}
                </h2>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-4 text-xs text-slate-300 font-mono">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#F3D27A]" />
                {formatShortDateEs(nextMatch.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#F3D27A]" />
                {nextMatch.time} hrs
              </span>
            </div>

            <div className="mt-3.5 pt-3 border-t border-white/10 grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-[10px] text-slate-400 uppercase">Tu Estado</div>
                <div
                  className={`text-xs font-bold mt-0.5 ${
                    isStarter
                      ? 'text-emerald-300'
                      : isSub
                        ? 'text-[#F3D27A]'
                        : 'text-rose-300'
                  }`}
                >
                  {isStarter ? 'Titular (XI)' : isSub ? 'Suplente' : available ? 'Convocable' : 'Baja'}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400 uppercase">Sistema CP/SP</div>
                <div className="font-mono text-xs font-bold text-white mt-0.5">4-3-3 / 4-1-4-1</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400 uppercase">Estilo</div>
                <div className="text-xs font-semibold text-slate-200 mt-0.5 truncate">
                  {state.tactics.style}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Interactive Vertical Tactical Pitch */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 tracking-tight">
              Pizarra Táctica del Partido
            </h3>
            <p className="text-[11px] text-slate-500">
              Mentalidad {state.tactics.mentality} · tu ubicación resaltada en oro
            </p>
          </div>
          <Shield className="w-4 h-4 text-[#C58F24]" />
        </div>

        {/* Phase Toggle */}
        <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
          {(
            [
              { id: 'both', label: 'Combinada' },
              { id: 'cp', label: 'Con Balón' },
              { id: 'sp', label: 'Sin Balón' },
            ] as { id: PhaseView; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPhase(item.id)}
              className={`min-h-[44px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                phase === item.id
                  ? 'bg-[#0B0D11] text-[#F3D27A]'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Vertical Pitch Visualization */}
        <div className="relative w-full aspect-[3/4] rounded-2xl pitch-stripes overflow-hidden border border-emerald-950/40 shadow-inner">
          {/* Pitch Markings SVG */}
          <svg
            viewBox="0 0 300 400"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <rect x="10" y="10" width="280" height="380" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1.5" />
            <line x1="10" y1="200" x2="290" y2="200" stroke="rgba(255,255,255,0.42)" strokeWidth="1.5" />
            <circle cx="150" cy="200" r="34" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1.5" />
            <circle cx="150" cy="200" r="2.5" fill="rgba(255,255,255,0.65)" />
            {/* Top Penalty Box (Attack) */}
            <rect x="75" y="10" width="150" height="58" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1.5" />
            <rect x="115" y="10" width="70" height="22" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1.5" />
            {/* Bottom Penalty Box (Defense) */}
            <rect x="75" y="332" width="150" height="58" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1.5" />
            <rect x="115" y="368" width="70" height="22" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1.5" />
          </svg>

          {/* Subtle transition arrows in Combined view when CP != SP */}
          {phase === 'both' && (
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {state.tactics.cpSlots.map((cpSlot, i) => {
                const spSlot = state.tactics.spSlots[i];
                if (!spSlot || (cpSlot.row === spSlot.row && cpSlot.col === spSlot.col)) return null;
                return (
                  <line
                    key={cpSlot.slotIdx}
                    x1={colToX(cpSlot.col)}
                    y1={rowToY(cpSlot.row)}
                    x2={colToX(spSlot.col)}
                    y2={rowToY(spSlot.row)}
                    stroke="rgba(243,210,122,0.55)"
                    strokeWidth="0.8"
                    strokeDasharray="2 1.5"
                  />
                );
              })}
            </svg>
          )}

          {/* 11 Plotted Starters */}
          {activeSlots.map((slot) => {
            const p = state.squad.find((x) => x.id === slot.playerId);
            if (!p) return null;
            const isMe = p.id === player.id;
            const surname = p.name.split(' ').slice(-1)[0];
            const cpSlot = state.tactics.cpSlots[slot.slotIdx];
            const spSlot = state.tactics.spSlots[slot.slotIdx];
            const abbr =
              phase === 'both'
                ? `${getRoleShortAbbr(cpSlot?.role || '')}/${getRoleShortAbbr(spSlot?.role || '')}`
                : getRoleShortAbbr(slot.role);

            return (
              <div
                key={slot.slotIdx}
                style={{
                  left: `${colToX(slot.col)}%`,
                  top: `${rowToY(slot.row)}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-all duration-300"
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold shadow-md border-2 ${
                    isMe
                      ? 'bg-[#F3D27A] text-[#0B0D11] border-white ring-4 ring-[#F3D27A]/35 scale-110'
                      : 'bg-[#0B0D11]/90 text-white border-white/75'
                  }`}
                >
                  {p.number}
                </div>
                <div
                  className={`mt-0.5 px-1.5 py-0.5 rounded text-[9px] font-bold leading-none whitespace-nowrap ${
                    isMe
                      ? 'bg-[#F3D27A] text-[#0B0D11]'
                      : 'bg-[#0B0D11]/80 text-white'
                  }`}
                >
                  {isMe ? `TÚ · ${surname}` : surname}
                </div>
                <div className="text-[8px] font-mono text-white/85 font-semibold mt-0.5 drop-shadow">
                  {abbr}
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Player Tactical Assignment Summary */}
        {isStarter && playerCpSlot && playerSpSlot ? (
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 grid grid-cols-2 gap-3 text-xs">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                Tu Rol Con Balón
              </div>
              <div className="font-semibold text-slate-900 mt-0.5 leading-snug">
                {playerCpSlot.role}
              </div>
            </div>
            <div className="border-l border-slate-200 pl-3">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
                Tu Rol Sin Balón
              </div>
              <div className="font-semibold text-slate-900 mt-0.5 leading-snug">
                {playerSpSlot.role}
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-xs text-slate-700">
            {!available ? (
              <span>
                <strong className="text-rose-700">No disponible ({player.availability.reason}):</strong>{' '}
                {player.availability.note} · Retorno estimado {formatShortDateEs(player.availability.until)}.
              </span>
            ) : (
              <span>
                <strong className="text-slate-900">Convocado en banco de suplentes:</strong> preparado
                para ingresar con rol {player.roleCP}.
              </span>
            )}
          </div>
        )}
      </section>

      {/* Bench, Unavailable & Match Notes */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
          <Users className="w-4 h-4 text-[#C58F24]" />
          Convocatoria y Notas
        </div>

        {subsPlayers.length > 0 && (
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
              Banco de Suplentes
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-800">
              {subsPlayers.map((sp) => (
                <span key={sp.id} className={sp.id === player.id ? 'font-bold text-[#9A6B16]' : ''}>
                  <span className="font-mono text-slate-500">#{sp.number}</span> {sp.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {unavailablePlayers.length > 0 && (
          <div className="space-y-1.5 pt-2 border-t border-slate-100">
            <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1.5">
              <UserMinus className="w-3.5 h-3.5 text-rose-500" />
              Bajas Confirmadas
            </div>
            <ul className="space-y-1 text-xs text-slate-700">
              {unavailablePlayers.map((up) => (
                <li key={up.id} className="flex items-center justify-between gap-2">
                  <span className={up.id === player.id ? 'font-bold text-rose-700' : ''}>
                    <span className="font-mono text-slate-400">#{up.number}</span> {up.name}
                  </span>
                  <span className="text-[11px] text-rose-600 font-medium">
                    {up.availability.reason} · {formatShortDateEs(up.availability.until)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {nextMatch?.notes && (
          <div className="pt-2 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
            <Info className="w-4 h-4 text-[#C58F24] shrink-0 mt-0.5" />
            <span>{nextMatch.notes}</span>
          </div>
        )}
      </section>

      {/* Following Fixture Preview */}
      {followingMatch && (
        <section className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Siguiente en Calendario · {followingMatch.competition}
            </div>
            <div className="font-display text-sm font-bold text-slate-900 mt-0.5">
              vs {followingMatch.rival} ({followingMatch.venue})
            </div>
          </div>
          <div className="text-right font-mono text-xs text-slate-600 shrink-0">
            <div>{formatShortDateEs(followingMatch.date)}</div>
            <div className="text-[11px] text-slate-400">{followingMatch.time} hrs</div>
          </div>
        </section>
      )}
    </div>
  );
};
