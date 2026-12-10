import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { KilnClaneBrand } from '../brand/KilnClaneBrand.tsx';
import { useTheme } from '../../context/ThemeContext.tsx';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider.tsx';

const SECTION_LINKS = [
  { label: 'Collection', target: '#archive', id: 'archive' },
  { label: '3D Atelier', target: '#atelier', id: 'atelier' },
  { label: 'Our Story', target: '#story', id: 'story' },
  { label: 'Clients', target: '#testimonials', id: 'testimonials' },
  { label: 'Contact', target: '#contact', id: 'contact' },
] as const;

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const { scrollToSection } = useSmoothScroll();
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Automatically highlight active section on scroll
  useEffect(() => {
    const sectionIds = [
      'hero',
      'archive',
      'atelier',
      'story',
      'testimonials',
      'bespoke',
      'contact',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.05, 0.2, 0.45],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleJump = (sectionId: string, offset = -76) => {
    setMobileMenuOpen(false);
    scrollToSection(sectionId, offset, 1.15);
  };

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
          {/* Left: Brand Lockup scrolling smoothly to #hero */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleJump('#hero', 0);
            }}
            style={{
              textDecoration: 'none',
              color: 'var(--ink-primary)',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <KilnClaneBrand variant="lockup" height={38} />
          </a>

          {/* Center: Five Clean Single-Page Links */}
          <nav
            aria-label="Primary Navigation"
            className="atelier-nav-links"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(1.25rem, 2.2vw, 2rem)',
            }}
          >
            {SECTION_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.target}
                  href={link.target}
                  onClick={(e) => {
                    e.preventDefault();
                    handleJump(link.target);
                  }}
                  className={`nav-hairline-link ${isActive ? 'is-active' : ''}`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Refined Theme Switcher + Architectural Commission CTA + Mobile Menu */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
            }}
          >
            <div
              role="group"
              aria-label="Color theme switcher"
              className="atelier-theme-switch"
            >
              {(['obsidian', 'alabaster'] as const).map((mode) => {
                const active = theme === mode;
                const Icon = mode === 'obsidian' ? Moon : Sun;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setTheme(mode)}
                    aria-pressed={active}
                    className={`atelier-theme-btn ${active ? 'is-active' : ''}`}
                  >
                    <Icon size={11} strokeWidth={1.75} aria-hidden="true" />
                    <span>{mode === 'obsidian' ? 'Obsidian' : 'Alabaster'}</span>
                  </button>
                );
              })}
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleJump('#contact');
              }}
              className="atelier-nav-cta-wrap atelier-nav-cta"
            >
              <span>Commission</span>
              <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
            </a>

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

      {/* Full-Height Mobile Slide-Out Menu Drawer */}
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
          transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(100%)',
          opacity: mobileMenuOpen ? 1 : 0,
          visibility: mobileMenuOpen ? 'visible' : 'hidden',
          transition:
            'transform 360ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease, visibility 0s linear ' +
            (mobileMenuOpen ? '0s' : '360ms'),
        }}
      >
        <nav
          aria-label="Mobile Section Links"
          style={{
            display: 'flex',
            flexDirection: 'column',
            borderTop: '1px solid var(--hairline)',
          }}
        >
          {SECTION_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.target}
                href={link.target}
                onClick={(e) => {
                  e.preventDefault();
                  handleJump(link.target);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  padding: '1.15rem 0',
                  borderBottom: '1px solid var(--hairline)',
                  textDecoration: 'none',
                  color: isActive ? 'var(--accent-brass)' : 'var(--ink-primary)',
                }}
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
              </a>
            );
          })}
        </nav>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleJump('#contact');
            }}
            style={{
              width: '100%',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              padding: '15px 20px',
              border: '1px solid var(--accent-brass)',
              backgroundColor: 'var(--accent-brass)',
              color: 'var(--cta-ink)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              fontWeight: 500,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              textDecoration: 'none',
            }}
          >
            <span>Commission</span>
            <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </a>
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
        .atelier-theme-switch {
          display: inline-flex;
          align-items: center;
          gap: 2px;
          padding: 3px;
          border-radius: 999px;
          border: 1px solid var(--hairline-strong);
          background-color: var(--bg-surface);
        }
        .atelier-theme-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 5px 11px;
          border-radius: 999px;
          border: 1px solid transparent;
          background-color: transparent;
          color: var(--ink-muted);
          cursor: pointer;
          font-family: var(--font-mono);
          font-size: 0.62rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          transition:
            background-color 240ms cubic-bezier(0.22, 1, 0.36, 1),
            color 240ms cubic-bezier(0.22, 1, 0.36, 1),
            border-color 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .atelier-theme-btn:hover {
          color: var(--ink-primary);
        }
        .atelier-theme-btn.is-active {
          background-color: var(--bg-canvas);
          border-color: var(--hairline-strong);
          color: var(--ink-primary);
        }
        .atelier-theme-btn.is-active svg {
          color: var(--accent-brass);
        }
        .atelier-nav-cta {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border: 1px solid var(--accent-brass);
          background-color: transparent;
          color: var(--ink-primary);
          font-family: var(--font-mono);
          font-size: 0.66rem;
          font-weight: 500;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          text-decoration: none;
          white-space: nowrap;
          transition:
            background-color 240ms cubic-bezier(0.22, 1, 0.36, 1),
            color 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .atelier-nav-cta svg {
          color: var(--accent-brass);
          transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), color 240ms ease;
        }
        .atelier-nav-cta:hover,
        .atelier-nav-cta:focus-visible {
          background-color: var(--accent-brass);
          color: var(--cta-ink);
        }
        .atelier-nav-cta:hover svg,
        .atelier-nav-cta:focus-visible svg {
          color: var(--cta-ink);
          transform: translate(1px, -1px);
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
            padding: 4px 8px;
            font-size: 0.58rem;
            letter-spacing: 0.08em;
          }
        }
      `}</style>
    </>
  );
}
