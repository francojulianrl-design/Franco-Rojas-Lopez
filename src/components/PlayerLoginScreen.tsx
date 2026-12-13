import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Cloud,
  CloudOff,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Play,
  ShieldCheck,
  User,
} from 'lucide-react';
import { Player, authenticatePlayer, getPosObj } from '../data/clubData';
import { FutbolInLogo } from './FutbolInLogo';
import { KinesiologoSignature } from './KinesiologoSignature';
import { PWAInstallButton } from './PWAInstallButton';

interface PlayerLoginScreenProps {
  squad: Player[];
  prefill?: { name: string; code: string; nonce: number } | null;
  cloudEmail: string | null;
  cloudConnecting: boolean;
  onConnectCloud: () => void;
  onLoginSuccess: (player: Player) => void;
  onReplaySplash: () => void;
  onOpenDtMode?: () => void;
}

export const PlayerLoginScreen: React.FC<PlayerLoginScreenProps> = ({
  squad,
  prefill,
  cloudEmail,
  cloudConnecting,
  onConnectCloud,
  onLoginSuccess,
  onReplaySplash,
  onOpenDtMode,
}) => {
  const [fullName, setFullName] = useState('');
  const [code, setCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDemoList, setShowDemoList] = useState(false);

  useEffect(() => {
    if (prefill) {
      setFullName(prefill.name);
      setCode(prefill.code);
      setError(null);
    }
  }, [prefill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = authenticatePlayer(squad, fullName, code);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setError(null);
    onLoginSuccess(res.player);
  };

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
            Portal del Jugador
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
          className="rounded-2xl bg-[#11151D] border border-white/10 p-5 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <div>
              <h2 className="font-display text-sm font-bold text-white tracking-[0.03em]">
                Inicio de Sesión
              </h2>
              <p className="text-[11px] text-slate-400 mt-0.5 tracking-[0.01em]">
                Escribe tu nombre y tu clave del club (ej. 1902)
              </p>
            </div>
            <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-[#F3D27A]/25 flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4 text-[#F3D27A]" />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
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
                  list="squad-names-list"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Ej. Carlos Espí"
                  className="w-full min-h-[46px] pl-10 pr-3.5 rounded-xl bg-[#090B10] border border-white/12 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:bg-[#0B0E14] focus:border-[#F3D27A] focus:ring-2 focus:ring-[#F3D27A]/20 transition-all"
                />
                <datalist id="squad-names-list">
                  {squad.map((p) => (
                    <option key={p.id} value={p.name} />
                  ))}
                </datalist>
              </div>
            </div>

            {/* Club Code Field (default 1902) */}
            <div className="space-y-1.5">
              <label
                htmlFor="playerCodeInput"
                className="block text-xs font-semibold text-slate-300 tracking-[0.01em]"
              >
                Código / Contraseña
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="playerCodeInput"
                  type={showCode ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Ej. 1902"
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
              <span>Ingresar a mi Portal</span>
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
              Tus entrenamientos y cuestionarios médicos se sincronizan directo con el Cuerpo Técnico.
            </span>
          </div>
        </motion.div>

        {/* In-App PWA Install Prompt */}
        <PWAInstallButton variant="mobile-card" />

        {/* Collapsible Dark Squad Directory Helper */}
        <div className="rounded-2xl bg-[#11151D] border border-white/10 overflow-hidden">
          <button
            type="button"
            onClick={() => setShowDemoList((v) => !v)}
            className="w-full min-h-[44px] px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-slate-200 hover:bg-white/[0.04] transition-colors"
          >
            <span>Ver jugadores registrados (clave inicial: 1902)</span>
            {showDemoList ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {showDemoList && (
            <div className="px-3 pb-3 pt-1.5 border-t border-white/[0.08] space-y-1.5 max-h-52 overflow-y-auto">
              {squad.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setFullName(p.name);
                    setCode(p.accessCode);
                    setError(null);
                    setShowDemoList(false);
                  }}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#090B10] hover:bg-white/[0.06] border border-white/[0.08] flex items-center justify-between text-left transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">
                      <span className="font-mono text-[#F3D27A] mr-1.5">#{p.number}</span>
                      {p.name}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {getPosObj(p.posCode).short} · {p.clinicalStatus}
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#F3D27A] bg-[#161B26] border border-white/10 px-2 py-1 rounded-lg shrink-0 tabular-nums">
                    {p.accessCode}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Replay Intro & Discreet DT Access */}
        <div className="flex items-center justify-between px-1 text-[11px] text-slate-400">
          <div className="flex items-center gap-2.5">
            <span>Fútbol in · 2026</span>
            {onOpenDtMode && (
              <>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <button
                  type="button"
                  onClick={onOpenDtMode}
                  className="min-h-[36px] font-semibold text-slate-400 hover:text-[#F3D27A] transition-colors"
                >
                  Acceso DT
                </button>
              </>
            )}
          </div>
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
