import type { CSSProperties } from 'react';

export interface KilnClaneLogoProps {
  variant?: 'lockup' | 'monogram' | 'wordmark';
  className?: string;
  size?: number;
  style?: CSSProperties;
}

/**
 * Precision Vector Identity for KILN & CLANE — Architectural Timber & Woven
 *
 * - monogram: Isometric/mitered K + C interlocking timber-beam strokes
 *             with fine octagonal rattan cane lattice nested inside the counter.
 * - lockup:   Monogram + 1px vertical hairline + Cormorant Garamond title + Plus Jakarta Sans subtitle.
 * - wordmark: Full-width monumental SVG wordmark for architectural footer.
 */
export function KilnClaneLogo({
  variant = 'lockup',
  className = '',
  size = 40,
  style,
}: KilnClaneLogoProps) {
  const monogramSvg = (w: number, h: number) => (
    <svg
      width={w}
      height={h}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: 'block', flexShrink: 0 }}
    >
      {/* Outer Architectural Drafting Frame */}
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1"
      />
      {/* Corner Miter Ticks */}
      <path
        d="M3 11V3H11M53 3H61V11M61 53V61H53M11 61H3V53"
        stroke="var(--accent-brass)"
        strokeWidth="1.25"
      />

      {/* Inner Octagonal Rattan Cane Lattice Counter */}
      <g stroke="var(--accent-brass)" strokeOpacity="0.52" strokeWidth="0.75">
        <polygon points="35,19 45,19 51,25 51,39 45,45 35,45 29,39 29,25" />
        <line x1="33" y1="22" x2="48" y2="37" />
        <line x1="29" y1="28" x2="45" y2="44" />
        <line x1="47" y1="22" x2="32" y2="37" />
        <line x1="51" y1="28" x2="35" y2="44" />
      </g>

      {/* Beveled Timber-Beam 'K' */}
      <path
        d="M15 14V50M15 32L31 15M19.5 29.5L32.5 49"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />

      {/* Interlocking Mitered 'C' */}
      <path
        d="M50 21.5L44.5 16H34.5L26 24.5V39.5L34.5 48H44.5L50 42.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />

      {/* Brass Mortise Dowel Accent */}
      <circle cx="15" cy="32" r="1.9" fill="var(--accent-brass)" />
    </svg>
  );

  if (variant === 'monogram') {
    return (
      <span
        className={className}
        style={{ display: 'inline-flex', alignItems: 'center', ...style }}
        aria-label="KILN & CLANE Monogram"
      >
        {monogramSvg(size, size)}
      </span>
    );
  }

  if (variant === 'wordmark') {
    return (
      <svg
        viewBox="0 0 1200 156"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        style={{ width: '100%', height: 'auto', display: 'block', ...style }}
        role="img"
        aria-label="KILN & CLANE Architectural Timber & Woven"
      >
        <text
          x="600"
          y="112"
          textAnchor="middle"
          fill="currentColor"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '118px',
            fontWeight: 400,
            letterSpacing: '0.16em',
          }}
        >
          KILN &amp; CLANE
        </text>
        <line
          x1="40"
          y1="140"
          x2="1160"
          y2="140"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
      </svg>
    );
  }

  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '14px',
        ...style,
      }}
    >
      {monogramSvg(size, size)}
      <span
        aria-hidden="true"
        style={{
          width: '1px',
          height: `${Math.round(size * 0.78)}px`,
          backgroundColor: 'var(--hairline-strong)',
          display: 'block',
        }}
      />
      <span
        style={{
          display: 'flex',
          flexDirection: 'column',
          lineHeight: 1.05,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.22rem',
            fontWeight: 500,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--ink-primary)',
          }}
        >
          KILN &amp; CLANE
        </span>
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.58rem',
            fontWeight: 500,
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
            color: 'var(--ink-muted)',
            marginTop: '3px',
          }}
        >
          ARCHITECTURAL TIMBER &amp; WOVEN
        </span>
      </span>
    </span>
  );
}
