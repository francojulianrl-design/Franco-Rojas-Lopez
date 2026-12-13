import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FutbolInLogo } from './FutbolInLogo';
import { KinesiologoSignature } from './KinesiologoSignature';

interface SplashOverlayProps {
  visible: boolean;
  runKey: number;
  contained?: boolean;
  onFinish: () => void;
}

export const SplashOverlay: React.FC<SplashOverlayProps> = ({
  visible,
  runKey,
  contained = false,
  onFinish,
}) => {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      onFinish();
    }, 4550);
    return () => window.clearTimeout(timer);
  }, [visible, runKey, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`splash_${runKey}`}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          className={`${
            contained ? 'absolute' : 'fixed'
          } inset-0 z-50 bg-[#0B0D11] text-white flex flex-col items-center justify-center p-6 overflow-hidden select-none`}
          role="dialog"
          aria-label="Animación de bienvenida Fútbol in"
        >
          {/* Subtle Warm Champagne Radial Glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(243,210,122,0.14), transparent 58%)',
            }}
          />

          {/* Subtle Architectural Pitch Lines */}
          <svg
            viewBox="0 0 400 700"
            className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <rect x="24" y="24" width="352" height="652" fill="none" stroke="#F3D27A" strokeWidth="1.2" />
            <line x1="24" y1="350" x2="376" y2="350" stroke="#F3D27A" strokeWidth="1.2" />
            <circle cx="200" cy="350" r="56" fill="none" stroke="#F3D27A" strokeWidth="1.2" />
          </svg>

          {/* Animated Signature Fútbol in Emblem */}
          <div className="relative w-full max-w-[360px] sm:max-w-[440px]">
            <FutbolInLogo
              animated
              uid={`sp_${runKey}`}
              className="w-full h-auto block drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
            />
          </div>

          {/* Institutional Tagline Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.9, duration: 0.65, ease: 'easeOut' }}
            className="relative mt-6 text-center flex flex-col items-center gap-2"
          >
            <div className="text-[11px] font-display font-bold tracking-[0.26em] uppercase text-[#F3D27A]">
              Portal Oficial del Jugador
            </div>
            <KinesiologoSignature variant="dark" />
          </motion.div>

          {/* Sleek Gold Progress Bar */}
          <div className="relative mt-8 w-44 h-[2px] rounded-full bg-white/10 overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 4.35, ease: 'linear' }}
              style={{ transformOrigin: '0% 50%' }}
              className="h-full w-full bg-gradient-to-r from-[#B07E24] via-[#F3D27A] to-[#C58F24]"
            />
          </div>

          {/* Discreet Skip Button */}
          <button
            type="button"
            onClick={onFinish}
            className="absolute bottom-5 right-5 min-h-[44px] px-4 rounded-xl border border-white/15 bg-white/5 hover:bg-white/12 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
          >
            Omitir
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
