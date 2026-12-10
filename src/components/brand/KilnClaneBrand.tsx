import React from 'react';
import { BRAND_IDENTITY } from '../../brand/brandIdentity';

export type BrandVariant =
  | 'lockup'
  | 'drafting-lockup'
  | 'monogram'
  | 'seal'
  | 'plaque'
  | 'wordmark';

export interface KilnClaneBrandProps {
  variant?: BrandVariant;
  className?: string;
  height?: number;
  showDraftingTicks?: boolean;
}

export const KilnClaneBrand: React.FC<KilnClaneBrandProps> = ({
  variant = 'lockup',
  className = '',
  height = 42,
  showDraftingTicks = false,
}) => {
  if (variant === 'monogram') {
    return (
      <img
        src={BRAND_IDENTITY.assets.monogramTransparentPng}
        alt="Kiln & Clane Architectural Monogram"
        className={className}
        style={{
          display: 'inline-block',
          height,
          width: 'auto',
          objectFit: 'contain',
          userSelect: 'none',
        }}
        draggable={false}
      />
    );
  }

  if (variant === 'seal') {
    return (
      <img
        src={BRAND_IDENTITY.assets.sealBadgeTransparentPng}
        alt="Kiln & Clane Atelier Seal"
        className={className}
        style={{
          display: 'inline-block',
          height,
          width: 'auto',
          objectFit: 'contain',
          userSelect: 'none',
        }}
        draggable={false}
      />
    );
  }

  if (variant === 'plaque') {
    return (
      <img
        src={BRAND_IDENTITY.assets.plaqueWordmarkTransparentPng}
        alt="Kiln & Clane Architectural Timber & Woven"
        className={className}
        style={{
          display: 'inline-block',
          height,
          width: 'auto',
          objectFit: 'contain',
          userSelect: 'none',
        }}
        draggable={false}
      />
    );
  }

  if (variant === 'drafting-lockup') {
    return (
      <img
        src={BRAND_IDENTITY.assets.lockupTransparentPng}
        alt="Kiln & Clane — 46mm / 90° Joinery Drafting Lockup"
        className={className}
        style={{
          display: 'inline-block',
          height,
          width: 'auto',
          objectFit: 'contain',
          userSelect: 'none',
        }}
        draggable={false}
      />
    );
  }

  if (variant === 'wordmark') {
    return (
      <svg
        viewBox="0 0 1200 175"
        fill="none"
        role="img"
        aria-label={BRAND_IDENTITY.name}
        className={className}
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          userSelect: 'none',
        }}
      >
        <text
          x="600"
          y="134"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="var(--font-display, var(--font-serif))"
          fontSize="136"
          fontWeight="400"
          letterSpacing="18"
        >
          {BRAND_IDENTITY.name}
        </text>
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
        userSelect: 'none',
      }}
    >
      <img
        src={BRAND_IDENTITY.assets.monogramTransparentPng}
        alt="KC Monogram"
        style={{
          height,
          width: 'auto',
          objectFit: 'contain',
          flexShrink: 0,
          display: 'block',
        }}
        draggable={false}
      />
      <span
        aria-hidden="true"
        style={{
          height: `${Math.round(height * 0.78)}px`,
          width: '1px',
          flexShrink: 0,
          backgroundColor: 'var(--hairline)',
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
            fontFamily: 'var(--font-display, var(--font-serif))',
            fontSize: 'clamp(1.05rem, 1.4vw, 1.32rem)',
            fontWeight: 500,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--ink-primary)',
            whiteSpace: 'nowrap',
          }}
        >
          {BRAND_IDENTITY.name}
        </span>
        <span
          style={{
            marginTop: '4px',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.58rem',
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: 'var(--ink-muted)',
            whiteSpace: 'nowrap',
          }}
        >
          {BRAND_IDENTITY.subtitle}
        </span>
      </span>
      {showDraftingTicks && (
        <span
          className="kc-brand-drafting-tick"
          style={{
            marginLeft: '6px',
            padding: '2px 8px',
            fontSize: '10px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            border: '1px solid var(--hairline)',
            fontFamily: 'var(--font-mono)',
            color: 'var(--accent-brass)',
            whiteSpace: 'nowrap',
          }}
        >
          {BRAND_IDENTITY.draftingCallouts.joineryAngle}
        </span>
      )}
      <style>{`
        @media (max-width: 1180px) {
          .kc-brand-drafting-tick {
            display: none !important;
          }
        }
      `}</style>
    </span>
  );
};

export { BRAND_IDENTITY };
export default KilnClaneBrand;
