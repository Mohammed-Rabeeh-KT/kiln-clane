import React from 'react';
import { BRAND_IDENTITY } from '../../brand/brandIdentity';

export type BrandVariant = 'lockup' | 'monogram' | 'seal' | 'wordmark';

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
          fontSize="136"
          fontWeight="400"
          letterSpacing="18"
          style={{
            fontFamily: "'Kinetic Bravely', var(--font-brand), Georgia, serif",
          }}
        >
          {BRAND_IDENTITY.name}
        </text>
      </svg>
    );
  }

  return (
    <span
      className={`kc-brand-lockup ${className}`}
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
        className="kc-brand-monogram"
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
        className="kc-brand-divider"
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
          className="kc-brand-title"
          style={{
            fontFamily: "'Kinetic Bravely', var(--font-brand), Georgia, serif",
            fontSize: 'clamp(1.05rem, 1.4vw, 1.32rem)',
            fontWeight: 400,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--ink-primary)',
            whiteSpace: 'nowrap',
          }}
        >
          {BRAND_IDENTITY.name}
        </span>
        <span
          className="kc-brand-subtitle"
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
        @media (max-width: 520px) {
          .kc-brand-lockup {
            gap: 10px !important;
          }
          .kc-brand-monogram {
            height: 28px !important;
          }
          .kc-brand-divider {
            height: 22px !important;
          }
          .kc-brand-title {
            font-size: 0.95rem !important;
            letter-spacing: 0.12em !important;
          }
          .kc-brand-subtitle {
            font-size: 0.48rem !important;
            letter-spacing: 0.15em !important;
          }
        }
      `}</style>
    </span>
  );
};

export { BRAND_IDENTITY };
export default KilnClaneBrand;
