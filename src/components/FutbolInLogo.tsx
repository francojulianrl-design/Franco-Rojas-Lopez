import React, { useEffect, useState } from 'react';
import { isCustomPlayerPhoto } from '../data/clubData';

interface FutbolInLogoProps {
  className?: string;
  uid?: string;
  animated?: boolean;
}

export const FutbolInLogo: React.FC<FutbolInLogoProps> = ({
  className = 'h-8 w-auto',
  uid = 'fi',
  animated = false,
}) => {
  const animCss = animated
    ? `
      @keyframes cameraAction_${uid} {
        0%, 69% { transform: translate(-622px, -85px) scale(2.4); animation-timing-function: cubic-bezier(0.32, 0, 0.15, 1); }
        95%, 100% { transform: translate(0px, 0px) scale(1); }
      }
      @keyframes ballX_${uid} {
        0% { opacity: 0; transform: translateX(44px); animation-timing-function: linear; }
        4% { opacity: 1; transform: translateX(39.6px); animation-timing-function: linear; }
        10% { transform: translateX(33px); animation-timing-function: linear; }
        26% { transform: translateX(16px); animation-timing-function: linear; }
        41%, 100% { opacity: 1; transform: translateX(0px); }
      }
      @keyframes ballY_${uid} {
        0% { transform: translateY(-29px); animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19); }
        10% { transform: translateY(-15.4px); animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1); }
        18% { transform: translateY(-25.5px); animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19); }
        26% { transform: translateY(-15.4px); animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1); }
        33% { transform: translateY(-21px); animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19); }
        41% { transform: translateY(3.1px); animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1); }
        47% { transform: translateY(-7.5px); animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19); }
        53% { transform: translateY(3.0px); animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1); }
        58% { transform: translateY(-3.0px); animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19); }
        62.5% { transform: translateY(2.8px); animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1); }
        67%, 100% { transform: translateY(0px); }
      }
      @keyframes ballSquash_${uid} {
        0%, 8% { transform: scale(0.95, 1.05); }
        10% { transform: scale(1.12, 0.88); }
        12.5% { transform: scale(0.96, 1.04); }
        18%, 24% { transform: scale(1, 1); }
        26% { transform: scale(1.11, 0.89); }
        28.5% { transform: scale(0.96, 1.04); }
        33% { transform: scale(1, 1); }
        39% { transform: scale(0.92, 1.08); }
        41% { transform: scale(1.15, 0.85); }
        43.5% { transform: scale(0.94, 1.06); }
        47%, 51.5% { transform: scale(1, 1); }
        53% { transform: scale(1.09, 0.91); }
        55% { transform: scale(0.97, 1.03); }
        58%, 61% { transform: scale(1, 1); }
        62.5% { transform: scale(1.05, 0.95); }
        65%, 100% { transform: scale(1, 1); }
      }
      @keyframes ballSpin_${uid} {
        0% { transform: rotate(0deg); animation-timing-function: cubic-bezier(0.25, 0.8, 0.35, 1); }
        48%, 100% { transform: rotate(-360deg); }
      }
      @keyframes revealRest_${uid} {
        0%, 70% { opacity: 0; }
        93%, 100% { opacity: 1; }
      }
      .cam_${uid} { transform-box: view-box; transform-origin: 0px 0px; animation: cameraAction_${uid} 4.1s linear forwards; }
      .bx_${uid} { opacity: 0; transform-box: view-box; transform-origin: 335px 69.5px; animation: ballX_${uid} 4.1s linear forwards; }
      .by_${uid} { transform-box: view-box; transform-origin: 335px 69.5px; animation: ballY_${uid} 4.1s linear forwards; }
      .bsq_${uid} { transform-box: view-box; transform-origin: 335px 69.5px; animation: ballSquash_${uid} 4.1s ease-out forwards; }
      .bsp_${uid} { transform-box: view-box; transform-origin: 335px 69.5px; animation: ballSpin_${uid} 4.1s linear forwards; }
      .rst_${uid} { opacity: 0; animation: revealRest_${uid} 4.1s ease-out forwards; }
    `
    : '';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 426 165"
      className={className}
      aria-label="Fútbol in"
      role="img"
    >
      <defs>
        <linearGradient id={`trophyShadow_${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F3D27A" />
          <stop offset="50%" stopColor="#B07E24" />
          <stop offset="100%" stopColor="#38280B" />
        </linearGradient>
        <linearGradient id={`champagneGrad_${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F7DC88" />
          <stop offset="100%" stopColor="#BE8723" />
        </linearGradient>
        <clipPath id={`miniClassicBall_${uid}`}>
          <circle cx="335" cy="69.5" r="5.5" />
        </clipPath>
        {animated && <style>{animCss}</style>}
      </defs>
      <rect x="0" y="0" width="426" height="165" rx="18" fill="#0B0D11" />
      <g className={animated ? `cam_${uid}` : undefined}>
        <rect x="0" y="0" width="426" height="165" fill="none" />
        <g className={animated ? `rst_${uid}` : undefined}>
          <g transform="translate(76, 82) scale(1.25) translate(-68, -74)">
            <circle cx="68" cy="39" r="14.5" fill={`url(#trophyShadow_${uid})`} />
            <path
              d="M 56 35 Q 68 42 80 35"
              fill="none"
              stroke="#0B0D11"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M 54 108 C 58 92, 57 78, 50 62 C 46 52, 47 41, 51 36 C 50 44, 53 52, 61 59 C 68 66, 72 82, 67 108 Z"
              fill={`url(#trophyShadow_${uid})`}
            />
            <path
              d="M 71 108 C 75 88, 74 74, 69 62 C 77 59, 85 50, 86 37 C 89 43, 90 52, 86 62 C 80 76, 79 90, 82 108 Z"
              fill={`url(#trophyShadow_${uid})`}
            />
            <rect x="51" y="111" width="34" height="4.5" rx="2" fill="#4B3610" />
            <rect x="46" y="118" width="44" height="5.5" rx="2.5" fill="#2B1F09" />
          </g>
          <g transform="translate(128, 63) scale(0.76) translate(-114, -53)">
            <g fill="#FFFFFF">
              <path d="M 114 63 Q 114 53 124 53 L 144 53 L 144 62 L 123 62 L 123 70 L 140 70 L 140 79 L 123 79 L 123 95 L 114 95 Z" />
              <path d="M 152 53 L 161 53 L 161 82 Q 161 86 165 86 L 173 86 Q 177 86 177 82 L 177 53 L 186 53 L 186 83 Q 186 95 174 95 L 164 95 Q 152 95 152 83 Z" />
              <path d="M 194 53 L 226 53 L 226 62 L 214.5 62 L 214.5 95 L 205.5 95 L 205.5 62 L 194 62 Z" />
              <path
                fillRule="evenodd"
                d="M 234 53 L 257 53 C 266 53 268 59 268 64 C 268 69 265 72 261 73.5 C 266 75 269 78.5 269 84 C 269 90 266 95 257 95 L 234 95 Z M 243 61 L 255 61 C 258 61 259 63 259 65.5 C 259 68 258 70 255 70 L 243 70 Z M 243 78 L 256 78 C 259 78 260 80.5 260 83 C 260 85.5 259 87 256 87 L 243 87 Z"
              />
              <path
                fillRule="evenodd"
                d="M 288 53 L 300 53 Q 312 53 312 65 L 312 83 Q 312 95 300 95 L 288 95 Q 276 95 276 83 L 276 65 Q 276 53 288 53 Z M 290 62 L 298 62 Q 303 62 303 67 L 303 81 Q 303 86 298 86 L 290 86 Q 285 86 285 81 L 285 67 Q 285 62 290 62 Z"
              />
              <path d="M 320 53 L 329 53 L 329 86 L 350 86 L 350 95 L 330 95 Q 320 95 320 85 Z" />
            </g>
            <path d="M 169 41 L 177 41 L 171 48 L 164 48 Z" fill={`url(#champagneGrad_${uid})`} />
          </g>
          <text
            x="128"
            y="112"
            fontFamily="'Chakra Petch', system-ui, sans-serif"
            fontSize="7.8"
            fontWeight="700"
            letterSpacing="2.1"
            fill="#9CA3AF"
          >
            INTEGRAL · INTELIGENTE · INTENSIDAD
          </text>
        </g>
        <g>
          <path d="M 325 59 L 378 59 L 371 98 L 318 98 Z" fill={`url(#champagneGrad_${uid})`} />
          <g fill="#0B0D11">
            <rect x="331.5" y="77.5" width="7" height="15.5" rx="1.2" />
            <path d="M 344 74.5 L 350.5 74.5 L 350.5 76.8 C 352.8 74.2 355.5 73.5 358.8 73.5 C 365 73.5 367.5 77 367.5 82.5 L 367.5 93 L 361 93 L 361 83.2 C 361 80 359.5 78.8 356.5 78.8 C 353.5 78.8 350.5 80.5 350.5 84 L 350.5 93 L 344 93 Z" />
          </g>
        </g>
        <g className={animated ? `bx_${uid}` : undefined}>
          <g className={animated ? `by_${uid}` : undefined}>
            <g className={animated ? `bsq_${uid}` : undefined}>
              <g className={animated ? `bsp_${uid}` : undefined}>
                <g clipPath={`url(#miniClassicBall_${uid})`}>
                  <circle cx="335" cy="69.5" r="5.5" fill="#FFFFFF" />
                  <polygon
                    points="335,67.4 337.0,68.85 336.23,71.2 333.77,71.2 333.0,68.85"
                    fill="#0B0D11"
                  />
                  <g stroke="#0B0D11" strokeWidth="0.75" strokeLinecap="round">
                    <line x1="335" y1="67.4" x2="335" y2="65.7" />
                    <line x1="337.0" y1="68.85" x2="338.6" y2="68.3" />
                    <line x1="336.23" y1="71.2" x2="337.2" y2="72.6" />
                    <line x1="333.77" y1="71.2" x2="332.8" y2="72.6" />
                    <line x1="333.0" y1="68.85" x2="331.4" y2="68.3" />
                  </g>
                  <g fill="#0B0D11">
                    <polygon points="335,65.7 332.5,63.5 337.5,63.5" />
                    <polygon points="338.6,68.3 339.5,65.3 341.2,69.8" />
                    <polygon points="337.2,72.6 340.5,72.5 336.2,75.5" />
                    <polygon points="332.8,72.6 333.8,75.5 329.5,72.5" />
                    <polygon points="331.4,68.3 328.8,69.8 330.5,65.3" />
                  </g>
                </g>
                <circle
                  cx="335"
                  cy="69.5"
                  r="5.5"
                  fill="none"
                  stroke="#0B0D11"
                  strokeWidth="0.7"
                />
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
};

export const PlayerAvatarSvg: React.FC<{
  name: string;
  number: number;
  photo?: string;
  className?: string;
}> = ({ name, number, photo, className = 'w-14 h-14' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [photo]);

  const hasCustomPhoto = isCustomPlayerPhoto(photo) && !imgFailed;

  if (hasCustomPhoto && photo) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl bg-[#0B0D11] border border-[#F3D27A]/40 ${className}`}
        aria-label={name}
      >
        <img
          src={photo}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-top"
        />
      </div>
    );
  }

  const parts = name.trim().split(/\s+/).filter(Boolean);
  const initials =
    parts.length >= 2
      ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
      : parts[0]
        ? parts[0].slice(0, 2).toUpperCase()
        : 'FI';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      className={className}
      aria-label={name}
      role="img"
    >
      <rect width="120" height="120" rx="20" fill="#0B0D11" />
      <rect x="0" y="0" width="120" height="4" fill="#C58F24" />
      <circle cx="60" cy="44" r="21" fill="#161D29" stroke="#F3D27A" strokeWidth="2" />
      <path d="M22 116 C26 84, 42 74, 60 74 C78 74, 94 84, 98 116" fill="#161D29" />
      <path
        d="M44 76 L60 92 L76 76"
        fill="none"
        stroke="#F3D27A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <text
        x="60"
        y="50"
        textAnchor="middle"
        fill="#F3D27A"
        fontFamily="Chakra Petch, Plus Jakarta Sans, sans-serif"
        fontSize="16"
        fontWeight="700"
      >
        {initials}
      </text>
      <text
        x="60"
        y="109"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="JetBrains Mono, monospace"
        fontSize="12"
        fontWeight="700"
      >
        #{number}
      </text>
    </svg>
  );
};
