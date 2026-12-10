import { KilnClaneBrand } from '../brand/KilnClaneBrand.tsx';
import { MagneticWrapper } from '../ui/MagneticWrapper.tsx';
import { useTheme } from '../../context/ThemeContext.tsx';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider.tsx';

interface NavbarProps {
  onOpenCommission: () => void;
  onOpenProvenance: () => void;
}

const NAV_LINKS = [
  { label: 'Archive', target: '#collection-explorer' },
  { label: 'Atelier 3D', target: '#atelier-stage' },
  { label: 'Joinery & Cane', target: '#craft-manifesto' },
] as const;

export function Navbar({ onOpenCommission, onOpenProvenance }: NavbarProps) {
  const { theme, setTheme } = useTheme();
  const { scrollTo } = useSmoothScroll();

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        height: 'var(--nav-height)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        backgroundColor: 'var(--nav-glass)',
        borderBottom: '1px solid var(--hairline)',
        transition:
          'background-color 320ms var(--ease-atelier), border-color 320ms var(--ease-atelier)',
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          height: '100%',
          padding: '0 clamp(1.25rem, 3.5vw, 3rem)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
        }}
      >
        {/* Left: Brand Lockup */}
        <a
          href="#hero-stage"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#hero-stage', 0);
          }}
          style={{
            textDecoration: 'none',
            color: 'var(--ink-primary)',
            display: 'inline-flex',
            alignItems: 'center',
          }}
        >
          <KilnClaneBrand variant="lockup" height={40} showDraftingTicks />
        </a>

        {/* Center: Minimal Uppercase Micro-Tracked Links */}
        <nav
          aria-label="Primary Navigation"
          className="atelier-nav-links"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2rem',
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.target}
              href={link.target}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.target);
              }}
              className="nav-hairline-link"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenProvenance}
            className="nav-hairline-link"
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
            }}
          >
            Provenance
          </button>
        </nav>

        {/* Right: Dual-Theme Toggle + Magnetic Commission Inquiry CTA */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.85rem',
          }}
        >
          {/* Tactile Dual-Theme Pill */}
          <div
            role="group"
            aria-label="Color theme switcher"
            className="atelier-theme-pill"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '3px',
              borderRadius: '999px',
              border: '1px solid var(--hairline)',
              backgroundColor: 'var(--bg-surface)',
              position: 'relative',
            }}
          >
            {(['obsidian', 'alabaster'] as const).map((mode) => {
              const active = theme === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setTheme(mode)}
                  aria-pressed={active}
                  className="atelier-theme-btn"
                  style={{
                    padding: '5px 11px',
                    borderRadius: '999px',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.66rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    backgroundColor: active
                      ? 'var(--accent-brass)'
                      : 'transparent',
                    color: active ? 'var(--cta-ink)' : 'var(--ink-muted)',
                    transition:
                      'background-color 250ms cubic-bezier(0.22, 1, 0.36, 1), color 250ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  {mode === 'obsidian' ? 'Obsidian' : 'Alabaster'}
                </button>
              );
            })}
          </div>

          {/* Primary Magnetic CTA */}
          <MagneticWrapper>
            <button
              type="button"
              onClick={onOpenCommission}
              className="atelier-nav-cta"
              style={{
                padding: '10px 18px',
                borderRadius: '999px',
                border: '1px solid var(--accent-brass)',
                backgroundColor: 'var(--accent-terracotta)',
                color: '#FBEADB',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition:
                  'background-color 220ms ease, transform 220ms ease',
              }}
            >
              Commission Inquiry
            </button>
          </MagneticWrapper>
        </div>
      </div>

      <style>{`
        .nav-hairline-link {
          position: relative;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--ink-muted);
          text-decoration: none;
          transition: color 220ms ease;
        }
        .nav-hairline-link::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -4px;
          width: 100%;
          height: 1px;
          background-color: var(--accent-brass);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .nav-hairline-link:hover,
        .nav-hairline-link:focus-visible {
          color: var(--ink-primary);
        }
        .nav-hairline-link:hover::after,
        .nav-hairline-link:focus-visible::after {
          transform: scaleX(1);
        }
        @media (max-width: 960px) {
          .atelier-nav-links {
            display: none !important;
          }
        }
        @media (max-width: 640px) {
          .atelier-theme-btn {
            padding: 4px 8px !important;
            font-size: 0.6rem !important;
            letter-spacing: 0.08em !important;
          }
          .atelier-nav-cta {
            padding: 8px 12px !important;
            font-size: 0.62rem !important;
            letter-spacing: 0.1em !important;
          }
        }
      `}</style>
    </header>
  );
}
