interface SocialLinksProps {
  variant?: 'default' | 'footer';
}

const SOCIAL_ACCOUNTS = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/kilnandclane',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
        <circle cx="12" cy="12" r="4.25" />
        <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Pinterest',
    href: 'https://pinterest.com/kilnandclane',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9.5" />
        <path d="M9.6 19.8 11.4 12.6" />
        <path d="M10.4 13.8c-.4-.7-.5-1.7-.1-2.7.5-1.2 1.7-2.1 3-2.1 1.6 0 2.7 1.1 2.7 2.8 0 2.1-1.2 3.9-2.8 3.9-.9 0-1.5-.6-1.3-1.5" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/company/kilnandclane',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="2.5" />
        <line x1="7.5" y1="10.5" x2="7.5" y2="17" />
        <circle cx="7.5" cy="7.25" r="0.9" fill="currentColor" stroke="none" />
        <path d="M11.5 17v-6.5" />
        <path d="M11.5 13c0-1.5 1.1-2.5 2.5-2.5s2.5 1 2.5 2.5V17" />
      </svg>
    ),
  },
] as const;

export function SocialLinks({ variant = 'default' }: SocialLinksProps) {
  const isFooter = variant === 'footer';

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.65rem',
        marginTop: '0.35rem',
      }}
    >
      {SOCIAL_ACCOUNTS.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.name}
          title={item.name}
          className={`atelier-social-icon ${isFooter ? 'is-footer' : ''}`}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '999px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: isFooter
              ? '1px solid rgba(251, 234, 219, 0.22)'
              : '1px solid var(--hairline)',
            color: isFooter
              ? 'rgba(251, 234, 219, 0.78)'
              : 'var(--ink-muted)',
            textDecoration: 'none',
            transition:
              'color 220ms ease, border-color 220ms ease, background-color 220ms ease, transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {item.icon}
        </a>
      ))}

      <style>{`
        .atelier-social-icon:hover,
        .atelier-social-icon:focus-visible {
          color: var(--accent-brass) !important;
          border-color: var(--accent-brass) !important;
          transform: translateY(-1px);
        }
        .atelier-social-icon.is-footer:hover,
        .atelier-social-icon.is-footer:focus-visible {
          color: #E69B5F !important;
          border-color: #E69B5F !important;
        }
      `}</style>
    </div>
  );
}
