import React from 'react';

interface ClubCrestBadgeProps {
  clubName?: string;
  clubCrest?: string;
  isSolo?: boolean;
  className?: string;
}

export const ClubCrestBadge: React.FC<ClubCrestBadgeProps> = ({
  clubName = 'Plantel Principal',
  clubCrest = '',
  isSolo = false,
  className = 'w-7 h-7',
}) => {
  const hasCustomImage =
    !isSolo &&
    typeof clubCrest === 'string' &&
    (clubCrest.startsWith('data:image/') || /^https?:\/\//i.test(clubCrest));

  const initials = isSolo
    ? 'IN'
    : String(clubName || 'FI')
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join('') || 'FI';

  return (
    <div
      className={`${className} rounded-lg bg-[#0B0D11] border border-[#F3D27A]/35 flex items-center justify-center overflow-hidden shrink-0`}
      title={isSolo ? 'Seguimiento Individual · Fútbol in' : clubName}
    >
      {hasCustomImage ? (
        <img
          src={clubCrest}
          alt={`Escudo ${clubName}`}
          className="w-full h-full object-contain p-0.5"
          referrerPolicy="no-referrer"
        />
      ) : (
        <svg viewBox="0 0 48 48" className="w-full h-full" aria-hidden="true">
          <path
            d="M24 4L40 10V22.5C40 32.8 33 40.8 24 44C15 40.8 8 32.8 8 22.5V10L24 4Z"
            fill="#141923"
            stroke="#F3D27A"
            strokeWidth="2.4"
          />
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fill="#F3D27A"
            fontFamily="Chakra Petch, sans-serif"
            fontSize="14"
            fontWeight="700"
          >
            {initials}
          </text>
        </svg>
      )}
    </div>
  );
};
