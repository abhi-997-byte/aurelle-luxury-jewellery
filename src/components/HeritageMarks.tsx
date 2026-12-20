import React from 'react';
import type { WearingStudyType } from '../utils/catalog';

/**
 * Aurelle Royal Seal — inspired by traditional Indian gold hallmark emblems.
 * Used selectively on treasure boxes, product detail headers, and archival cards.
 */
export const AurelleRoyalSeal: React.FC<{
  className?: string;
  tone?: 'gold' | 'light' | 'dark';
  size?: number;
}> = ({ className = '', tone = 'gold', size = 44 }) => {
  const stroke =
    tone === 'light' ? '#FAF8F5' : tone === 'dark' ? '#30203C' : '#B58A45';
  const accent =
    tone === 'light' ? '#D6B77A' : tone === 'dark' ? '#B58A45' : '#D6B77A';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Scalloped outer antique hallmark ring */}
      <circle cx="32" cy="32" r="29" stroke={stroke} strokeWidth="0.9" strokeOpacity="0.72" />
      <circle
        cx="32"
        cy="32"
        r="24.5"
        stroke={accent}
        strokeWidth="0.75"
        strokeDasharray="2 2.2"
        strokeOpacity="0.82"
      />
      {/* Four lotus cardinal ticks */}
      <path d="M32 3V8M32 56V61M3 32H8M56 32H61" stroke={stroke} strokeWidth="0.85" strokeOpacity="0.7" />
      {/* Inner Aurelle diamond crest */}
      <path d="M32 15L45 32L32 49L19 32L32 15Z" stroke={stroke} strokeWidth="1" />
      <path d="M32 22L39.5 32L32 42L24.5 32L32 22Z" stroke={accent} strokeWidth="0.85" />
      {/* Subtle lotus core */}
      <circle cx="32" cy="32" r="2" fill={stroke} />
    </svg>
  );
};

/**
 * Antique Engraved Gold Divider — delicate ornamental motif inspired by Jaipur metalwork.
 */
export const AntiqueEngravedDivider: React.FC<{
  className?: string;
  tone?: 'gold' | 'light';
}> = ({ className = '', tone = 'gold' }) => {
  const color = tone === 'light' ? '#D6B77A' : '#B58A45';
  return (
    <div
      className={`flex items-center justify-center gap-3 w-full select-none ${className}`}
      aria-hidden="true"
    >
      <span
        className="flex-1 h-px"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${color}77 100%)`,
        }}
      />
      <svg
        width="54"
        height="16"
        viewBox="0 0 54 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M2 8C8 8 11 2.5 16 8C19 11 22 8 27 8C32 8 35 11 38 8C43 2.5 46 8 52 8"
          stroke={color}
          strokeWidth="0.85"
          strokeOpacity="0.85"
        />
        <path d="M27 2.5L31.5 8L27 13.5L22.5 8L27 2.5Z" stroke={color} strokeWidth="0.95" />
        <circle cx="27" cy="8" r="1.4" fill={color} />
        <circle cx="9" cy="8" r="0.9" fill={color} fillOpacity="0.7" />
        <circle cx="45" cy="8" r="0.9" fill={color} fillOpacity="0.7" />
      </svg>
      <span
        className="flex-1 h-px"
        style={{
          background: `linear-gradient(90deg, ${color}77 0%, transparent 100%)`,
        }}
      />
    </div>
  );
};

/**
 * Corner Heritage Filigree — understated engraved bracket motifs for treasure box frames.
 */
export const HeritageFrameCorners: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#B58A45',
}) => (
  <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
    <svg
      viewBox="0 0 28 28"
      className="absolute top-2.5 left-2.5 w-6 h-6 opacity-65"
      fill="none"
    >
      <path d="M1 22V1H22" stroke={color} strokeWidth="0.9" />
      <path d="M5 14V5H14" stroke={color} strokeWidth="0.65" strokeOpacity="0.7" />
      <circle cx="5" cy="5" r="1.1" fill={color} />
    </svg>
    <svg
      viewBox="0 0 28 28"
      className="absolute top-2.5 right-2.5 w-6 h-6 opacity-65 -scale-x-100"
      fill="none"
    >
      <path d="M1 22V1H22" stroke={color} strokeWidth="0.9" />
      <path d="M5 14V5H14" stroke={color} strokeWidth="0.65" strokeOpacity="0.7" />
      <circle cx="5" cy="5" r="1.1" fill={color} />
    </svg>
    <svg
      viewBox="0 0 28 28"
      className="absolute bottom-2.5 left-2.5 w-6 h-6 opacity-65 -scale-y-100"
      fill="none"
    >
      <path d="M1 22V1H22" stroke={color} strokeWidth="0.9" />
      <path d="M5 14V5H14" stroke={color} strokeWidth="0.65" strokeOpacity="0.7" />
      <circle cx="5" cy="5" r="1.1" fill={color} />
    </svg>
    <svg
      viewBox="0 0 28 28"
      className="absolute bottom-2.5 right-2.5 w-6 h-6 opacity-65 -scale-x-100 -scale-y-100"
      fill="none"
    >
      <path d="M1 22V1H22" stroke={color} strokeWidth="0.9" />
      <path d="M5 14V5H14" stroke={color} strokeWidth="0.65" strokeOpacity="0.7" />
      <circle cx="5" cy="5" r="1.1" fill={color} />
    </svg>
  </div>
);

/**
 * Atelier Wearing Proportion Study — respects the strict zero-face / zero-full-model rule.
 * Displays an architectural close-crop silhouette (neck/collarbone, jawline/ear, finger, or wrist)
 * paired softly with the exact ornament's velvet thumbnail and true wearing scale.
 */
export const AtelierWearingStudyPlate: React.FC<{
  type: WearingStudyType;
  pieceName: string;
  pieceImage: string;
  dimensionLabel: string;
}> = ({ type, pieceName, pieceImage, dimensionLabel }) => {
  const areaLabel =
    type === 'necklace'
      ? 'Collarbone & Upper Neck Drape'
      : type === 'earrings'
      ? 'Ear & Jawline Silhouette Study'
      : type === 'ring'
      ? 'Finger & Hand Scale Study'
      : 'Wrist Contour & Fit Study';

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F8F3EA] text-[#38251B] flex flex-col justify-between p-6 sm:p-8 select-none">
      {/* Subtle heritage dot filigree grid */}
      <div className="pointer-events-none absolute inset-0 heritage-ornament-grid opacity-55" aria-hidden="true" />
      <HeritageFrameCorners color="#B58A45" />

      {/* Header metadata (padded right to clear gallery expand button cleanly) */}
      <div className="relative z-10 flex items-center justify-between gap-3 pr-11 sm:pr-12 text-[10px] tracking-[0.22em] uppercase text-[#9E7D46]">
        <span>Atelier Drape Study</span>
        <span className="tabular-nums truncate">{dimensionLabel}</span>
      </div>

      {/* Central cropless architectural contour + softly inset piece study */}
      <div className="relative z-10 flex items-center justify-center flex-1 gap-6 sm:gap-8 my-3">
        <div className="relative w-32 h-36 sm:w-40 sm:h-44 flex items-center justify-center shrink-0">
          {type === 'necklace' && (
            <svg viewBox="0 0 180 180" fill="none" className="w-full h-full">
              {/* Neck, collarbone, upper chest drape only — strictly no head/face */}
              <path d="M62 12 C62 52 54 78 18 96 L10 165" stroke="#38251B" strokeWidth="1" strokeOpacity="0.45" />
              <path d="M118 12 C118 52 126 78 162 96 L170 165" stroke="#38251B" strokeWidth="1" strokeOpacity="0.45" />
              <path d="M40 105 C65 114 82 112 90 112 C98 112 115 114 140 105" stroke="#38251B" strokeWidth="0.7" strokeOpacity="0.28" strokeDasharray="3 3" />
              {/* Antique gold necklace contour along collarbone */}
              <path d="M56 64 C66 108 114 108 124 64" stroke="#B58A45" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M61 68 C70 102 110 102 119 68" stroke="#D6B77A" strokeWidth="1.2" strokeDasharray="2 3" />
              <circle cx="90" cy="99" r="5" fill="#B58A45" />
              <circle cx="90" cy="99" r="2.2" fill="#F8F3EA" />
              <path d="M90 104 L90 118" stroke="#B58A45" strokeWidth="0.9" strokeDasharray="2 2" />
              <text x="90" y="136" textAnchor="middle" fill="#665E64" fontSize="8" letterSpacing="2">
                COLLARBONE LINE
              </text>
            </svg>
          )}
          {type === 'earrings' && (
            <svg viewBox="0 0 180 180" fill="none" className="w-full h-full">
              {/* Partial jawline, ear, and neck line only — no face */}
              <path d="M74 14 C64 46 66 84 82 112 C94 134 90 156 84 170" stroke="#38251B" strokeWidth="1" strokeOpacity="0.45" />
              <path d="M69 52 C52 50 48 72 56 88 C62 98 72 98 76 86" stroke="#38251B" strokeWidth="1" strokeOpacity="0.52" />
              {/* Drop earring pendulum silhouette */}
              <circle cx="62" cy="92" r="4" stroke="#B58A45" strokeWidth="1.4" />
              <path d="M62 96 L62 112" stroke="#B58A45" strokeWidth="1.2" />
              <path d="M62 112 L71 124 L62 136 L53 124 Z" fill="#B58A45" fillOpacity="0.22" stroke="#B58A45" strokeWidth="1.3" />
              <circle cx="62" cy="147" r="7.5" fill="#D6B77A" stroke="#B58A45" strokeWidth="1.2" />
              {/* Dimension drop line */}
              <path d="M108 92 L120 92 M108 154 L120 154 M114 92 L114 154" stroke="#B58A45" strokeWidth="0.7" strokeOpacity="0.7" />
              <text x="128" y="126" fill="#665E64" fontSize="8" letterSpacing="1.6">
                DROP
              </text>
            </svg>
          )}
          {type === 'ring' && (
            <svg viewBox="0 0 180 180" fill="none" className="w-full h-full">
              {/* Cropped finger silhouette showing proportion */}
              <path d="M66 164 L66 72 C66 44 114 44 114 72 L114 164" stroke="#38251B" strokeWidth="1" strokeOpacity="0.42" />
              <path d="M74 62 C78 52 102 52 106 62" stroke="#38251B" strokeWidth="0.75" strokeOpacity="0.26" />
              {/* Band wrapping finger */}
              <rect x="64" y="108" width="52" height="10" rx="3" fill="#D6B77A" fillOpacity="0.35" stroke="#B58A45" strokeWidth="1.3" />
              {/* Oval crown setting */}
              <ellipse cx="90" cy="113" rx="14" ry="18" fill="#F8F3EA" stroke="#B58A45" strokeWidth="1.6" />
              <ellipse cx="90" cy="113" rx="9" ry="12" fill="#D6B77A" fillOpacity="0.32" stroke="#B58A45" strokeWidth="0.9" />
              <text x="90" y="150" textAnchor="middle" fill="#665E64" fontSize="8" letterSpacing="1.8">
                SOLITAIRE PROFILE
              </text>
            </svg>
          )}
          {type === 'bracelet' && (
            <svg viewBox="0 0 180 180" fill="none" className="w-full h-full">
              {/* Cropped wrist & forearm contour only */}
              <path d="M44 166 L52 72 C52 54 62 32 76 22 M136 166 L128 72 C128 54 118 32 104 22" stroke="#38251B" strokeWidth="1" strokeOpacity="0.42" />
              {/* Openwork cuff arc */}
              <path d="M46 94 C60 110 120 110 134 94 L136 116 C120 132 60 132 44 116 Z" fill="#D6B77A" fillOpacity="0.25" stroke="#B58A45" strokeWidth="1.4" />
              <path d="M52 105 C68 118 112 118 128 105" stroke="#B58A45" strokeWidth="0.9" strokeDasharray="3 3" />
              <circle cx="90" cy="112" r="5" fill="#B58A45" />
              <circle cx="90" cy="112" r="2.2" fill="#F8F3EA" />
              <text x="90" y="152" textAnchor="middle" fill="#665E64" fontSize="8" letterSpacing="1.8">
                WRIST CONTOUR
              </text>
            </svg>
          )}
        </div>

        {/* Matched midnight-velvet piece swatch for immediate visual recognition */}
        <div className="relative w-32 sm:w-40 aspect-[4/3] overflow-hidden border border-[#B58A45]/45 shadow-md shrink-0 bg-[#081226]">
          <img
            src={pieceImage}
            alt={`${pieceName} resting on midnight royal blue velvet`}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#081226]/55 via-transparent to-transparent" />
          <span className="absolute bottom-1.5 right-2 text-[9px] tracking-[0.18em] uppercase text-[#F8F3EA]/90">
            Actual Piece
          </span>
        </div>
      </div>

      {/* Footer note */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-t border-[#B58A45]/25 pt-3">
        <div>
          <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#38251B]">
            {areaLabel}
          </p>
          <p className="text-[12px] italic text-[#665E64]" style={{ fontFamily: 'var(--font-serif)' }}>
            Styled solely to honour proportion and craft.
          </p>
        </div>
        <AurelleRoyalSeal size={32} tone="gold" />
      </div>
    </div>
  );
};
