import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { KilnClaneBrand } from '../brand/KilnClaneBrand.tsx';
import { SocialLinks } from '../ui/SocialLinks.tsx';
import { useTheme } from '../../context/ThemeContext.tsx';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider.tsx';
import { STUDIO_WHATSAPP_NUMBER } from '../../data/catalogAdapter.ts';

const SECTION_LINKS = [
  { label: 'Collection', target: '#archive', id: 'archive' },
  { label: '3D Atelier', target: '#atelier', id: 'atelier' },
  { label: 'Our Story', target: '#story', id: 'story' },
  { label: 'Clients', target: '#testimonials', id: 'testimonials' },
  { label: 'Contact', target: '#contact', id: 'contact' },
] as const;

export function Navbar() {
  const { theme, setTheme, toggleTheme } = useTheme();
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
            padding: '0 clamp(1rem, 3.5vw, 3rem)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
          }}
        >
          {/* Left: Brand Lockup */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleJump('#hero', 0);
            }}
            className="navbar-brand-link"
            style={{
              textDecoration: 'none',
              color: 'var(--ink-primary)',
              display: 'inline-flex',
              alignItems: 'center',
              minWidth: 0,
            }}
          >
            <KilnClaneBrand variant="lockup" height={36} />
          </a>

          {/* Center: Five Clean Single-Page Links (Desktop) */}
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

          {/* Right: Desktop Theme Switcher + Mobile Compact Controls */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              flexShrink: 0,
            }}
          >
            {/* Full Desktop Theme Switcher with Sliding Pill */}
            <div
              role="group"
              aria-label="Color theme switcher"
              className="atelier-theme-switch"
            >
              <span
                aria-hidden="true"
                className="atelier-theme-thumb"
                style={{
                  transform:
                    theme === 'obsidian' ? 'translateX(0%)' : 'translateX(100%)',
                }}
              />
              {(['obsidian', 'alabaster'] as const).map((mode) => {
                const active = theme === mode;
                const Icon = mode === 'obsidian' ? Moon : Sun;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={(e) =>
                      setTheme(mode, { x: e.clientX, y: e.clientY })
                    }
                    aria-pressed={active}
                    className={`atelier-theme-btn ${active ? 'is-active' : ''}`}
                  >
                    <Icon size={11} strokeWidth={1.75} aria-hidden="true" />
                    <span>{mode === 'obsidian' ? 'Obsidian' : 'Alabaster'}</span>
                  </button>
                );
              })}
            </div>

            {/* Animated Icon Theme Toggle for Mobile & Tablet */}
            <button
              type="button"
              onClick={(e) => toggleTheme({ x: e.clientX, y: e.clientY })}
              aria-label={`Switch to ${
                theme === 'obsidian' ? 'Alabaster light' : 'Obsidian dark'
              } theme`}
              className="atelier-mobile-theme-btn"
            >
              <span className="atelier-mobile-theme-icon-wrap" aria-hidden="true">
                <Sun
                  size={16}
                  strokeWidth={1.6}
                  className={`atelier-theme-glyph ${
                    theme === 'obsidian' ? 'is-visible' : 'is-hidden-sun'
                  }`}
                />
                <Moon
                  size={16}
                  strokeWidth={1.6}
                  className={`atelier-theme-glyph ${
                    theme === 'alabaster' ? 'is-visible' : 'is-hidden-moon'
                  }`}
                />
              </span>
            </button>

            {/* Right-Side Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="atelier-mobile-menu-btn"
            >
              {mobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </header>

      {/* Right-Side Slide-Over Mobile Drawer */}
      <div
        aria-hidden={!mobileMenuOpen}
        {...(!mobileMenuOpen ? ({ inert: '' } as Record<string, string>) : {})}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 60,
          pointerEvents: mobileMenuOpen ? 'auto' : 'none',
          visibility: mobileMenuOpen ? 'visible' : 'hidden',
          transition: mobileMenuOpen
            ? 'visibility 0s linear 0s'
            : 'visibility 0s linear 360ms',
        }}
      >
        {/* Dimmed Backdrop */}
        <div
          onClick={() => setMobileMenuOpen(false)}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'var(--backdrop-tint)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            opacity: mobileMenuOpen ? 1 : 0,
            transition: 'opacity 300ms ease',
          }}
        />

        {/* Right Side Panel */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            bottom: 0,
            width: 'min(360px, 86vw)',
            backgroundColor: 'var(--bg-canvas)',
            borderLeft: '1px solid var(--hairline-strong)',
            padding: '1.25rem 1.5rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflowY: 'auto',
            transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(100%)',
            transition: 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div>
            {/* Drawer Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '1.15rem',
                borderBottom: '1px solid var(--hairline)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.66rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-brass)',
                }}
              >
                ATELIER MENU
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="atelier-icon-btn"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '999px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: 'var(--ink-primary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            {/* Navigation Links */}
            <nav
              aria-label="Mobile Section Links"
              style={{
                display: 'flex',
                flexDirection: 'column',
                marginTop: '0.5rem',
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
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '1.05rem 0',
                      borderBottom: '1px solid var(--hairline)',
                      textDecoration: 'none',
                      color: isActive
                        ? 'var(--accent-brass)'
                        : 'var(--ink-primary)',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.75rem',
                        fontWeight: 400,
                      }}
                    >
                      {link.label}
                    </span>
                    <span
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: isActive
                          ? 'var(--accent-brass)'
                          : 'transparent',
                        border: '1px solid var(--hairline-strong)',
                      }}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Theme Switcher Inside Mobile Drawer */}
            <div style={{ marginTop: '1.75rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.62rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-muted)',
                  marginBottom: '0.6rem',
                }}
              >
                Surface Finish
              </div>
              <div
                style={{
                  position: 'relative',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  borderRadius: '999px',
                  border: '1px solid var(--hairline)',
                  padding: '3px',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '3px',
                    bottom: '3px',
                    left: '3px',
                    width: 'calc(50% - 3px)',
                    borderRadius: '999px',
                    backgroundColor: 'var(--accent-brass)',
                    transform:
                      theme === 'obsidian'
                        ? 'translateX(0%)'
                        : 'translateX(100%)',
                    transition:
                      'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
                    pointerEvents: 'none',
                  }}
                />
                {(['obsidian', 'alabaster'] as const).map((mode) => {
                  const active = theme === mode;
                  const Icon = mode === 'obsidian' ? Moon : Sun;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={(e) =>
                        setTheme(mode, { x: e.clientX, y: e.clientY })
                      }
                      aria-pressed={active}
                      style={{
                        position: 'relative',
                        zIndex: 1,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        padding: '9px 10px',
                        borderRadius: '999px',
                        border: 'none',
                        backgroundColor: 'transparent',
                        color: active ? 'var(--cta-ink)' : 'var(--ink-muted)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.66rem',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                        transition: 'color 240ms ease',
                      }}
                    >
                      <Icon size={12} />
                      <span>{mode === 'obsidian' ? 'Obsidian' : 'Alabaster'}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Drawer Footer */}
          <div
            style={{
              paddingTop: '1.5rem',
              borderTop: '1px solid var(--hairline)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            <a
              href={`https://wa.me/${STUDIO_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.12em',
                color: 'var(--accent-brass)',
                textDecoration: 'none',
              }}
            >
              WhatsApp +{STUDIO_WHATSAPP_NUMBER} ↗
            </a>
            <SocialLinks />
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.62rem',
                letterSpacing: '0.14em',
                color: 'var(--ink-muted)',
                textTransform: 'uppercase',
              }}
            >
              FORT KOCHI &amp; CALICUT ATELIER
            </div>
          </div>
        </aside>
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
          position: relative;
          display: inline-grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          align-items: center;
          padding: 3px;
          border-radius: 999px;
          border: 1px solid var(--hairline);
          background-color: var(--bg-surface);
        }
        .atelier-theme-thumb {
          position: absolute;
          top: 3px;
          bottom: 3px;
          left: 3px;
          width: calc(50% - 3px);
          border-radius: 999px;
          background-color: var(--accent-brass);
          transition: transform 360ms cubic-bezier(0.22, 1, 0.36, 1);
          pointer-events: none;
        }
        .atelier-theme-btn {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          padding: 5px 12px;
          border-radius: 999px;
          border: none;
          background-color: transparent;
          color: var(--ink-muted);
          font-family: var(--font-mono);
          font-size: 0.62rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          cursor: pointer;
          transition: color 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .atelier-theme-btn.is-active {
          color: var(--cta-ink);
        }
        .atelier-mobile-theme-icon-wrap {
          position: relative;
          width: 18px;
          height: 18px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .atelier-theme-glyph {
          position: absolute;
          transition:
            transform 360ms cubic-bezier(0.22, 1, 0.36, 1),
            opacity 260ms ease;
        }
        .atelier-theme-glyph.is-visible {
          opacity: 1;
          transform: rotate(0deg) scale(1);
        }
        .atelier-theme-glyph.is-hidden-sun {
          opacity: 0;
          transform: rotate(90deg) scale(0.5);
        }
        .atelier-theme-glyph.is-hidden-moon {
          opacity: 0;
          transform: rotate(-90deg) scale(0.5);
        }
        .atelier-mobile-menu-btn,
        .atelier-mobile-theme-btn {
          display: none;
          width: 36px;
          height: 36px;
          border-radius: 999px;
          border: none;
          background-color: transparent;
          color: var(--ink-primary);
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 220ms ease, color 220ms ease;
        }
        .atelier-mobile-menu-btn:hover,
        .atelier-mobile-theme-btn:hover,
        .atelier-icon-btn:hover {
          background-color: rgba(230, 155, 95, 0.12) !important;
          color: var(--accent-brass) !important;
        }
        @media (max-width: 1024px) {
          .atelier-nav-links,
          .atelier-theme-switch {
            display: none !important;
          }
          .atelier-mobile-menu-btn,
          .atelier-mobile-theme-btn {
            display: inline-flex !important;
          }
        }
      `}</style>
    </>
  );
}
