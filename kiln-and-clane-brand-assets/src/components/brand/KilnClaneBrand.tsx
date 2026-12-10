import React from 'react';
import { BRAND_IDENTITY } from '../../brand/brandIdentity';

export type BrandVariant =
  | 'lockup'
  | 'drafting-lockup'
  | 'monogram'
  | 'seal'
  | 'plaque'
  | 'wordmark';

interface KilnClaneBrandProps {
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
        className={`inline-block select-none object-contain ${className}`}
        style={{ height }}
        draggable={false}
      />
    );
  }

  if (variant === 'seal') {
    return (
      <img
        src={BRAND_IDENTITY.assets.sealBadgeTransparentPng}
        alt="Kiln & Clane Atelier Seal"
        className={`inline-block select-none object-contain ${className}`}
        style={{ height }}
        draggable={false}
      />
    );
  }

  if (variant === 'plaque') {
    return (
      <img
        src={BRAND_IDENTITY.assets.plaqueWordmarkTransparentPng}
        alt="Kiln & Clane Architectural Timber & Woven"
        className={`inline-block select-none object-contain ${className}`}
        style={{ height }}
        draggable={false}
      />
    );
  }

  if (variant === 'drafting-lockup') {
    return (
      <img
        src={BRAND_IDENTITY.assets.lockupTransparentPng}
        alt="Kiln & Clane — 46mm / 90° Joinery Drafting Lockup"
        className={`inline-block select-none object-contain ${className}`}
        style={{ height }}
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
        className={`w-full h-auto select-none ${className}`}
      >
        <text
          x="600"
          y="134"
          textAnchor="middle"
          fill="currentColor"
          fontFamily="var(--font-display)"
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
    <span className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      <img
        src={BRAND_IDENTITY.assets.monogramTransparentPng}
        alt="KC Monogram"
        style={{ height }}
        className="w-auto object-contain shrink-0"
        draggable={false}
      />
      <span
        aria-hidden="true"
        className="h-8 w-px shrink-0"
        style={{ backgroundColor: 'var(--hairline)' }}
      />
      <span className="flex flex-col leading-none">
        <span
          className="tracking-[0.15em] uppercase font-medium"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.1rem, 1.4vw, 1.35rem)',
            color: 'var(--ink-primary)',
          }}
        >
          {BRAND_IDENTITY.name}
        </span>
        <span
          className="mt-1 tracking-[0.24em] uppercase"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.58rem',
            color: 'var(--ink-muted)',
          }}
        >
          {BRAND_IDENTITY.subtitle}
        </span>
      </span>
      {showDraftingTicks && (
        <span
          className="hidden xl:inline-block ml-2 px-2 py-0.5 text-[10px] tracking-[0.14em] uppercase border"
          style={{
            fontFamily: 'var(--font-mono)',
            color: 'var(--accent-brass)',
            borderColor: 'var(--hairline)',
          }}
        >
          {BRAND_IDENTITY.draftingCallouts.joineryAngle}
        </span>
      )}
    </span>
  );
};
