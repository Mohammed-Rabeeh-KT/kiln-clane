interface ArchitecturalElevationSvgProps {
  code: string;
  className?: string;
}

/**
 * Crisp architectural line-art elevation schematics for all 6 archive pieces.
 */
export function ArchitecturalElevationSvg({
  code,
  className = '',
}: ArchitecturalElevationSvgProps) {
  if (code === 'KC-01') {
    return (
      <svg
        viewBox="0 0 260 150"
        fill="none"
        className={className}
        style={{ width: '100%', height: '100%', maxHeight: '148px' }}
        aria-hidden="true"
      >
        <line x1="20" y1="126" x2="240" y2="126" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
        {/* Cantilever sled runner & angled stiles */}
        <path
          d="M66 126L84 82H164L194 30"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="square"
        />
        <path
          d="M84 82L72 126M164 82L176 126M70 126H178"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        {/* 108 deg cane backrest */}
        <path d="M170 68L202 22" stroke="var(--accent-terracotta)" strokeWidth="2.4" />
        {/* Brass mortise pin */}
        <circle cx="164" cy="82" r="3.5" fill="var(--accent-brass)" />
        <circle cx="84" cy="82" r="3.5" fill="var(--accent-brass)" />
        {/* Dimension callout ticks */}
        <line x1="66" y1="138" x2="194" y2="138" stroke="var(--accent-brass)" strokeOpacity="0.5" strokeWidth="1" />
      </svg>
    );
  }

  if (code === 'KC-02') {
    return (
      <svg
        viewBox="0 0 260 150"
        fill="none"
        className={className}
        style={{ width: '100%', height: '100%', maxHeight: '148px' }}
        aria-hidden="true"
      >
        <line x1="20" y1="126" x2="240" y2="126" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
        <rect x="34" y="82" width="192" height="14" rx="2" stroke="currentColor" strokeWidth="2.2" />
        <path d="M192 82L218 46" stroke="var(--accent-terracotta)" strokeWidth="2.4" />
        <path d="M48 96V124M212 96V124" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="48" cy="122" r="3" fill="var(--accent-brass)" />
        <circle cx="212" cy="122" r="3" fill="var(--accent-brass)" />
        <line
          x1="40"
          y1="74"
          x2="186"
          y2="74"
          stroke="var(--accent-brass)"
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />
      </svg>
    );
  }

  if (code === 'KC-03') {
    return (
      <svg
        viewBox="0 0 260 150"
        fill="none"
        className={className}
        style={{ width: '100%', height: '100%', maxHeight: '148px' }}
        aria-hidden="true"
      >
        <line x1="20" y1="126" x2="240" y2="126" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
        {/* 46mm twin slab */}
        <rect x="26" y="48" width="208" height="12" rx="1.5" stroke="currentColor" strokeWidth="2.2" />
        <path d="M64 60L54 126M196 60L206 126M58 98H202" stroke="currentColor" strokeWidth="2" />
        {/* Brass butterfly bowtie */}
        <polygon points="122,54 130,50 130,58" fill="var(--accent-brass)" />
        <polygon points="138,54 130,50 130,58" fill="var(--accent-brass)" />
      </svg>
    );
  }

  if (code === 'KC-04') {
    return (
      <svg
        viewBox="0 0 260 150"
        fill="none"
        className={className}
        style={{ width: '100%', height: '100%', maxHeight: '148px' }}
        aria-hidden="true"
      >
        <line x1="20" y1="126" x2="240" y2="126" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
        <rect x="34" y="40" width="192" height="58" rx="2" stroke="currentColor" strokeWidth="2.2" />
        <line x1="98" y1="40" x2="98" y2="98" stroke="currentColor" strokeWidth="1.4" />
        <line x1="162" y1="40" x2="162" y2="98" stroke="currentColor" strokeWidth="1.4" />
        <line x1="40" y1="50" x2="220" y2="50" stroke="var(--accent-brass)" strokeWidth="1.5" />
        <path d="M52 98L46 126M208 98L214 126" stroke="currentColor" strokeWidth="2" />
        <circle cx="92" cy="68" r="2.2" fill="var(--accent-brass)" />
        <circle cx="168" cy="68" r="2.2" fill="var(--accent-brass)" />
      </svg>
    );
  }

  if (code === 'KC-05') {
    return (
      <svg
        viewBox="0 0 260 150"
        fill="none"
        className={className}
        style={{ width: '100%', height: '100%', maxHeight: '148px' }}
        aria-hidden="true"
      >
        <line x1="20" y1="126" x2="240" y2="126" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
        {/* Veranda Planter Chair */}
        <path d="M76 126L84 74H168L188 30" stroke="currentColor" strokeWidth="2.2" />
        <path d="M168 74L178 126M78 102H172" stroke="currentColor" strokeWidth="1.8" />
        {/* Sweeping 165mm plank armrest */}
        <rect x="64" y="64" width="106" height="8" rx="2" stroke="var(--accent-terracotta)" strokeWidth="1.8" />
        <circle cx="84" cy="74" r="3" fill="var(--accent-brass)" />
        <circle cx="168" cy="74" r="3" fill="var(--accent-brass)" />
      </svg>
    );
  }

  // KC-06 Plinth Low Courtyard Table
  return (
    <svg
      viewBox="0 0 260 150"
      fill="none"
      className={className}
      style={{ width: '100%', height: '100%', maxHeight: '148px' }}
      aria-hidden="true"
    >
      <line x1="20" y1="126" x2="240" y2="126" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
      <rect x="38" y="68" width="184" height="12" rx="1.5" stroke="currentColor" strokeWidth="2.2" />
      {/* Suspended cane shelf */}
      <line
        x1="60"
        y1="96"
        x2="200"
        y2="96"
        stroke="var(--accent-brass)"
        strokeWidth="1.8"
        strokeDasharray="5 4"
      />
      {/* Shadow-gap plinth base */}
      <rect x="54" y="108" width="152" height="18" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
