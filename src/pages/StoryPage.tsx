import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { RAW_ATELIER_INFO } from '../data/catalogAdapter.ts';
import { BRAND_IDENTITY, KilnClaneBrand } from '../components/brand/KilnClaneBrand.tsx';
import { CraftManifestoSection } from '../components/sections/CraftManifestoSection.tsx';

export function StoryPage() {
  return (
    <>
      {/* Editorial Story Header */}
      <section
        className="atelier-container"
        style={{
          paddingTop: 'clamp(3.5rem, 6vw, 5.5rem)',
          paddingBottom: 'clamp(3.5rem, 6vw, 5.5rem)',
          borderBottom: '1px solid var(--hairline)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            paddingBottom: '1.25rem',
            borderBottom: '1px solid var(--hairline)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            letterSpacing: '0.18em',
            color: 'var(--ink-muted)',
            textTransform: 'uppercase',
          }}
        >
          <span style={{ color: 'var(--accent-brass)' }}>
            02 / STORY &amp; KILN WORKSHOP
          </span>
          <span>BEYPORE TIMBER WHARF • FORT KOCHI</span>
        </div>

        <div className="story-hero-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'var(--text-hero)',
                fontWeight: 300,
                lineHeight: 0.98,
                margin: 0,
                color: 'var(--ink-primary)',
              }}
            >
              Seasoned by Sun, Tensioned by Hand.
            </h1>

            <p
              className="editorial-indent"
              style={{
                margin: 0,
                fontSize: 'var(--text-lead)',
                color: 'var(--ink-muted)',
                lineHeight: 1.75,
                maxWidth: '60ch',
              }}
            >
              Founded along Kerala&apos;s historic Beypore timber wharf and Fort
              Kochi, KILN &amp; CLANE builds architectural furniture that treats
              joinery as structure rather than ornament. Every slab of Nilambur
              teak, sun-bleached jackwood, and Malabar rosewood rests for{' '}
              {RAW_ATELIER_INFO.kilnSeasoningDays} days in our solar-assisted
              kiln until reaching {RAW_ATELIER_INFO.targetMoistureContent}.
            </p>

            <p
              style={{
                margin: 0,
                fontSize: 'var(--text-body)',
                color: 'var(--ink-muted)',
                lineHeight: 1.75,
                maxWidth: '60ch',
              }}
            >
              Rather than hiding steel brackets beneath veneer, our master
              joiners expose wedged mortise-and-tenon shoulders, solid
              unlacquered brass dowels, and flush butterfly bowties—allowing
              each piece to settle gracefully across generations.
            </p>

            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              <Link to="/archive" className="arch-link" data-cursor="OPEN">
                <span>Explore Permanent Archive</span>
                <ArrowUpRight size={14} />
              </Link>
              <Link to="/contact" className="arch-link" data-cursor="OPEN">
                <span>Visit Calicut Kiln Atelier</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          <div
            className="arch-frame"
            style={{
              backgroundColor: 'var(--bg-surface)',
              padding: '1.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid var(--hairline)',
                paddingBottom: '0.85rem',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.16em',
                  color: 'var(--accent-brass)',
                }}
              >
                {BRAND_IDENTITY.atelierTagline}
              </span>
              <KilnClaneBrand variant="seal" height={54} />
            </div>

            <img
              src={BRAND_IDENTITY.assets.timberEngravedPlaquePng}
              alt="Kiln & Clane engraved brass and timber workshop plaque"
              style={{
                width: '100%',
                aspectRatio: '16 / 10',
                objectFit: 'cover',
                border: '1px solid var(--hairline)',
              }}
            />

            <dl style={{ margin: 0, borderTop: '1px solid var(--hairline)' }}>
              {[
                {
                  label: 'SOLAR KILN CYCLE',
                  value: `${RAW_ATELIER_INFO.kilnSeasoningDays} DAYS`,
                },
                {
                  label: 'TARGET MOISTURE',
                  value: RAW_ATELIER_INFO.targetMoistureContent,
                },
                {
                  label: 'COMMISSION LEAD TIME',
                  value: RAW_ATELIER_INFO.commissionLeadTime,
                },
              ].map((row) => (
                <div
                  key={row.label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '0.7rem 0',
                    borderBottom: '1px solid var(--hairline)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                  }}
                >
                  <dt style={{ color: 'var(--ink-muted)' }}>{row.label}</dt>
                  <dd style={{ margin: 0, color: 'var(--ink-primary)' }}>
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <CraftManifestoSection />

      <style>{`
        .story-hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: clamp(2rem, 4.5vw, 4.5rem);
          padding-top: clamp(2rem, 4vw, 3.5rem);
          align-items: start;
        }
        @media (max-width: 960px) {
          .story-hero-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
