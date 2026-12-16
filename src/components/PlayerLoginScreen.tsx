import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Cloud,
  CloudOff,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Play,
  Shield,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  ClubState,
  Player,
  StaffAccount,
  authenticateAcrossAllWorkspaces,
} from '../data/clubData';
import { FutbolInLogo } from './FutbolInLogo';
import { KinesiologoSignature } from './KinesiologoSignature';
import { PWAInstallButton } from './PWAInstallButton';

interface PlayerLoginScreenProps {
  clubState: ClubState;
  initialMode?: 'player' | 'coach';
  prefill?: { name: string; code: string; nonce: number } | null;
  cloudEmail: string | null;
  cloudConnecting: boolean;
  onConnectCloud: () => void;
  onLoginSuccess: (player: Player, workspaceId?: string, workspaceState?: ClubState) => void;
  onCoachLoginSuccess?: (
    account: StaffAccount,
    workspaceId?: string,
    workspaceState?: ClubState
  ) => void;
  onReplaySplash: () => void;
}

export const PlayerLoginScreen: React.FC<PlayerLoginScreenProps> = ({
  clubState,
  initialMode = 'player',
  prefill,
  cloudEmail,
  cloudConnecting,
  onConnectCloud,
  onLoginSuccess,
  onCoachLoginSuccess,
  onReplaySplash,
}) => {
  const allowCoachMode = Boolean(onCoachLoginSuccess);
  const [loginMode, setLoginMode] = useState<'player' | 'coach'>(
    allowCoachMode && initialMode === 'coach' ? 'coach' : 'player'
  );
  const [fullName, setFullName] = useState('');
  const [code, setCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (allowCoachMode) {
      setLoginMode(initialMode === 'coach' ? 'coach' : 'player');
    } else {
      setLoginMode('player');
    }
  }, [initialMode, allowCoachMode]);

  useEffect(() => {
    if (prefill) {
      setLoginMode('player');
      setFullName(prefill.name);
      setCode(prefill.code);
      setError(null);
    }
  }, [prefill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = authenticateAcrossAllWorkspaces(clubState, fullName, code, allowCoachMode);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setError(null);
    if (res.kind === 'coach' && onCoachLoginSuccess) {
      onCoachLoginSuccess(res.account, res.workspaceId, res.workspaceState);
      return;
    }
    if (res.kind === 'player') {
      onLoginSuccess(res.player, res.workspaceId, res.workspaceState);
    }
  };

  const isCoachMode = loginMode === 'coach' && allowCoachMode;

  return (
    <div className="flex flex-col h-full w-full bg-[#07080B] text-slate-100 overflow-y-auto">
      {/* Formal Obsidian Athletic Header (preserved 208px height) */}
      <div className="relative h-[208px] bg-[#07080B] text-white px-5 pt-6 pb-8 shrink-0 overflow-hidden flex flex-col justify-center">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 82% 14%, rgba(243,210,122,0.18), transparent 54%), radial-gradient(circle at 18% 92%, rgba(197,143,36,0.10), transparent 50%)',
          }}
        />
        <svg
          viewBox="0 0 360 180"
          className="absolute inset-0 w-full h-full opacity-[0.08] pointer-events-none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <circle cx="180" cy="175" r="76" fill="none" stroke="#F3D27A" strokeWidth="1.2" />
          <line x1="0" y1="175" x2="360" y2="175" stroke="#F3D27A" strokeWidth="1.2" />
        </svg>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="relative flex flex-col items-center text-center"
        >
          <FutbolInLogo className="h-[64px] w-auto" uid="login_hero" />
          <div className="mt-3.5 w-10 h-[2px] bg-[#C58F24] rounded-full" />
          <h1 className="font-display text-xl font-bold tracking-tight text-white mt-2.5">
            {isCoachMode ? 'Cuerpo Técnico · Partido en Vivo' : 'Portal del Jugador'}
          </h1>
          <div className="mt-2">
            <KinesiologoSignature variant="dark" />
          </div>
        </motion.div>
      </div>

      {/* Dark Obsidian Formal Sign-In Panel */}
      <div className="flex-1 px-4 -mt-3 pb-6 flex flex-col justify-between gap-3.5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.06, ease: 'easeOut' }}
          className={`rounded-2xl bg-[#11151D] border p-5 space-y-4 ${
            isCoachMode ? 'border-[#F3D27A]/35' : 'border-white/10'
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <div>
              <h2 className="font-display text-sm font-bold text-white tracking-[0.03em]">
                {isCoachMode ? 'Acceso Cuerpo Técnico (DT)' : 'Inicio de Sesión'}
              </h2>
              {isCoachMode && (
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Usa las mismas credenciales del portal DT para entrar directo al análisis
                </p>
              )}
            </div>
            <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-[#F3D27A]/25 flex items-center justify-center shrink-0">
              {isCoachMode ? (
                <Shield className="w-4 h-4 text-[#F3D27A]" />
              ) : (
                <Lock className="w-4 h-4 text-[#F3D27A]" />
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5" autoComplete="off" noValidate>
            {/* Full Name Field */}
            <div className="space-y-1.5">
              <label
                htmlFor="playerNameInput"
                className="block text-xs font-semibold text-slate-300 tracking-[0.01em]"
              >
                Nombre y Apellido
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="playerNameInput"
                  type="text"
                  autoComplete="off"
                  placeholder={isCoachMode ? 'Ej. Franco R López' : ''}
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (error) setError(null);
                  }}
                  className="w-full min-h-[46px] pl-10 pr-3.5 rounded-xl bg-[#090B10] border border-white/12 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:bg-[#0B0E14] focus:border-[#F3D27A] focus:ring-2 focus:ring-[#F3D27A]/20 transition-all"
                />
              </div>
            </div>

            {/* Club Code / Password Field */}
            <div className="space-y-1.5">
              <label
                htmlFor="playerCodeInput"
                className="block text-xs font-semibold text-slate-300 tracking-[0.01em]"
              >
                {isCoachMode ? 'Contraseña del Portal DT' : 'Código / Contraseña'}
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="playerCodeInput"
                  type={showCode ? 'text' : 'password'}
                  autoComplete="off"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (error) setError(null);
                  }}
                  className="w-full min-h-[46px] pl-10 pr-12 rounded-xl bg-[#090B10] border border-white/12 font-mono text-sm tracking-wider text-white placeholder:tracking-normal placeholder:font-sans placeholder:text-slate-500 focus:outline-none focus:bg-[#0B0E14] focus:border-[#F3D27A] focus:ring-2 focus:ring-[#F3D27A]/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowCode((s) => !s)}
                  aria-label={showCode ? 'Ocultar código' : 'Mostrar código'}
                  className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-white"
                >
                  {showCode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Validation Error */}
            {error && (
              <div
                role="alert"
                className="rounded-xl bg-rose-500/12 border border-rose-400/30 px-3 py-2.5 flex items-start gap-2 text-xs text-rose-200"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            {/* Formal Gold Primary CTA */}
            <button
              type="submit"
              className="w-full min-h-[48px] rounded-xl bg-[#C58F24] hover:bg-[#d69d2c] active:scale-[0.99] text-[#07080B] font-display text-sm font-bold tracking-wide flex items-center justify-center gap-2 transition-all"
            >
              <span>
                {isCoachMode ? 'Ingresar al Análisis de Partido' : 'Ingresar a mi Portal'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Cloud Sync Strip */}
          <div className="pt-2.5 border-t border-white/[0.08]">
            {cloudEmail ? (
              <div className="flex items-center gap-2 text-[11px] text-emerald-400">
                <Cloud className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  Nube sincronizada en vivo con el PC del DT
                </span>
              </div>
            ) : (
              <button
                type="button"
                disabled={cloudConnecting}
                onClick={onConnectCloud}
                className="w-full min-h-[42px] rounded-xl bg-[#090B10] hover:bg-white/[0.06] border border-white/10 px-3 py-2 flex items-center justify-between text-xs font-semibold text-slate-200 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <CloudOff className="w-4 h-4 text-[#F3D27A]" />
                  {cloudConnecting ? 'Conectando...' : 'Conectar nube PC ↔ Celular'}
                </span>
                <span className="text-[11px] text-[#F3D27A] font-bold">Google →</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              {isCoachMode
                ? 'Acceso exclusivo para Cuerpo Técnico con las mismas credenciales del portal DT.'
                : 'Tus entrenamientos y cuestionarios médicos se sincronizan directo con el Cuerpo Técnico.'}
            </span>
          </div>
        </motion.div>

        {/* Dedicated Mobile Coach Live Match Analysis Switch */}
        {allowCoachMode && (
          <button
            type="button"
            onClick={() => {
              setError(null);
              setFullName('');
              setCode('');
              setLoginMode((prev) => (prev === 'coach' ? 'player' : 'coach'));
            }}
            className="w-full min-h-[48px] rounded-2xl bg-[#11151D] hover:bg-[#161C27] border border-[#F3D27A]/35 px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors active:scale-[0.99]"
          >
            {isCoachMode ? (
              <>
                <div className="flex items-center gap-2.5 min-w-0">
                  <ArrowLeft className="w-4 h-4 text-[#F3D27A] shrink-0" />
                  <div className="min-w-0">
                    <div className="font-display text-xs font-bold text-white">
                      Volver a Portal del Jugador
                    </div>
                    <div className="text-[11px] text-slate-400 truncate">
                      Ingresar con credenciales de jugador
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="min-w-0">
                  <div className="font-display text-xs font-bold text-[#F3D27A]">
                    Modo Cuerpo Técnico
                  </div>
                  <div className="text-[11px] text-slate-300 truncate">
                    Análisis de partido en vivo (credenciales DT)
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#F3D27A] shrink-0" />
              </>
            )}
          </button>
        )}

        {/* Collapsible Brand Positioning & Philosophy (Quiénes Somos) */}
        <section
          aria-label="Quiénes Somos"
          className="rounded-2xl bg-[#11151D] border border-white/10 overflow-hidden"
        >
          <button
            type="button"
            onClick={() => setShowAbout((v) => !v)}
            aria-expanded={showAbout}
            className="w-full min-h-[48px] px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-white/[0.03] transition-colors"
          >
            <div className="min-w-0">
              <div className="font-display text-xs font-bold text-[#F3D27A]">
                Quiénes Somos
              </div>
              <div className="text-[11px] text-slate-300 truncate mt-0.5">
                Intensidad · Inteligente · Integral
              </div>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                showAbout ? 'rotate-180 text-[#F3D27A]' : ''
              }`}
            />
          </button>

          {showAbout && (
            <div className="px-4 pb-4 pt-1 border-t border-white/[0.08] space-y-3 text-xs leading-relaxed text-slate-300">
              <p>
                Nacimos para ser el sistema operativo del alto rendimiento. Creemos que el fútbol actual no se gestiona por intuición ni en planillas aisladas, sino conectando lo que pasa en la cancha con la ciencia del deporte.
              </p>
              <p>
                Creamos una plataforma pensada para que entrenadores, preparadores físicos y áreas médicas trabajen en sintonía: planifica, mide y protege a tu equipo desde un solo lugar.
              </p>
              <p className="rounded-xl bg-[#090B10] border border-[#F3D27A]/25 px-3 py-2.5 text-slate-100 font-medium">
                Todo lo que hacemos responde a una misma filosofía: mide la intensidad, decide con inteligencia y cuida de forma integral.
              </p>
              <div className="divide-y divide-white/[0.08] pt-1">
                <div className="py-2.5 first:pt-1">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#F3D27A]">01.</span>
                    <h3 className="font-display text-xs font-bold text-white">Intensidad</h3>
                  </div>
                  <p className="text-[11.5px] text-slate-300 mt-1">
                    Cuantificamos el esfuerzo real diario (s-RPE, recuperación y ritmo competitivo) para dosificar cada entrenamiento al máximo rendimiento.
                  </p>
                </div>
                <div className="py-2.5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#F3D27A]">02.</span>
                    <h3 className="font-display text-xs font-bold text-white">Inteligente</h3>
                  </div>
                  <p className="text-[11.5px] text-slate-300 mt-1">
                    Convertimos datos de carga, cuestionarios médicos y mapas tácticos en alertas tempranas y decisiones precisas para el cuerpo técnico.
                  </p>
                </div>
                <div className="pt-2.5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#F3D27A]">03.</span>
                    <h3 className="font-display text-xs font-bold text-white">Integral</h3>
                  </div>
                  <p className="text-[11.5px] text-slate-300 mt-1">
                    Unimos táctica, preparación física, kinesiología y bienestar en un solo sistema para acompañar al jugador en todas sus dimensiones.
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* In-App PWA Install Prompt */}
        <PWAInstallButton variant="mobile-card" />

        {/* Replay Intro & Footer */}
        <div className="flex items-center justify-between px-1 text-[11px] text-slate-400">
          <span>Fútbol in · 2026</span>
          <button
            type="button"
            onClick={onReplaySplash}
            className="min-h-[40px] inline-flex items-center gap-1.5 font-semibold text-slate-300 hover:text-[#F3D27A] transition-colors"
          >
            <Play className="w-3 h-3 fill-current" />
            Ver animación
          </button>
        </div>
      </div>
    </div>
  );
};
