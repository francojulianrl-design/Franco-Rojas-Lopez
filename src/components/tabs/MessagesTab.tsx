import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  Mail,
  MessageSquare,
  Users,
} from 'lucide-react';
import { ClubMessage, Player } from '../../data/clubData';

interface MessagesTabProps {
  player: Player;
  messages: ClubMessage[];
  onGoToMedical: () => void;
}

export const MessagesTab: React.FC<MessagesTabProps> = ({
  player,
  messages,
  onGoToMedical,
}) => {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const playerMessages = useMemo(() => {
    return messages.filter(
      (m) => m.type === 'group' || Number(m.playerId) === Number(player.id)
    );
  }, [messages, player.id]);

  const activeMessage: ClubMessage | undefined = playerMessages.find(
    (m) => m.id === selectedId
  );

  if (activeMessage) {
    return (
      <div className="space-y-3 pb-6">
        <button
          type="button"
          onClick={() => setSelectedId(null)}
          className="min-h-[44px] inline-flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-slate-900 px-1"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a mensajes
        </button>

        <section className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-slate-50/70">
            <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
              <span className="font-semibold text-[#9A6B16]">
                {activeMessage.type === 'group' ? 'Aviso de Plantilla' : 'Mensaje Directo'}
              </span>
              <span className="font-mono">{activeMessage.date}</span>
            </div>
            <h3 className="font-display text-base font-bold text-slate-900 mt-1">
              {activeMessage.subject}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              De: <span className="text-slate-700 font-medium">{activeMessage.sender}</span>
            </p>
          </div>

          <div className="p-4 space-y-3">
            {activeMessage.thread.map((item, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${item.mine ? 'items-end' : 'items-start'}`}
              >
                <div className="text-[10px] text-slate-400 mb-1 px-1">
                  {item.author} · <span className="font-mono">{item.time}</span>
                </div>
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    item.mine
                      ? 'bg-[#0B0D11] text-white rounded-br-sm'
                      : 'bg-slate-100 text-slate-800 rounded-bl-sm'
                  }`}
                >
                  {item.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-500">
            <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>
              Bandeja en modo lectura. Los resultados de tests médicos se notifican automáticamente al Kinesiólogo.
            </span>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-6">
      <section className="rounded-2xl bg-[#0B0D11] text-white p-4 flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F3D27A]">
            <Mail className="w-3.5 h-3.5" />
            Comunicación del Club
          </div>
          <h2 className="font-display text-lg font-bold mt-0.5">Bandeja del Jugador</h2>
          <p className="text-xs text-slate-300 mt-0.5">
            Avisos del cuerpo técnico y comprobantes médicos
          </p>
        </div>
        <div className="text-right shrink-0">
          <div className="font-mono text-2xl font-bold text-[#F3D27A] tabular-nums">
            {playerMessages.length}
          </div>
          <div className="text-[10px] text-slate-400 uppercase">Hilos</div>
        </div>
      </section>

      <section className="space-y-2.5">
        {playerMessages.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200 p-6 text-center">
            <MessageSquare className="w-6 h-6 text-slate-300 mx-auto mb-2" />
            <div className="text-sm font-semibold text-slate-800">Sin mensajes recientes</div>
            <p className="text-xs text-slate-500 mt-1">
              Cuando el cuerpo técnico envíe un aviso o completes un test médico, aparecerá aquí.
            </p>
          </div>
        ) : (
          playerMessages.map((msg) => {
            const lastMsg = msg.thread[msg.thread.length - 1];
            const isMedReceipt = msg.subject.startsWith('Test Médico');

            return (
              <button
                key={msg.id}
                type="button"
                onClick={() => setSelectedId(msg.id)}
                className="w-full min-h-[44px] rounded-2xl bg-white border border-slate-200 hover:border-slate-300 p-4 text-left transition-colors space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                    {isMedReceipt ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    ) : msg.type === 'group' ? (
                      <Users className="w-3.5 h-3.5 text-[#C58F24] shrink-0" />
                    ) : (
                      <MessageSquare className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                    )}
                    <span className="truncate">{msg.sender}</span>
                  </span>
                  <span className="font-mono text-[10px] text-slate-400 shrink-0">{msg.date}</span>
                </div>
                <div className="font-display text-sm font-bold text-slate-900 leading-snug">
                  {msg.subject}
                </div>
                {lastMsg && (
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {lastMsg.text}
                  </p>
                )}
              </button>
            );
          })
        )}
      </section>

      <section className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs font-bold text-slate-900">¿Quieres enviar un reporte hoy?</div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Solo los cuestionarios médicos están habilitados para envío directo.
          </p>
        </div>
        <button
          type="button"
          onClick={onGoToMedical}
          className="min-h-[44px] px-3.5 rounded-xl bg-[#0B0D11] text-[#F3D27A] text-xs font-bold whitespace-nowrap shrink-0"
        >
          Ir a Tests
        </button>
      </section>
    </div>
  );
};
