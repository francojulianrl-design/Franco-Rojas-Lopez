import React, { useState } from 'react';

export const KINESIOLOGO_LOGO_PATH = '/assets/aistudio/CUELLO_dd0e524f.png';

interface KinesiologoSignatureProps {
  variant?: 'dark' | 'light' | 'compact';
  className?: string;
}

export const KinesiologoSignature: React.FC<KinesiologoSignatureProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const isLight = variant === 'light';
  const isCompact = variant === 'compact';

  return (
    <div
      className={`inline-flex items-center ${
        isCompact ? 'gap-2' : 'gap-2.5'
      } select-none ${className}`}
    >
      <div
        className={`${
          isCompact ? 'w-6 h-6 rounded-md' : 'w-7 h-7 rounded-lg'
        } shrink-0 overflow-hidden flex items-center justify-center ${
          isLight
            ? 'bg-[#0B0D11] border border-slate-300/80 p-1'
            : 'bg-transparent p-0.5'
        }`}
      >
        {!imgFailed ? (
          <img
            src={KINESIOLOGO_LOGO_PATH}
            alt="Logo Kinesiólogo Franco R. López"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-contain"
          />
        ) : (
          <span className="font-display text-[10px] font-bold text-[#F3D27A]">FL</span>
        )}
      </div>

      <p
        className={`flex items-baseline gap-1.5 leading-none whitespace-nowrap ${
          isCompact ? 'text-[10.5px]' : 'text-[11px]'
        }`}
      >
        <span
          className={`font-display font-semibold tracking-[0.05em] ${
            isLight ? 'text-slate-800' : 'text-[#F3D27A]/90'
          }`}
        >
          Franco R. López
        </span>
        <span className={isLight ? 'text-slate-300' : 'text-slate-600'} aria-hidden="true">
          ·
        </span>
        <span
          className={`text-[10px] uppercase tracking-[0.14em] ${
            isLight ? 'text-slate-500' : 'text-slate-400'
          }`}
        >
          Kinesiólogo
        </span>
      </p>
    </div>
  );
};
