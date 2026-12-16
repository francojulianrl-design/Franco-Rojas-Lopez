import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ExternalLink, Loader2, Maximize2, Minimize2, Play, X } from 'lucide-react';
import { getVideoEmbedInfo } from '../data/clubData';

interface PlayerVideoPreviewProps {
  url?: string;
  title: string;
  compact?: boolean;
}

interface FullscreenElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void> | void;
  msRequestFullscreen?: () => Promise<void> | void;
}

interface FullscreenDocument extends Document {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
  msExitFullscreen?: () => Promise<void> | void;
}

interface WebkitVideoElement extends HTMLVideoElement {
  webkitEnterFullscreen?: () => void;
  webkitExitFullscreen?: () => void;
}

function getActiveFullscreenElement(): Element | null {
  if (typeof document === 'undefined') return null;
  const doc = document as FullscreenDocument;
  return doc.fullscreenElement || doc.webkitFullscreenElement || null;
}

export const PlayerVideoPreview: React.FC<PlayerVideoPreviewProps> = ({
  url,
  title,
  compact = false,
}) => {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const modalRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<WebkitVideoElement | null>(null);

  const info = getVideoEmbedInfo(url);

  const exitNativeFullscreen = useCallback(async () => {
    try {
      const doc = document as FullscreenDocument;
      if (doc.fullscreenElement && doc.exitFullscreen) {
        await doc.exitFullscreen();
      } else if (doc.webkitFullscreenElement && doc.webkitExitFullscreen) {
        await doc.webkitExitFullscreen();
      } else if (doc.msExitFullscreen && getActiveFullscreenElement()) {
        await doc.msExitFullscreen();
      }
    } catch {
      // ignore if already exited
    }
    try {
      const orientation = screen?.orientation as { unlock?: () => void } | undefined;
      orientation?.unlock?.();
    } catch {
      // orientation unlock not supported
    }
  }, []);

  const handleClose = useCallback(() => {
    if (getActiveFullscreenElement()) {
      void exitNativeFullscreen();
    }
    setIsExpanded(false);
    setIsNativeFullscreen(false);
    setLoaded(false);
    setOpen(false);
  }, [exitNativeFullscreen]);

  const handleToggleFullscreen = useCallback(async () => {
    const currentlyFull = isNativeFullscreen || isExpanded;

    if (currentlyFull) {
      if (getActiveFullscreenElement()) {
        await exitNativeFullscreen();
      }
      setIsNativeFullscreen(false);
      setIsExpanded(false);
      return;
    }

    setIsExpanded(true);

    if (info?.kind === 'video' && videoRef.current?.webkitEnterFullscreen) {
      try {
        videoRef.current.webkitEnterFullscreen();
        return;
      } catch {
        // fall through to standard Fullscreen API
      }
    }

    const el = modalRef.current as FullscreenElement | null;
    if (!el) return;

    try {
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        await el.webkitRequestFullscreen();
      } else if (el.msRequestFullscreen) {
        await el.msRequestFullscreen();
      }
      const isShortVideo = info ? /youtube\.com\/shorts\//i.test(info.original) : false;
      if (!isShortVideo) {
        const orientation = screen?.orientation as { lock?: (mode: string) => Promise<void> } | undefined;
        await orientation?.lock?.('landscape').catch(() => {});
      }
    } catch {
      // Edge-to-edge expanded mode stays active cleanly if native Fullscreen is restricted
    }
  }, [exitNativeFullscreen, info, isExpanded, isNativeFullscreen]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    const onFullscreenChange = () => {
      const active = Boolean(getActiveFullscreenElement());
      setIsNativeFullscreen(active);
      if (!active) {
        setIsExpanded(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onFullscreenChange);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', onFullscreenChange);
    };
  }, [open, handleClose]);

  if (!info) return null;

  if (info.kind === 'link') {
    return (
      <a
        href={info.original}
        target="_blank"
        rel="noopener noreferrer"
        className={`${compact ? 'mt-1.5' : 'mt-2'} inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-300/70 text-xs font-bold text-amber-900 hover:bg-[#0B0D11] hover:text-[#F3D27A] hover:border-[#0B0D11] transition-colors whitespace-nowrap`}
      >
        <Play className="w-3.5 h-3.5 fill-current shrink-0" />
        <span>Ver video</span>
        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
      </a>
    );
  }

  const isShort = /youtube\.com\/shorts\//i.test(info.original);
  const isFullMode = isNativeFullscreen || isExpanded;

  // Definite explicit width AND height on the stage prevents mobile/Safari
  // flex-item + aspect-ratio + iframe height:100% collapse (which renders black).
  const stageClass = isFullMode
    ? 'relative shrink-0 w-full h-full bg-black'
    : isShort
      ? 'relative shrink-0 w-[min(92vw,47.25vh)] h-[min(84vh,163.55vw)] rounded-2xl overflow-hidden bg-[#0B0D11] shadow-2xl ring-1 ring-white/15'
      : 'relative shrink-0 w-[min(96vw,149.33vh)] h-[min(84vh,54vw)] rounded-2xl overflow-hidden bg-[#0B0D11] shadow-2xl ring-1 ring-white/15';

  return (
    <div className={compact ? 'mt-1.5' : 'mt-2'}>
      <button
        type="button"
        onClick={() => {
          setLoaded(false);
          setOpen(true);
        }}
        className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-300/70 text-xs font-bold text-amber-900 hover:bg-[#0B0D11] hover:text-[#F3D27A] hover:border-[#0B0D11] active:scale-[0.98] transition-all whitespace-nowrap"
      >
        <Play className="w-3.5 h-3.5 fill-current shrink-0" />
        <span>Ver video</span>
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-label={`Reproductor de video: ${title}`}
            onClick={handleClose}
            className={`fixed inset-0 z-[120] flex items-center justify-center ${
              isFullMode ? 'bg-black p-0' : 'bg-black/95 px-2 py-16 sm:px-5 sm:py-16'
            }`}
          >
            {/* Minimalist Floating Controls: Fullscreen + Close only */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="fixed top-3 right-3 sm:top-4 sm:right-4 z-[130] flex items-center gap-2.5 pt-[env(safe-area-inset-top)] pr-[env(safe-area-inset-right)]"
            >
              <button
                type="button"
                onClick={handleToggleFullscreen}
                aria-label={isFullMode ? 'Salir de pantalla completa' : 'Pantalla completa'}
                className="min-h-[44px] min-w-[44px] px-3.5 rounded-full bg-black/80 hover:bg-white/20 active:scale-95 text-white border border-white/25 text-xs font-semibold flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-transform focus-visible:outline-2 focus-visible:outline-[#F3D27A]"
              >
                {isFullMode ? (
                  <>
                    <Minimize2 className="w-4 h-4 text-[#F3D27A] shrink-0" />
                    <span>Reducir</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-4 h-4 text-[#F3D27A] shrink-0" />
                    <span>Pantalla completa</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Cerrar video"
                className="min-h-[44px] min-w-[44px] rounded-full bg-black/80 hover:bg-white/20 active:scale-95 text-white border border-white/25 flex items-center justify-center shrink-0 transition-transform focus-visible:outline-2 focus-visible:outline-[#F3D27A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Maximized Cinema Stage */}
            <div onClick={(e) => e.stopPropagation()} className={stageClass}>
              {!loaded && (
                <div className="absolute inset-0 z-0 flex items-center justify-center text-white/75 pointer-events-none">
                  <Loader2 className="w-7 h-7 animate-spin text-[#F3D27A]" />
                </div>
              )}

              {info.kind === 'iframe' ? (
                <iframe
                  src={info.src}
                  title={`Video: ${title}`}
                  onLoad={() => setLoaded(true)}
                  className="absolute inset-0 z-10 w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                <video
                  ref={videoRef}
                  src={info.src}
                  controls
                  playsInline
                  preload="metadata"
                  onLoadedData={() => setLoaded(true)}
                  className="absolute inset-0 z-10 w-full h-full object-contain bg-black"
                />
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
