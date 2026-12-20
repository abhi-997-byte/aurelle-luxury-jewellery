import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const BraceletAtelierPlate: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`relative w-full h-full bg-[#30203C] text-[#FAF8F5] overflow-hidden flex flex-col justify-between p-8 md:p-10 ${className}`}
  >
    {/* Subtle radial champagne sheen */}
    <div
      className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-700 group-hover:opacity-100"
      style={{
        background:
          'radial-gradient(circle at 72% 26%, rgba(198,164,106,0.28) 0%, rgba(48,32,60,0) 62%)',
      }}
    />

    {/* Subtle hover sheen sweep across the dark plum plate */}
    <div
      className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
      style={{
        background:
          'linear-gradient(115deg, transparent 35%, rgba(233,224,241,0.12) 50%, transparent 65%)',
      }}
    />

    <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.24em] uppercase text-[#E9E0F1]/78">
      <span>Atelier Study</span>
      <span className="tabular-nums">Plate IV · 2026</span>
    </div>

    {/* Bespoke articulated diamond bracelet & cuff engraving */}
    <div className="relative z-10 my-6 flex items-center justify-center">
      <svg
        viewBox="0 0 360 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[385px] h-auto transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
        aria-hidden="true"
      >
        <ellipse
          cx="180"
          cy="112"
          rx="142"
          ry="74"
          stroke="#C6A46A"
          strokeWidth="0.65"
          strokeOpacity="0.4"
          strokeDasharray="3 5"
          className="origin-center transition-transform duration-1000 ease-out group-hover:rotate-[3deg]"
        />
        <ellipse
          cx="180"
          cy="112"
          rx="118"
          ry="56"
          stroke="#E9E0F1"
          strokeWidth="0.65"
          strokeOpacity="0.58"
        />
        <ellipse
          cx="180"
          cy="112"
          rx="104"
          ry="44"
          stroke="#C6A46A"
          strokeWidth="0.95"
          strokeOpacity="0.92"
        />

        <line x1="18" y1="112" x2="342" y2="112" stroke="#E9E0F1" strokeWidth="0.4" strokeOpacity="0.22" />
        <line x1="180" y1="20" x2="180" y2="204" stroke="#E9E0F1" strokeWidth="0.4" strokeOpacity="0.22" />

        {[
          { x: 76, y: 122, r: 7 },
          { x: 96, y: 140, r: 7.5 },
          { x: 122, y: 152, r: 8 },
          { x: 150, y: 160, r: 8.5 },
          { x: 180, y: 162, r: 11.5 },
          { x: 210, y: 160, r: 8.5 },
          { x: 238, y: 152, r: 8 },
          { x: 264, y: 140, r: 7.5 },
          { x: 284, y: 122, r: 7 },
        ].map((node, i) => (
          <g key={i} transform={`translate(${node.x} ${node.y})`}>
            <polygon
              points={`0,${-node.r} ${node.r * 0.85},0 0,${node.r} ${-node.r * 0.85},0`}
              fill={i === 4 ? 'rgba(233,224,241,0.28)' : 'rgba(48,32,60,0.86)'}
              stroke="#C6A46A"
              strokeWidth={i === 4 ? '1.3' : '0.95'}
            />
            <polygon
              points={`0,${-node.r * 0.45} ${node.r * 0.38},0 0,${node.r * 0.45} ${-node.r * 0.38},0`}
              stroke="#FAF8F5"
              strokeWidth="0.7"
              strokeOpacity="0.92"
            />
            <circle cx="0" cy="0" r={i === 4 ? '1.6' : '1.2'} fill="#FAF8F5" />
            {i === 4 && (
              <g stroke="#FAF8F5" strokeWidth="0.7" strokeOpacity="0.85">
                <line x1="0" y1="-22" x2="0" y2="22" />
                <line x1="-22" y1="0" x2="22" y2="0" />
              </g>
            )}
          </g>
        ))}

        <g transform="translate(180 62)">
          <rect
            x="-22"
            y="-7"
            width="44"
            height="14"
            fill="#30203C"
            stroke="#C6A46A"
            strokeWidth="0.9"
          />
          <polygon points="0,-5 6,0 0,5 -6,0" stroke="#FAF8F5" strokeWidth="0.7" />
        </g>

        <line x1="180" y1="186" x2="180" y2="202" stroke="#C6A46A" strokeWidth="0.6" strokeOpacity="0.7" />
        <circle cx="180" cy="202" r="1.5" fill="#C6A46A" />
      </svg>
    </div>

    <div className="relative z-10 flex items-end justify-between border-t border-[#FAF8F5]/14 pt-4 text-[10px] tracking-[0.2em] uppercase text-[#E9E0F1]/78">
      <span>Articulated Pavé Gallery</span>
      <span className="tabular-nums text-[#C6A46A]">18k · 4.25 ct</span>
    </div>
  </div>
);

export const BrandStoryFacetPlate: React.FC<{ className?: string }> = ({ className = '' }) => {
  const plateRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: plateRef,
    offset: ['start end', 'end start'],
  });
  const dialRotate = useTransform(scrollYProgress, [0, 1], [-18, 22]);

  return (
    <div
      ref={plateRef}
      className={`relative w-full h-full min-h-[440px] md:min-h-[600px] bg-[#E9E0F1]/50 border border-[#C6A46A]/30 overflow-hidden flex flex-col justify-between p-8 md:p-12 ${className}`}
    >
      {/* Hairline inner double-frame mat */}
      <div
        className="pointer-events-none absolute inset-3.5 border border-[#30203C]/8"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 30% 25%, rgba(250,248,245,0.94) 0%, rgba(233,224,241,0.42) 55%, rgba(242,237,229,0.88) 100%)',
        }}
      />

      <div className="relative z-10 flex items-center justify-between text-[10px] tracking-[0.24em] uppercase text-[#665E64]">
        <span>Maison Archive · Folio I</span>
        <span className="tabular-nums">Ref. 58° / 34°</span>
      </div>

      {/* Scroll-coupled Architectural Oval Brilliant Facet Study */}
      <div className="relative z-10 flex-1 flex items-center justify-center py-6">
        <svg
          viewBox="0 0 380 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full max-w-[360px] h-auto"
          aria-label="Architectural diamond facet geometry illustration"
        >
          {/* Rotating horological compass ring tied smoothly to scroll */}
          <motion.g
            style={{ rotate: dialRotate, transformOrigin: '190px 210px' }}
          >
            <circle cx="190" cy="210" r="160" stroke="#30203C" strokeWidth="0.55" strokeOpacity="0.22" />
            <circle
              cx="190"
              cy="210"
              r="146"
              stroke="#C6A46A"
              strokeWidth="0.8"
              strokeOpacity="0.72"
              strokeDasharray="2 7"
            />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="190"
                y1="44"
                x2="190"
                y2="56"
                stroke="#C6A46A"
                strokeWidth="0.9"
                strokeOpacity="0.75"
                transform={`rotate(${deg} 190 210)`}
              />
            ))}
          </motion.g>

          <line x1="190" y1="22" x2="190" y2="398" stroke="#30203C" strokeWidth="0.45" strokeOpacity="0.22" />
          <line x1="20" y1="210" x2="360" y2="210" stroke="#30203C" strokeWidth="0.45" strokeOpacity="0.22" />
          <line x1="68" y1="88" x2="312" y2="332" stroke="#C6A46A" strokeWidth="0.45" strokeOpacity="0.32" />
          <line x1="312" y1="88" x2="68" y2="332" stroke="#C6A46A" strokeWidth="0.45" strokeOpacity="0.32" />

          <ellipse
            cx="190"
            cy="210"
            rx="96"
            ry="132"
            fill="rgba(250,248,245,0.72)"
            stroke="#30203C"
            strokeWidth="1.25"
          />

          <ellipse cx="190" cy="210" rx="68" ry="96" stroke="#C6A46A" strokeWidth="0.95" />
          <polygon
            points="190,114 238,144 258,210 238,276 190,306 142,276 122,210 142,144"
            stroke="#30203C"
            strokeWidth="0.8"
            strokeOpacity="0.8"
            fill="rgba(233,224,241,0.25)"
          />
          <polygon
            points="190,78 258,144 286,210 258,276 190,342 122,276 94,210 122,144"
            stroke="#30203C"
            strokeWidth="0.55"
            strokeOpacity="0.45"
          />
          <polygon
            points="190,146 226,168 238,210 226,252 190,274 154,252 142,210 154,168"
            stroke="#C6A46A"
            strokeWidth="1.05"
            fill="rgba(250,248,245,0.8)"
          />

          <line x1="190" y1="146" x2="190" y2="78" stroke="#30203C" strokeWidth="0.65" strokeOpacity="0.5" />
          <line x1="190" y1="274" x2="190" y2="342" stroke="#30203C" strokeWidth="0.65" strokeOpacity="0.5" />
          <line x1="142" y1="210" x2="94" y2="210" stroke="#30203C" strokeWidth="0.65" strokeOpacity="0.5" />
          <line x1="238" y1="210" x2="286" y2="210" stroke="#30203C" strokeWidth="0.65" strokeOpacity="0.5" />
          <line x1="154" y1="168" x2="122" y2="117" stroke="#30203C" strokeWidth="0.55" strokeOpacity="0.45" />
          <line x1="226" y1="168" x2="258" y2="117" stroke="#30203C" strokeWidth="0.55" strokeOpacity="0.45" />
          <line x1="154" y1="252" x2="122" y2="303" stroke="#30203C" strokeWidth="0.55" strokeOpacity="0.45" />
          <line x1="226" y1="252" x2="258" y2="303" stroke="#30203C" strokeWidth="0.55" strokeOpacity="0.45" />

          <polygon points="190,203 197,210 190,217 183,210" fill="#C6A46A" />

          <text
            x="190"
            y="38"
            textAnchor="middle"
            fill="#665E64"
            fontSize="9"
            letterSpacing="3"
            fontFamily="DM Sans, sans-serif"
          >
            SYMMETRY · IDEAL
          </text>
          <text
            x="190"
            y="394"
            textAnchor="middle"
            fill="#665E64"
            fontSize="9"
            letterSpacing="3"
            fontFamily="DM Sans, sans-serif"
          >
            58 FACETS · OVAL STUDY
          </text>
        </svg>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#30203C]/12 pt-5">
        <p
          className="text-lg italic text-[#30203C]"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          “Light finds its voice in restraint.”
        </p>
        <span className="text-[10px] tracking-[0.22em] uppercase text-[#9E7D46]">
          Est. 2026
        </span>
      </div>
    </div>
  );
};

export const CraftsmanshipIllustration: React.FC<{
  variant: 'prong' | 'alloy' | 'proportion';
  light?: boolean;
}> = ({ variant, light = false }) => {
  const stroke = light ? '#FAF8F5' : '#30203C';
  const gold = light ? '#D6B77A' : '#B58A45';

  if (variant === 'prong') {
    return (
      <svg viewBox="0 0 180 120" fill="none" className="w-full max-w-[210px] h-auto" aria-hidden="true">
        <motion.path
          d="M52 44H128L108 66L90 88L72 66L52 44Z"
          stroke={stroke}
          strokeWidth="0.95"
          strokeOpacity="0.88"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M62 44L90 30L118 44"
          stroke={gold}
          strokeWidth="1.1"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        />
        <path d="M74 44L90 88L106 44" stroke={stroke} strokeWidth="0.6" strokeOpacity="0.45" />
        <motion.path
          d="M48 48C56 76 68 94 90 100C112 94 124 76 132 48"
          stroke={gold}
          strokeWidth="1.25"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.3, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        />
        <path d="M62 96C40 102 24 106 16 112" stroke={stroke} strokeWidth="0.7" strokeOpacity="0.4" />
        <path d="M118 96C140 102 156 106 164 112" stroke={stroke} strokeWidth="0.7" strokeOpacity="0.4" />
        <circle cx="90" cy="18" r="1.6" fill={gold} />
        <line x1="90" y1="18" x2="90" y2="27" stroke={gold} strokeWidth="0.6" strokeOpacity="0.65" />
      </svg>
    );
  }

  if (variant === 'alloy') {
    return (
      <svg viewBox="0 0 180 120" fill="none" className="w-full max-w-[210px] h-auto" aria-hidden="true">
        <motion.circle
          cx="72"
          cy="60"
          r="34"
          stroke={gold}
          strokeWidth="1.15"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.circle
          cx="108"
          cy="60"
          r="34"
          stroke={stroke}
          strokeWidth="0.85"
          strokeOpacity="0.78"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.25, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        />
        <circle cx="90" cy="60" r="16" stroke={gold} strokeWidth="0.65" strokeDasharray="2 4" />
        <polygon points="90,46 101,60 90,74 79,60" stroke={stroke} strokeWidth="0.85" fill="none" />
        <circle cx="90" cy="60" r="2.1" fill={gold} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 120" fill="none" className="w-full max-w-[210px] h-auto" aria-hidden="true">
      <rect x="28" y="20" width="124" height="80" stroke={stroke} strokeWidth="0.6" strokeOpacity="0.32" />
      <line x1="104" y1="20" x2="104" y2="100" stroke={gold} strokeWidth="0.75" strokeOpacity="0.8" />
      <motion.path
        d="M28 100A76 76 0 0 1 104 24"
        stroke={gold}
        strokeWidth="1.2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M104 24A48 48 0 0 1 152 72"
        stroke={stroke}
        strokeWidth="0.9"
        strokeOpacity="0.82"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      />
      <circle cx="104" cy="60" r="24" stroke={stroke} strokeWidth="0.6" strokeOpacity="0.38" strokeDasharray="3 4" />
      <polygon points="104,52 110,60 104,68 98,60" fill={gold} fillOpacity="0.95" />
    </svg>
  );
};
