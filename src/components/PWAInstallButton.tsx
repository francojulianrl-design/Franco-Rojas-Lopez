import React, { useState } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'mobile-card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'header' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  // In header mode, show when Chromium install prompt is ready OR on iOS
  if (variant === 'header' && !isInstallable && !isIOS) {
    return null;
  }

  return (
    <>
      {variant === 'header' ? (
        <button
          type="button"
          onClick={handleClick}
          className="h-8 px-2.5 rounded-lg bg-[#F3D27A]/15 hover:bg-[#F3D27A]/25 border border-[#F3D27A]/35 text-[#F3D27A] text-[11px] font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Instalar App</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className="w-full min-h-[44px] rounded-xl bg-[#11151D] hover:bg-[#171D28] border border-[#F3D27A]/25 px-3.5 py-2.5 flex items-center justify-between text-xs font-semibold text-slate-100 transition-colors"
        >
          <span className="flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-[#F3D27A]" />
            <span>
              {isInstallable
                ? 'Instalar Fútbol in en tu celular'
                : 'Agregar Fútbol in a pantalla de inicio'}
            </span>
          </span>
          <span className="text-[11px] font-bold text-[#F3D27A] whitespace-nowrap">
            {isInstallable ? 'Instalar →' : 'Ver cómo →'}
          </span>
        </button>
      )}

      {showGuide && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Cómo instalar Fútbol in en tu dispositivo"
        >
          <div className="w-full max-w-sm rounded-2xl bg-[#11151D] border border-white/15 p-5 text-white shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  Instalar Fútbol in como App
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Abre a pantalla completa desde el inicio de tu celular o PC
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Cerrar instrucciones"
                className="min-w-[36px] min-h-[36px] rounded-lg bg-white/8 hover:bg-white/15 flex items-center justify-center text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2.5 text-xs text-slate-200 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#C58F24] text-[#07080B] font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Abre este enlace en <strong>Safari</strong> y toca el botón{' '}
                    <strong className="inline-flex items-center gap-1 text-[#F3D27A]">
                      Compartir <Share className="w-3 h-3 inline" />
                    </strong>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#C58F24] text-[#07080B] font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Desliza hacia abajo y elige <strong>&ldquo;Agregar a inicio&rdquo;</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#C58F24] text-[#07080B] font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Toca <strong>Agregar</strong> y quedará instalada con el ícono de{' '}
                    <strong>Fútbol in</strong>.
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="space-y-2.5 text-xs text-slate-200 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#C58F24] text-[#07080B] font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Abre este enlace directamente en <strong>Chrome</strong> o <strong>Edge</strong>{' '}
                    (fuera de WhatsApp/Instagram).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#C58F24] text-[#07080B] font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Toca el menú <strong>⋮</strong> (arriba a la derecha) y elige{' '}
                    <strong className="text-[#F3D27A]">&ldquo;Instalar aplicación&rdquo;</strong> o{' '}
                    <strong>&ldquo;Agregar a pantalla principal&rdquo;</strong>.
                  </span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full min-h-[44px] rounded-xl bg-[#C58F24] hover:bg-[#d69d2c] text-[#07080B] font-display text-xs font-bold"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
};
