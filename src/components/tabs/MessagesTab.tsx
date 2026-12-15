import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ClipboardList,
  Mail,
  MessageSquare,
  PenSquare,
  Send,
  Shield,
  Users,
} from 'lucide-react';
import {
  ClubMessage,
  MEDICAL_INSTRUMENTS,
  MedicalInstrumentKey,
  MessageThreadItem,
  PlayedMatchRef,
  Player,
  ScheduledMatch,
  ScheduledMedTest,
  StaffContact,
  TODAY,
  formatShortDateEs,
  getScheduledTestsForDate,
  getUpcomingUnplayedMatches,
  hasPlayerAnsweredTestOnDate,
  isAutomatedTestReceiptMessage,
} from '../../data/clubData';

interface MessagesTabProps {
  player: Player;
  messages: ClubMessage[];
  staffContacts: StaffContact[];
  scheduledMatches: ScheduledMatch[];
  playedMatches?: PlayedMatchRef[];
  scheduledMedTests: ScheduledMedTest[];
  onSendNewMessage: (payload: {
    recipient: string;
    subject: string;
    text: string;
  }) => number | string;
  onReplyMessage: (msgId: number | string, text: string) => void;
  onOpenTest: (instrument: MedicalInstrumentKey, dateIso: string) => void;
  onGoToNextMatch: () => void;
}

function isFromCurrentPlayer(item: MessageThreadItem, player: Player): boolean {
  const author = (item.author || '').toLowerCase();
  const playerName = (player.name || '').trim().toLowerCase();
  if (playerName && author.includes(playerName)) return true;
  if (author.includes(`#${player.number}`) || author.includes('(jugador)')) return true;
  return false;
}

const FRIENDLY_TEST_TITLE: Record<MedicalInstrumentKey, string> = {
  hooper: '¿Cómo dormiste y cómo te sientes?',
  tqr: '¿Qué tan recuperado estás hoy?',
  srpe: '¿Qué tan duro fue el entreno?',
  restq36: 'Balance de tu semana',
};

export const MessagesTab: React.FC<MessagesTabProps> = ({
  player,
  messages,
  staffContacts,
  scheduledMatches,
  playedMatches = [],
  scheduledMedTests,
  onSendNewMessage,
  onReplyMessage,
  onOpenTest,
  onGoToNextMatch,
}) => {
  const [selectedId, setSelectedId] = useState<number | string | null>(null);
  const [isComposing, setIsComposing] = useState<boolean>(false);
  const [recipient, setRecipient] = useState<string>('Todo el Cuerpo Técnico (DT y Staff)');
  const [subject, setSubject] = useState<string>('');
  const [bodyText, setBodyText] = useState<string>('');
  const [replyText, setReplyText] = useState<string>('');
  const [formError, setFormError] = useState<string>('');

  // Only conversations between coaches/staff and this player (no old answered test receipts or alerts)
  const playerMessages = useMemo(() => {
    const lowerName = (player.name || '').trim().toLowerCase();
    const seen = new Set<string>();
    return messages.filter((m) => {
      if (m.type === 'alert') return false;
      if (isAutomatedTestReceiptMessage(m)) return false;
      let belongs = false;
      if (Number(m.playerId) === Number(player.id)) belongs = true;
      else if (
        lowerName &&
        ((m.sender || '').toLowerCase().includes(lowerName) ||
          (m.recipients || '').toLowerCase().includes(lowerName))
      ) {
        belongs = true;
      } else if (m.type === 'group') {
        const rec = (m.recipients || '').toLowerCase();
        if (!rec.includes('cuerpo técnico') || rec.includes('plantilla') || rec.includes('todos')) {
          belongs = true;
        }
      }
      if (!belongs) return false;
      const firstTxt = String(m.thread?.[0]?.text || '').trim().toLowerCase();
      const key = `${String(m.sender || '').trim().toLowerCase()}__${String(m.subject || '').trim().toLowerCase()}__${firstTxt}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [messages, player.id, player.name]);

  // Only upcoming matches NOT yet played (played matches disappear automatically)
  const upcomingMatches = useMemo(
    () => getUpcomingUnplayedMatches(scheduledMatches, playedMatches),
    [scheduledMatches, playedMatches]
  );

  // Only pending tests NOT yet answered today (answered tests disappear immediately)
  const pendingTestsToday = useMemo(() => {
    const scheduledToday = getScheduledTestsForDate(scheduledMedTests, TODAY, player.id);
    return scheduledToday.filter((t) => !hasPlayerAnsweredTestOnDate(player, t.instrument, TODAY));
  }, [scheduledMedTests, player]);

  const totalInboxCount =
    playerMessages.length + upcomingMatches.length + pendingTestsToday.length;

  const activeMessage: ClubMessage | undefined = playerMessages.find(
    (m) => String(m.id) === String(selectedId)
  );

  const handleOpenCompose = () => {
    setSelectedId(null);
    setFormError('');
    setIsComposing(true);
  };

  const handleSubmitNewMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSubject = subject.trim();
    const cleanBody = bodyText.trim();
    if (!cleanSubject || !cleanBody) {
      setFormError('Completa el asunto y el mensaje antes de enviar.');
      return;
    }
    const createdId = onSendNewMessage({
      recipient,
      subject: cleanSubject,
      text: cleanBody,
    });
    setSubject('');
    setBodyText('');
    setFormError('');
    setIsComposing(false);
    setSelectedId(createdId);
  };

  const handleSubmitReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeMessage) return;
    const clean = replyText.trim();
    if (!clean) return;
    onReplyMessage(activeMessage.id, clean);
    setReplyText('');
  };

  // 1. COMPOSE NEW MESSAGE VIEW (Player -> DT / Staff)
  if (isComposing) {
    return (
      <div className="space-y-3 pb-6">
        <button
          type="button"
          onClick={() => {
            setIsComposing(false);
            setFormError('');
          }}
          className="min-h-[44px] inline-flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-slate-900 px-1"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a mensajes
        </button>

        <section className="rounded-2xl bg-white border border-slate-200 overflow-hidden">
          <div className="p-4 border-b border-slate-100 bg-[#0B0D11] text-white">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F3D27A]">
              <PenSquare className="w-3.5 h-3.5" />
              Mensaje Directo
            </div>
            <h3 className="font-display text-base font-bold mt-0.5">
              Enviar al Cuerpo Técnico
            </h3>
            <p className="text-[11px] text-slate-300 mt-0.5">
              De: #{player.number} {player.name}
            </p>
          </div>

          <form onSubmit={handleSubmitNewMessage} className="p-4 space-y-3.5">
            <div>
              <label
                htmlFor="mobMsgRecipient"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1"
              >
                Destinatario
              </label>
              <select
                id="mobMsgRecipient"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                className="w-full min-h-[44px] rounded-xl bg-slate-50 border border-slate-200 px-3 text-xs font-medium text-slate-900 focus:outline-none focus:border-[#C58F24] focus:bg-white"
              >
                <option value="Todo el Cuerpo Técnico (DT y Staff)">
                  Todo el Cuerpo Técnico (DT y Staff)
                </option>
                {staffContacts.map((st) => (
                  <option key={st.id} value={`${st.fullName} (${st.role})`}>
                    {st.fullName} — {st.role}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="mobMsgSubject"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1"
              >
                Asunto
              </label>
              <input
                id="mobMsgSubject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder="Ej. Consulta física, táctica o disponibilidad"
                maxLength={120}
                className="w-full min-h-[44px] rounded-xl bg-slate-50 border border-slate-200 px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#C58F24] focus:bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="mobMsgBody"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1"
              >
                Mensaje
              </label>
              <textarea
                id="mobMsgBody"
                rows={4}
                value={bodyText}
                onChange={(e) => {
                  setBodyText(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder="Escribe tu mensaje para el entrenador, PF o kinesiólogo..."
                maxLength={550}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-900 placeholder:text-slate-400 leading-relaxed focus:outline-none focus:border-[#C58F24] focus:bg-white resize-none"
              />
            </div>

            {formError && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-[11px] font-medium text-rose-700">
                {formError}
              </div>
            )}

            <button
              type="submit"
              className="w-full min-h-[44px] rounded-xl bg-[#0B0D11] hover:bg-slate-800 text-[#F3D27A] text-xs font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              Enviar al Cuerpo Técnico
            </button>
          </form>
        </section>
      </div>
    );
  }

  // 2. THREAD DETAIL VIEW WITH LIVE REPLY
  if (activeMessage) {
    return (
      <div className="space-y-3 pb-6">
        <button
          type="button"
          onClick={() => {
            setSelectedId(null);
            setReplyText('');
          }}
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
            <p className="text-[11px] text-slate-500 mt-0.5">
              De: <span className="text-slate-700 font-medium">{activeMessage.sender}</span>
              {' · '}
              Para: <span className="text-slate-700 font-medium">{activeMessage.recipients}</span>
            </p>
          </div>

          <div className="p-4 space-y-3">
            {activeMessage.thread.map((item, idx) => {
              const fromPlayer = isFromCurrentPlayer(item, player);
              return (
                <div
                  key={idx}
                  className={`flex flex-col ${fromPlayer ? 'items-end' : 'items-start'}`}
                >
                  <div className="text-[10px] text-slate-400 mb-1 px-1">
                    {item.author} · <span className="font-mono">{item.time}</span>
                  </div>
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                      fromPlayer
                        ? 'bg-[#0B0D11] text-white rounded-br-sm'
                        : 'bg-slate-100 text-slate-800 rounded-bl-sm'
                    }`}
                  >
                    {item.text}
                  </div>
                </div>
              );
            })}
          </div>

          <form
            onSubmit={handleSubmitReply}
            className="p-3 bg-slate-50 border-t border-slate-100 flex items-center gap-2"
          >
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Escribe tu respuesta..."
              maxLength={500}
              className="flex-1 min-h-[44px] rounded-xl bg-white border border-slate-200 px-3 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#C58F24]"
            />
            <button
              type="submit"
              disabled={!replyText.trim()}
              aria-label="Enviar respuesta"
              className="min-h-[44px] px-3.5 rounded-xl bg-[#0B0D11] hover:bg-slate-800 disabled:opacity-40 text-[#F3D27A] text-xs font-bold inline-flex items-center gap-1.5 shrink-0 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              Responder
            </button>
          </form>
        </section>
      </div>
    );
  }

  // 3. INBOX LIST VIEW
  return (
    <div className="space-y-4 pb-6">
      <section className="rounded-2xl bg-[#0B0D11] text-white p-4 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F3D27A]">
              <Mail className="w-3.5 h-3.5" />
              Comunicación del Club
            </div>
            <h2 className="font-display text-lg font-bold mt-0.5">Bandeja del Jugador</h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Mensajes de entrenadores, próximo partido y tests pendientes
            </p>
          </div>
          <div className="text-right shrink-0">
            <div className="font-mono text-2xl font-bold text-[#F3D27A] tabular-nums">
              {totalInboxCount}
            </div>
            <div className="text-[10px] text-slate-400 uppercase">Activos</div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleOpenCompose}
          className="w-full min-h-[42px] rounded-xl bg-[#C58F24] hover:bg-[#b5811d] text-[#0B0D11] text-xs font-bold flex items-center justify-center gap-2 transition-colors"
        >
          <PenSquare className="w-3.5 h-3.5" />
          Enviar mensaje al Cuerpo Técnico
        </button>
      </section>

      {/* Pending Tests (Automatically disappear as soon as the player answers them) */}
      {pendingTestsToday.length > 0 && (
        <section className="space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700 px-1">
            Tests pendientes ({pendingTestsToday.length})
          </div>
          {pendingTestsToday.map((t) => {
            const instDef = MEDICAL_INSTRUMENTS.find((x) => x.key === t.instrument);
            const friendlyTitle = FRIENDLY_TEST_TITLE[t.instrument] || instDef?.name || t.instrument;
            return (
              <div
                key={t.id}
                className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-800">
                    <ClipboardList className="w-3.5 h-3.5 shrink-0" />
                    <span>Por responder hoy</span>
                  </div>
                  <div className="font-display text-xs font-bold text-slate-900 leading-snug">
                    {friendlyTitle}
                  </div>
                  <p className="text-[11px] text-amber-900/80">
                    Al responderlo desaparece automáticamente de tu bandeja.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenTest(t.instrument, TODAY)}
                  className="min-h-[40px] px-3 rounded-xl bg-[#0B0D11] text-[#F3D27A] text-xs font-bold whitespace-nowrap shrink-0"
                >
                  Responder →
                </button>
              </div>
            );
          })}
        </section>
      )}

      {/* Upcoming Matches (Automatically disappear once played) */}
      {upcomingMatches.length > 0 && (
        <section className="space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#9A6B16] px-1">
            Próximo Partido
          </div>
          {upcomingMatches.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={onGoToNextMatch}
              className="w-full min-h-[44px] rounded-2xl bg-white border border-[#C58F24]/50 hover:border-[#C58F24] p-4 text-left transition-colors space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-[11px] font-bold text-[#9A6B16]">
                  <Shield className="w-3.5 h-3.5 shrink-0" />
                  <span>{m.competition || 'Liga Nacional'}</span>
                </span>
                <span className="font-mono text-[10px] font-semibold text-slate-600">
                  {formatShortDateEs(m.date)} · {m.time || '18:30'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="font-display text-sm font-bold text-slate-900">
                  Próximo Partido: vs {m.rival} ({m.venue || 'Local'})
                </div>
                <span className="text-[11px] font-bold text-[#9A6B16] shrink-0">Ver →</span>
              </div>
              {m.notes && (
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{m.notes}</p>
              )}
            </button>
          ))}
        </section>
      )}

      {/* Coach / Staff <-> Player Conversations */}
      <section className="space-y-2.5">
        {(pendingTestsToday.length > 0 || upcomingMatches.length > 0) && (
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 px-1">
            Mensajes con tus Entrenadores ({playerMessages.length})
          </div>
        )}
        {playerMessages.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200 p-6 text-center">
            <MessageSquare className="w-6 h-6 text-slate-300 mx-auto mb-2" />
            <div className="text-sm font-semibold text-slate-800">Sin mensajes recientes</div>
            <p className="text-xs text-slate-500 mt-1">
              Puedes escribir directamente al DT o cuerpo técnico con el botón de arriba.
            </p>
          </div>
        ) : (
          playerMessages.map((msg) => {
            const lastMsg = msg.thread[msg.thread.length - 1];
            return (
              <button
                key={String(msg.id)}
                type="button"
                onClick={() => setSelectedId(msg.id)}
                className="w-full min-h-[44px] rounded-2xl bg-white border border-slate-200 hover:border-slate-300 p-4 text-left transition-colors space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 min-w-0">
                    {msg.type === 'group' ? (
                      <Users className="w-3.5 h-3.5 text-[#C58F24] shrink-0" />
                    ) : (
                      <MessageSquare className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                    )}
                    <span className="truncate">{msg.sender}</span>
                  </span>
                  <span className="font-mono text-[10px] text-slate-400 shrink-0">
                    {msg.date}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div className="font-display text-sm font-bold text-slate-900 leading-snug truncate">
                    {msg.subject}
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded-md shrink-0">
                    {msg.thread.length}
                  </span>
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
    </div>
  );
};
