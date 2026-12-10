import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';
import {
  RAW_ATELIER_INFO,
  STUDIO_WHATSAPP_NUMBER,
  type NormalizedArchivePiece,
} from '../../data/catalogAdapter.ts';
import { KilnClaneBrand } from '../brand/KilnClaneBrand.tsx';
import { useTheme } from '../../context/ThemeContext.tsx';
import { useSmoothScroll } from '../../providers/SmoothScrollProvider.tsx';

gsap.registerPlugin(ScrollTrigger);

interface AtelierFooterProps {
  pieces: readonly NormalizedArchivePiece[];
  onSelectPiece: (code: string) => void;
}

export function AtelierFooter({ pieces, onSelectPiece }: AtelierFooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const { theme, toggleTheme } = useTheme();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.footer-wordmark-reveal', {
        yPercent: 45,
        opacity: 0,
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.footer-wordmark-wrap',
          start: 'top 92%',
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const whatsappDeskUrl = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello KILN & CLANE Atelier, I would like to connect with the architectural commission desk.'
  )}`;

  return (
    <footer
      ref={footerRef}
      style={{
        backgroundColor: '#100402',
        color: '#FBEADB',
        borderTop: '1px solid rgba(251, 234, 219, 0.14)',
        padding: 'clamp(3.5rem, 6vw, 5.5rem) clamp(1.25rem, 3.5vw, 3rem) 2rem',
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        {/* Top Grid */}
        <div className="footer-top-grid">
          {/* Studio Brief */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.2em',
                color: '#E69B5F',
              }}
            >
              EST. 2024 • ARCHITECTURAL ATELIER
            </div>
            <p
              style={{
                margin: 0,
                fontSize: '0.9rem',
                color: 'rgba(251, 234, 219, 0.72)',
                maxWidth: '38ch',
                lineHeight: 1.7,
              }}
            >
              Architectural furniture dedicated to 45-day solar-kiln seasoned
              tropical hardwoods, hand-loomed octagonal rattan cane, and
              unlacquered brass joinery. Commissioned to order—zero mass
              production.
            </p>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                color: 'rgba(251, 234, 219, 0.62)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.35rem',
                marginTop: '0.5rem',
              }}
            >
              {RAW_ATELIER_INFO.showrooms.map((s) => (
                <div key={s.name}>
                  <strong style={{ color: '#FBEADB', fontWeight: 500 }}>
                    {s.name}:
                  </strong>{' '}
                  {s.address}
                </div>
              ))}
            </div>
          </div>

          {/* Studio Pages & Archive Quick-Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.18em',
                  color: '#E69B5F',
                  textTransform: 'uppercase',
                }}
              >
                Studio Directory
              </div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.5rem 1.15rem',
                }}
              >
                {[
                  { label: 'Collection', target: '#archive' },
                  { label: '3D Atelier', target: '#atelier' },
                  { label: 'Our Story', target: '#story' },
                  { label: 'Clients', target: '#testimonials' },
                  { label: 'Contact', target: '#contact' },
                ].map((section) => (
                  <a
                    key={section.target}
                    href={section.target}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(section.target, -76, 1.15);
                    }}
                    style={{
                      color: 'rgba(251, 234, 219, 0.84)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      textDecoration: 'none',
                    }}
                  >
                    {section.label}
                  </a>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.18em',
                  color: '#E69B5F',
                  textTransform: 'uppercase',
                }}
              >
                Archive Quick-Links
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {pieces.map((piece) => (
                  <button
                    key={piece.code}
                    type="button"
                    onClick={() => onSelectPiece(piece.code)}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: '4px 0',
                      textAlign: 'left',
                      cursor: 'pointer',
                      color: 'rgba(251, 234, 219, 0.78)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.08em',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                    }}
                  >
                    <span style={{ color: '#E69B5F' }}>{piece.code}</span>
                    <span>{piece.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Direct Studio Desk & Theme Switcher */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.18em',
                  color: '#E69B5F',
                  textTransform: 'uppercase',
                }}
              >
                Direct Studio Desk
              </div>
              <a
                href={whatsappDeskUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: '#FBEADB',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  textDecoration: 'none',
                }}
              >
                <span>WhatsApp +{STUDIO_WHATSAPP_NUMBER}</span>
                <ExternalLink size={13} color="#E69B5F" />
              </a>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: 'rgba(251, 234, 219, 0.62)',
                }}
              >
                {RAW_ATELIER_INFO.email} • {RAW_ATELIER_INFO.hours}
              </div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1.1rem',
                  marginTop: '0.25rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                }}
              >
                {[
                  { label: 'Instagram', href: 'https://instagram.com/kilnandclane' },
                  { label: 'Pinterest', href: 'https://pinterest.com/kilnandclane' },
                  { label: 'LinkedIn', href: 'https://linkedin.com/company/kilnandclane' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: 'rgba(251, 234, 219, 0.72)',
                      textDecoration: 'none',
                    }}
                  >
                    {social.label} ↗
                  </a>
                ))}
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={toggleTheme}
                style={{
                  padding: '9px 16px',
                  borderRadius: '999px',
                  border: '1px solid rgba(251, 234, 219, 0.24)',
                  backgroundColor: 'transparent',
                  color: '#FBEADB',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.66rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                Switch Theme ({theme === 'obsidian' ? 'Alabaster' : 'Obsidian'})
              </button>
            </div>
          </div>
        </div>

        {/* Monumental Edge-to-Edge Wordmark */}
        <div
          className="footer-wordmark-wrap"
          style={{
            marginTop: '3.5rem',
            paddingTop: '2.5rem',
            borderTop: '1px solid rgba(251, 234, 219, 0.14)',
            overflow: 'hidden',
          }}
        >
          <div
            className="footer-wordmark-reveal"
            style={{ color: '#FBEADB' }}
          >
            <KilnClaneBrand variant="wordmark" />
          </div>
        </div>

        {/* Colophon */}
        <div
          style={{
            paddingTop: '1.25rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '0.75rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            letterSpacing: '0.14em',
            color: 'rgba(251, 234, 219, 0.56)',
            textTransform: 'uppercase',
          }}
        >
          <span>
            © 2024–2026 KILN &amp; CLANE — ARCHITECTURAL TIMBER &amp; WOVEN
          </span>
          <span>Kerala, India</span>
        </div>
      </div>

      <style>{`
        .footer-top-grid {
          display: grid;
          grid-template-columns: 1.3fr 1fr 0.9fr;
          gap: clamp(2rem, 4vw, 4rem);
        }
        @media (max-width: 960px) {
          .footer-top-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  );
}
