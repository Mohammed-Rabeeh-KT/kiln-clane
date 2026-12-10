import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { KilnClaneBrand } from '../brand/KilnClaneBrand.tsx';
import { MagneticWrapper } from '../ui/MagneticWrapper.tsx';
import { useTheme } from '../../context/ThemeContext.tsx';

interface NavbarProps {
  onOpenCommission: () => void;
}

const ROUTE_LINKS = [
  { label: 'Flagship', to: '/', index: '01' },
  { label: 'Story & Kiln', to: '/story', index: '02' },
  { label: 'Archive & 3D', to: '/archive', index: '03' },
  { label: 'Bespoke', to: '/bespoke', index: '04' },
  { label: 'Contact', to: '/contact', index: '05' },
] as const;

export function Navbar({ onOpenCommission }: NavbarProps) {
  const { theme, setTheme } = useTheme();
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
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
            gap: '1.25rem',
          }}
        >
          {/* Left: Official Brand Lockup */}
          <NavLink
            to="/"
            style={{
              textDecoration: 'none',
              color: 'var(--ink-primary)',
              display: 'inline-flex',
              alignItems: 'center',
            }}
            data-cursor="OPEN"
          >
            <KilnClaneBrand variant="lockup" height={40} showDraftingTicks />
          </NavLink>

          {/* Center: 5-Page Architectural Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="atelier-nav-links"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(1.1rem, 2vw, 1.85rem)',
            }}
          >
            {ROUTE_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `nav-hairline-link ${isActive ? 'is-active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Dual-Theme Toggle + Magnetic Commission Inquiry CTA + Mobile Menu */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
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
                borderRadius: '0px',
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
                      padding: '5px 10px',
                      borderRadius: '0px',
                      border: 'none',
                      cursor: 'pointer',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.64rem',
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
            <div className="atelier-nav-cta-wrap">
              <MagneticWrapper>
                <button
                  type="button"
                  onClick={onOpenCommission}
                  className="atelier-nav-cta"
                  data-cursor="OPEN"
                  style={{
                    padding: '10px 16px',
                    borderRadius: '0px',
                    border: '1px solid var(--accent-brass)',
                    backgroundColor: 'var(--accent-terracotta)',
                    color: '#FBEADB',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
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

            {/* Mobile Architectural Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="atelier-mobile-menu-btn"
              style={{
                width: '38px',
                height: '38px',
                border: '1px solid var(--hairline)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--ink-primary)',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Architectural Mobile Menu Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        aria-hidden={!mobileMenuOpen}
        {...(!mobileMenuOpen ? ({ inert: '' } as Record<string, string>) : {})}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 48,
          backgroundColor: 'var(--bg-canvas)',
          padding: 'calc(var(--nav-height) + 2rem) 1.5rem 2.5rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transform: mobileMenuOpen ? 'translateY(0)' : 'translateY(-100%)',
          opacity: mobileMenuOpen ? 1 : 0,
          visibility: mobileMenuOpen ? 'visible' : 'hidden',
          transition:
            'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease, visibility 0s linear ' +
            (mobileMenuOpen ? '0s' : '380ms'),
        }}
      >
        <nav
          aria-label="Mobile Navigation Links"
          style={{
            display: 'flex',
            flexDirection: 'column',
            borderTop: '1px solid var(--hairline)',
          }}
        >
          {ROUTE_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMobileMenuOpen(false)}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                padding: '1.15rem 0',
                borderBottom: '1px solid var(--hairline)',
                textDecoration: 'none',
                color: isActive ? 'var(--accent-brass)' : 'var(--ink-primary)',
              })}
            >
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.85rem',
                  fontWeight: 400,
                }}
              >
                {link.label}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.16em',
                  color: 'var(--accent-brass)',
                }}
              >
                {link.index}
              </span>
            </NavLink>
          ))}
        </nav>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenCommission();
            }}
            style={{
              width: '100%',
              padding: '15px 20px',
              border: '1px solid var(--accent-brass)',
              backgroundColor: 'var(--accent-terracotta)',
              color: '#FBEADB',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Commission Inquiry
          </button>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              letterSpacing: '0.16em',
              color: 'var(--ink-muted)',
              textTransform: 'uppercase',
            }}
          >
            EST. 2024 • FORT KOCHI &amp; CALICUT ATELIER
          </div>
        </div>
      </div>

      <style>{`
        .nav-hairline-link {
          position: relative;
          font-family: var(--font-mono);
          font-size: 0.68rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--ink-muted);
          text-decoration: none;
          transition: color 220ms ease;
          white-space: nowrap;
        }
        .nav-hairline-link::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -5px;
          width: 100%;
          height: 1px;
          background-color: var(--accent-brass);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .nav-hairline-link:hover,
        .nav-hairline-link:focus-visible,
        .nav-hairline-link.is-active {
          color: var(--ink-primary);
        }
        .nav-hairline-link:hover::after,
        .nav-hairline-link:focus-visible::after,
        .nav-hairline-link.is-active::after {
          transform: scaleX(1);
        }
        .atelier-mobile-menu-btn {
          display: none;
        }
        @media (max-width: 1024px) {
          .atelier-nav-links,
          .atelier-nav-cta-wrap {
            display: none !important;
          }
          .atelier-mobile-menu-btn {
            display: inline-flex !important;
          }
        }
        @media (max-width: 640px) {
          .atelier-theme-btn {
            padding: 4px 8px !important;
            font-size: 0.6rem !important;
            letter-spacing: 0.08em !important;
          }
        }
      `}</style>
    </>
  );
}
