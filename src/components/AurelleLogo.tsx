import React from 'react';

interface AurelleLogoProps {
  className?: string;
  markOnly?: boolean;
  tone?: 'dark' | 'light' | 'gold';
}

export const AurelleDiamondMark: React.FC<{ className?: string; strokeColor?: string }> = ({
  className = 'w-5 h-5',
  strokeColor = 'currentColor',
}) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M18 3L30 18L18 33L6 18L18 3Z"
      stroke={strokeColor}
      strokeWidth="1.1"
    />
    <path
      d="M18 9L25 18L18 27L11 18L18 9Z"
      stroke="#C6A46A"
      strokeWidth="0.95"
    />
    <path
      d="M6 18H30"
      stroke={strokeColor}
      strokeWidth="0.6"
      strokeOpacity="0.45"
    />
    <path
      d="M18 3V33"
      stroke={strokeColor}
      strokeWidth="0.6"
      strokeOpacity="0.45"
    />
    <circle cx="18" cy="18" r="1.4" fill="#C6A46A" />
  </svg>
);

export const AurelleLogo: React.FC<AurelleLogoProps> = ({
  className = '',
  markOnly = false,
  tone = 'dark',
}) => {
  const colorClass =
    tone === 'light'
      ? 'text-[#FAF8F5]'
      : tone === 'gold'
      ? 'text-[#C6A46A]'
      : 'text-[#242124]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${colorClass} ${className}`}>
      <AurelleDiamondMark className="w-[18px] h-[18px] shrink-0" strokeColor="currentColor" />
      {!markOnly && (
        <span
          className="text-[1.15rem] md:text-[1.25rem] tracking-[0.28em] font-medium leading-none uppercase"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          Aurelle
        </span>
      )}
    </span>
  );
};
