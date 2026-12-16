import React from 'react';
import {
  Activity,
  BarChart3,
  CheckCircle2,
  Dumbbell,
  HeartPulse,
  LogOut,
  Mail,
  Shield,
  User,
} from 'lucide-react';
import {
  ClubState,
  MedicalInstrumentKey,
  Player,
  PlayerTabKey,
  TODAY,
  getPlayerTestAvailability,
  getPlayerTestEntryOnDate,
  getScheduledTestsForDate,
  hasPlayerAnsweredTestOnDate,
} from '../data/clubData';
import { FutbolInLogo, PlayerAvatarSvg } from './FutbolInLogo';
import { ClubCrestBadge } from './ClubCrestBadge';
import { KinesiologoSignature } from './KinesiologoSignature';
import { MedicalSubmissionPayload, MedicalTestSheet } from './MedicalTestSheet';
import { OverviewTab } from './tabs/OverviewTab';
import { TrainingTab } from './tabs/TrainingTab';
import { MedicalTab, PlayerMedSection } from './tabs/MedicalTab';
import { NextMatchTab } from './tabs/NextMatchTab';
import { MessagesTab } from './tabs/MessagesTab';
import { PerformanceTab } from './tabs/PerformanceTab';

interface MobilePlayerAppProps {
  state: ClubState;
  player: Player;
  activeTab: PlayerTabKey;
  selectedDate: string;
  requestedMedSection?: PlayerMedSection | null;
  onClearRequestedMedSection?: () => void;
  onGoToKinesio: () => void;
  activeTestModal: { instrument: MedicalInstrumentKey; dateIso: string } | null;
  toastMessage: string | null;
  onSelectTab: (tab: PlayerTabKey) => void;
  onSelectDate: (iso: string) => void;
  onLogout: () => void;
  onOpenTest: (instrument: MedicalInstrumentKey, dateIso: string) => void;
  onCloseTest: () => void;
  onSubmitTest: (payload: MedicalSubmissionPayload) => void;
  onSendNewMessage: (payload: {
    recipient: string;
    subject: string;
    text: string;
  }) => number | string;
  onReplyMessage: (msgId: number | string, text: string) => void;
  onMarkTrainingComplete: (scope: 'individual' | 'group', sessionId: string) => void;
  onMarkKinesioComplete: (scope: 'individual' | 'group', sessionId: string) => void;
}

const NAV_ITEMS: {
  key: PlayerTabKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { key: 'overview', label: 'Perfil', icon: User },
  { key: 'training', label: 'Entreno', icon: Dumbbell },
  { key: 'tests', label: 'Médico', icon: HeartPulse },
  { key: 'nextmatch', label: 'Partido', icon: Shield },
  { key: 'messages', label: 'Buzón', icon: Mail },
  { key: 'performance', label: 'Stats', icon: BarChart3 },
];

export const MobilePlayerApp: React.FC<MobilePlayerAppProps> = ({
  state,
  player,
  activeTab,
  selectedDate,
  requestedMedSection,
  onClearRequestedMedSection,
  onGoToKinesio,
  activeTestModal,
  toastMessage,
  onSelectTab,
  onSelectDate,
  onLogout,
  onOpenTest,
  onCloseTest,
  onSubmitTest,
  onSendNewMessage,
  onReplyMessage,
  onMarkTrainingComplete,
  onMarkKinesioComplete,
}) => {
  const isSoloPlayer = state.workspaceMode === 'solo' || player.playerMode === 'solo';
  const effectiveGroupTrainings = isSoloPlayer ? [] : state.groupTrainings;
  const effectiveGroupRecovery = isSoloPlayer ? [] : state.groupRecoverySessions;
  const effectiveScheduledMatches = isSoloPlayer ? [] : state.scheduledMatches;
  const visibleNavItems = isSoloPlayer
    ? NAV_ITEMS.filter((item) => item.key !== 'nextmatch')
    : NAV_ITEMS;
  const safeActiveTab: PlayerTabKey =
    isSoloPlayer && activeTab === 'nextmatch' ? 'overview' : activeTab;

  const scheduledToday = getScheduledTestsForDate(state.scheduledMedTests, TODAY, player.id);
  const pendingToday = scheduledToday.filter(
    (t) => !hasPlayerAnsweredTestOnDate(player, t.instrument, TODAY)
  );
  const firstAvailablePending = pendingToday.find(
    (t) =>
      getPlayerTestAvailability(
        player,
        effectiveGroupTrainings,
        t.instrument,
        TODAY,
        effectiveGroupRecovery
      ).status === 'available'
  );

  const clubDisplayName = isSoloPlayer
    ? 'Modo Individual'
    : state.clubName || 'Plantel Principal';

  return (
    <div className="relative flex flex-col h-full w-full bg-[#EEF1F4] text-slate-900 overflow-hidden">
      {/* Compact Sticky Mobile Top Bar (52px) with Club Crest & Name */}
      <header className="h-[52px] px-3 bg-[#0B0D11] text-white flex items-center justify-between gap-2 shrink-0 border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          {isSoloPlayer ? (
            <FutbolInLogo className="h-6 w-auto shrink-0" uid="mob_hdr" />
          ) : (
            <ClubCrestBadge
              clubName={state.clubName}
              clubCrest={state.clubCrest}
              isSolo={false}
              className="w-8 h-8"
            />
          )}
          <div className="min-w-0 flex flex-col">
            <span className="text-[11px] font-display font-bold text-[#F3D27A] truncate max-w-[128px] leading-tight">
              {clubDisplayName}
            </span>
            <div className="flex items-center gap-1 min-w-0 mt-0.5">
              <PlayerAvatarSvg
                name={player.name}
                number={player.number}
                photo={player.photo}
                className="w-4 h-4 rounded shrink-0"
              />
              <span className="font-mono text-[10px] font-bold text-slate-300 shrink-0">
                #{player.number}
              </span>
              <span className="text-[11px] font-semibold text-white truncate max-w-[92px]">
                {player.name.split(' ').slice(-1)[0]}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Direct Medical Questionnaire Quick-Launch Button */}
          <button
            type="button"
            onClick={() => {
              onSelectTab('tests');
              if (firstAvailablePending) {
                onOpenTest(firstAvailablePending.instrument, TODAY);
              }
            }}
            className="min-h-[36px] px-2.5 rounded-lg bg-[#C58F24] hover:bg-[#b5811d] text-[#0B0D11] text-[11px] font-bold flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
          >
            <Activity className="w-3.5 h-3.5" />
            <span>{pendingToday.length > 0 ? `Test (${pendingToday.length})` : 'Tests'}</span>
          </button>

          {/* Private Session Sign-Out Button */}
          <button
            type="button"
            onClick={onLogout}
            aria-label="Cerrar sesión"
            title="Cerrar sesión"
            className="min-w-[36px] min-h-[36px] rounded-lg bg-white/8 hover:bg-white/16 text-slate-300 hover:text-white flex items-center justify-center transition-colors shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Scrollable Viewport Body */}
      <main className="flex-1 overflow-y-auto px-3.5 pt-3.5 scroll-smooth">
        {safeActiveTab === 'overview' && (
          <OverviewTab
            player={player}
            clubName={state.clubName}
            clubCrest={state.clubCrest}
            isSoloPlayer={isSoloPlayer}
            groupTrainings={effectiveGroupTrainings}
            groupRecoverySessions={effectiveGroupRecovery}
            scheduledMedTests={state.scheduledMedTests}
            teamNutritionPlan={state.teamNutritionPlan}
            onGoToMedical={() => onSelectTab('tests')}
            onGoToKinesio={onGoToKinesio}
            onGoToTraining={() => onSelectTab('training')}
            onOpenTest={onOpenTest}
          />
        )}
        {safeActiveTab === 'training' && (
          <TrainingTab
            player={player}
            isSoloPlayer={isSoloPlayer}
            groupTrainings={effectiveGroupTrainings}
            groupRecoverySessions={effectiveGroupRecovery}
            scheduledMatches={effectiveScheduledMatches}
            scheduledPhysicalTests={state.scheduledPhysicalTests}
            selectedDate={selectedDate}
            onSelectDate={onSelectDate}
            onMarkTrainingComplete={onMarkTrainingComplete}
            onOpenPostTrainingTest={(dateIso) => onOpenTest('srpe', dateIso)}
            onGoToKinesio={onGoToKinesio}
          />
        )}
        {safeActiveTab === 'tests' && (
          <MedicalTab
            player={player}
            groupTrainings={effectiveGroupTrainings}
            scheduledMedTests={state.scheduledMedTests}
            groupRecoverySessions={effectiveGroupRecovery}
            teamNutritionPlan={state.teamNutritionPlan}
            selectedDate={selectedDate}
            requestedSection={requestedMedSection}
            onClearRequestedSection={onClearRequestedMedSection}
            onSelectDate={onSelectDate}
            onOpenTest={onOpenTest}
            onGoToTraining={() => onSelectTab('training')}
            onMarkKinesioComplete={onMarkKinesioComplete}
          />
        )}
        {safeActiveTab === 'nextmatch' && !isSoloPlayer && (
          <NextMatchTab player={player} state={state} />
        )}
        {safeActiveTab === 'messages' && (
          <MessagesTab
            player={player}
            messages={state.messages}
            staffContacts={state.staffContacts}
            scheduledMatches={effectiveScheduledMatches}
            playedMatches={isSoloPlayer ? [] : state.playedMatches}
            scheduledMedTests={state.scheduledMedTests}
            onSendNewMessage={onSendNewMessage}
            onReplyMessage={onReplyMessage}
            onOpenTest={onOpenTest}
            onGoToNextMatch={() => onSelectTab(isSoloPlayer ? 'overview' : 'nextmatch')}
          />
        )}
        {safeActiveTab === 'performance' && <PerformanceTab player={player} />}

        <footer className="mt-4 mb-5 pt-3 border-t border-slate-200/80 flex items-center justify-center">
          <KinesiologoSignature variant="light" />
        </footer>
      </main>

      {/* Toast Notification inside Mobile Viewport */}
      {toastMessage && (
        <div
          role="status"
          className="absolute bottom-[74px] left-3 right-3 z-40 rounded-xl bg-[#0B0D11] text-white px-3.5 py-2.5 shadow-lg border border-[#F3D27A]/40 flex items-center gap-2 text-xs"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="leading-snug">{toastMessage}</span>
        </div>
      )}

      {/* Thumb-Zone Bottom Navigation Bar (62px) */}
      <nav
        aria-label="Pestañas del jugador"
        className={`h-[62px] bg-white border-t border-slate-200 px-1 grid ${
          isSoloPlayer ? 'grid-cols-5' : 'grid-cols-6'
        } shrink-0`}
      >
        {visibleNavItems.map((item) => {
          const Icon = item.icon;
          const active = safeActiveTab === item.key;
          const showPendingCount = item.key === 'tests' && pendingToday.length > 0;

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onSelectTab(item.key)}
              aria-current={active ? 'page' : undefined}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-lg transition-colors relative ${
                active ? 'text-[#0B0D11]' : 'text-slate-400 hover:text-slate-700'
              }`}
            >
              {active && (
                <span className="absolute top-0 left-2 right-2 h-0.5 bg-[#C58F24] rounded-b-full" />
              )}
              <div className="relative">
                <Icon
                  className={`w-[19px] h-[19px] ${
                    active ? 'text-[#C58F24]' : 'text-slate-400'
                  }`}
                />
                {showPendingCount && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#0B0D11] text-[#F3D27A] font-mono text-[9px] font-bold flex items-center justify-center">
                    {pendingToday.length}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] leading-none whitespace-nowrap ${
                  active ? 'font-bold text-slate-900' : 'font-medium'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Interactive Medical Questionnaire Bottom Sheet */}
      {activeTestModal && (
        <MedicalTestSheet
          instrument={activeTestModal.instrument}
          dateIso={activeTestModal.dateIso}
          playerName={`#${player.number} ${player.name}`}
          existingEntry={getPlayerTestEntryOnDate(
            player,
            activeTestModal.instrument,
            activeTestModal.dateIso
          )}
          readOnly={hasPlayerAnsweredTestOnDate(
            player,
            activeTestModal.instrument,
            activeTestModal.dateIso
          )}
          onClose={onCloseTest}
          onSubmit={onSubmitTest}
        />
      )}
    </div>
  );
};
