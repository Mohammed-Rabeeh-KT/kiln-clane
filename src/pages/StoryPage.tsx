import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import {
  CANE_WEAVE_REGISTRY,
  RAW_ATELIER_INFO,
  TIMBER_FINISH_REGISTRY,
} from '../data/catalogAdapter.ts';
import {
  BRAND_IDENTITY,
  KilnClaneBrand,
} from '../components/brand/KilnClaneBrand.tsx';

gsap.registerPlugin(ScrollTrigger);

const MATERIAL_DOSSIERS = [
  {
    id: 'teak',
    index: '01',
    name: 'Kiln-Smoked Teak',
    tag: BRAND_IDENTITY.signatureMaterials[0],
    swatchHex: TIMBER_FINISH_REGISTRY['Kiln-Smoked Teak'].swatchHex,
    grainHex: TIMBER_FINISH_REGISTRY['Kiln-Smoked Teak'].grainHex,
    specs: [
      { label: 'MOISTURE EQUILIBRIUM', value: '8.2% MC (45-Day Solar Kiln)' },
      { label: 'AVERAGE DENSITY', value: '660 kg/m³ Air-Dried' },
      { label: 'SURFACE FINISH', value: 'Hand-Rubbed Pure Tung Oil & Beeswax' },
      { label: 'PROVENANCE', value: 'Nilambur Quarter-Sawn Heartwood' },
    ],
    narrative:
      'Selected from mature Nilambur plantation heartwood with tight cathedral figuring. Solar-kiln smoking deepens the natural silica-rich amber tone while stabilizing the timber against monsoon humidity swings.',
  },
  {
    id: 'jackwood',
    index: '02',
    name: 'Sun-Bleached Jackwood',
    tag: 'SOLAR-CURED JACKWOOD',
    swatchHex: TIMBER_FINISH_REGISTRY['Sun-Bleached Jackwood'].swatchHex,
    grainHex: TIMBER_FINISH_REGISTRY['Sun-Bleached Jackwood'].grainHex,
    specs: [
      { label: 'MOISTURE EQUILIBRIUM', value: '8.4% MC (Solar Cured)' },
      { label: 'AVERAGE DENSITY', value: '590 kg/m³' },
      { label: 'TONAL AGING', value: 'Warm Honey → Burnished Ochre Patina' },
      { label: 'PROVENANCE', value: 'Coastal Kerala Estate Timber' },
    ],
    narrative:
      'Historically prized across Malabar architecture for temple columns and courtyard daybeds. Sun-bleaching softens its golden grain into a quiet architectural honey that deepens gracefully in filtered daylight.',
  },
  {
    id: 'rosewood',
    index: '03',
    name: 'Malabar Rosewood',
    tag: 'MALABAR ROSEWOOD',
    swatchHex: TIMBER_FINISH_REGISTRY['Malabar Rosewood'].swatchHex,
    grainHex: TIMBER_FINISH_REGISTRY['Malabar Rosewood'].grainHex,
    specs: [
      { label: 'MOISTURE EQUILIBRIUM', value: '7.9% MC (Extended Rest)' },
      { label: 'AVERAGE DENSITY', value: '830 kg/m³ Heirloom Mass' },
      { label: 'FIGURING', value: 'Deep Burgundy-Umber Interlocked Grain' },
      { label: 'PROVENANCE', value: 'Certified Salvage & Estate Lots' },
    ],
    narrative:
      'Dense, resonant, and unmistakable in section. Malabar rosewood delivers exceptional acoustic warmth and structural rigidity for credenzas, low courtyard tables, and heirloom dining slabs.',
  },
  {
    id: 'cane-brass',
    index: '04',
    name: 'Octagonal Rattan Cane & Unlacquered Brass',
    tag: `${BRAND_IDENTITY.signatureMaterials[1]} • ${BRAND_IDENTITY.signatureMaterials[3]}`,
    swatchHex: CANE_WEAVE_REGISTRY['Natural Octagonal Rattan'].swatchHex,
    grainHex: '#C5964B',
    specs: [
      { label: 'WEAVE GEOMETRY', value: '8-Way Octagonal Hand-Loomed Mesh' },
      { label: 'SPLINE ANCHORING', value: 'Routed Perimeter Channel + Wedge' },
      { label: 'METAL ALLOY', value: 'Solid C36000 Unlacquered Brass' },
      { label: 'PATINA BEHAVIOR', value: 'Living Oxidation → Antique Bronze' },
    ],
    narrative:
      'Western Ghats rattan strands are soaked, tensioned by hand across 8-way octagonal apertures, and locked into routed spline grooves. Solid unlacquered brass pins and butterfly bowties age honestly beside the timber.',
  },
] as const;

const ATELIER_STAGES = [
  {
    step: '01',
    title: 'Timber Resting & Kiln Stabilization',
    duration: '6–12 MONTHS + 45-DAY SOLAR KILN',
    detail:
      'Rough-sawn slabs air-rest under monsoon shelter before entering our Beypore solar kiln for 45 days, reaching <8.4% moisture equilibrium so joints never rack after delivery.',
  },
  {
    step: '02',
    title: 'Full-Scale 1:1 Drafting & Joinery Layout',
    duration: 'WEEK 01 • ATELIER BENCH',
    detail:
      'Every curve, 108° cantilever rake, and tenon shoulder is scribed directly onto the timber at 1:1 scale, aligning cathedral grain continuity across mating legs and rails.',
  },
  {
    step: '03',
    title: 'Hand-Cut Mortise, Tenon & Butterfly Inlay',
    duration: 'WEEKS 02–05 • MECHANICAL JOINERY',
    detail:
      'Through-tenons are chiseled to ±0.15 mm tolerances, wedged with contrasting heartwood keys, pinned with solid brass dowels, and stabilized with flush brass bowties.',
  },
  {
    step: '04',
    title: 'Cane Tensioning & Natural Oil-Wax Rub',
    duration: 'WEEKS 06–08 • FINISHING ROOM',
    detail:
      'Master weavers lock soaked octagonal rattan into perimeter spline channels while timber surfaces receive four hand-rubbed coats of pure tung oil and raw beeswax.',
  },
] as const;

const STUDIO_PRINCIPLES = [
  {
    code: 'I.',
    title: 'Single-Tree Slab Traceability',
    spec: 'NUMBERED BRASS PLAQUE',
    copy: 'Every commissioned dining table and credenza is stamped with its kiln batch, moisture reading at dispatch, and timber lot provenance.',
  },
  {
    code: 'II.',
    title: 'Zero Concealed Fasteners',
    spec: 'REPAIRABLE FOR GENERATIONS',
    copy: 'No particleboard cores, no polyurethane plastic films, and no steel cam locks. Every joint can be inspected, re-wedged, and re-oiled decades later.',
  },
  {
    code: 'III.',
    title: 'Zero-Plastic Timber Crating',
    spec: 'BREATHABLE COTTON & TIMBER',
    copy: 'Finished pieces ship wrapped in unbleached handloom cotton dust covers inside custom-built reusable timber crates—never foam or shrink wrap.',
  },
] as const;

export function StoryPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeMaterialId, setActiveMaterialId] = useState<string>(
    MATERIAL_DOSSIERS[0].id
  );
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);

  const activeMaterial =
    MATERIAL_DOSSIERS.find((m) => m.id === activeMaterialId) ??
    MATERIAL_DOSSIERS[0];
  const activeStage = ATELIER_STAGES[activeStageIdx] ?? ATELIER_STAGES[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.story-masked-line', {
        yPercent: 108,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef}>
      {/* Editorial Masthead */}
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
            letterSpacing: '0.2em',
            color: 'var(--ink-muted)',
            textTransform: 'uppercase',
          }}
        >
          <span style={{ color: 'var(--accent-brass)' }}>
            {BRAND_IDENTITY.established} • ARCHITECTURAL TIMBER &amp; WOVEN
          </span>
          <span>11.1672° N, 75.8042° E • BEYPORE &amp; FORT KOCHI</span>
        </div>

        <div style={{ paddingTop: 'clamp(2.25rem, 4.5vw, 4rem)' }}>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'var(--text-hero)',
              fontWeight: 300,
              lineHeight: 0.98,
              letterSpacing: '-0.025em',
              margin: 0,
              color: 'var(--ink-primary)',
            }}
          >
            <span className="masked-line-wrap">
              <span className="masked-line story-masked-line">
                Against Disposable
              </span>
            </span>
            <span className="masked-line-wrap">
              <span
                className="masked-line story-masked-line"
                style={{ fontStyle: 'italic', color: 'var(--accent-brass)' }}
              >
                Interiors.
              </span>
            </span>
          </h1>
        </div>
      </section>

      {/* Chapter I — Origins & Architectural Ethos */}
      <section
        className="atelier-container"
        style={{
          paddingTop: 'clamp(4rem, 7vw, 6.5rem)',
          paddingBottom: 'clamp(4rem, 7vw, 6.5rem)',
          borderBottom: '1px solid var(--hairline)',
        }}
      >
        <div className="story-chapter-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                color: 'var(--accent-brass)',
                textTransform: 'uppercase',
              }}
            >
              CHAPTER I — ORIGINS &amp; ARCHITECTURAL ETHOS
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'var(--text-h2)',
                fontWeight: 300,
                lineHeight: 1.06,
                margin: 0,
                color: 'var(--ink-primary)',
              }}
            >
              Uniting South Indian Timber Craft with Structural Minimalism.
            </h2>

            <p
              className="editorial-indent"
              style={{
                margin: 0,
                fontSize: 'var(--text-lead)',
                color: 'var(--ink-muted)',
                lineHeight: 1.78,
                maxWidth: '60ch',
              }}
            >
              KILN &amp; CLANE began at the intersection of Beypore&apos;s
              centuries-old wooden dhow shipyards and Fort Kochi&apos;s coastal
              modernism. Where industrial furniture conceals shortcuts behind
              painted veneers and steel brackets, our workshop exposes every
              structural decision.
            </p>

            <p
              style={{
                margin: 0,
                fontSize: 'var(--text-body)',
                color: 'var(--ink-muted)',
                lineHeight: 1.78,
                maxWidth: '60ch',
              }}
            >
              Each piece is dimensioned in 46mm architectural modules, seasoned
              for {RAW_ATELIER_INFO.kilnSeasoningDays} days to{' '}
              {RAW_ATELIER_INFO.targetMoistureContent}, and woven with
              hand-tensioned octagonal rattan cane so light, air, and quiet
              geometry inhabit the room together.
            </p>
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
            <img
              src={BRAND_IDENTITY.assets.timberEngravedPlaquePng}
              alt="Kiln & Clane engraved timber workshop plaque"
              style={{
                width: '100%',
                aspectRatio: '16 / 10',
                objectFit: 'cover',
                border: '1px solid var(--hairline)',
              }}
            />
            <div
              style={{
                padding: '1rem',
                border: '1px solid var(--hairline)',
                backgroundColor: 'var(--bg-canvas)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <KilnClaneBrand variant="drafting-lockup" height={54} />
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.64rem',
                  letterSpacing: '0.16em',
                  color: 'var(--ink-muted)',
                }}
              >
                STAMPED &amp; NUMBERED ATELIER EDITION
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter II — Interactive Material Library */}
      <section
        className="atelier-container"
        style={{
          paddingTop: 'clamp(4rem, 7vw, 6.5rem)',
          paddingBottom: 'clamp(4rem, 7vw, 6.5rem)',
          borderBottom: '1px solid var(--hairline)',
        }}
      >
        <div
          style={{
            paddingBottom: '2rem',
            borderBottom: '1px solid var(--hairline)',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              color: 'var(--accent-brass)',
              marginBottom: '0.65rem',
            }}
          >
            CHAPTER II — INTERACTIVE MATERIAL LIBRARY
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'var(--text-h2)',
              fontWeight: 300,
              margin: 0,
              color: 'var(--ink-primary)',
            }}
          >
            Timber, Cane, Linen &amp; Living Brass
          </h2>
        </div>

        <div className="material-library-grid">
          {/* Material Selector Tabs */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {MATERIAL_DOSSIERS.map((mat) => {
              const active = mat.id === activeMaterial.id;
              return (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => setActiveMaterialId(mat.id)}
                  data-cursor="INSPECT"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    padding: '1.25rem 1rem',
                    border: 'none',
                    borderBottom: '1px solid var(--hairline)',
                    borderLeft: active
                      ? '2px solid var(--accent-brass)'
                      : '2px solid transparent',
                    backgroundColor: active
                      ? 'var(--bg-surface)'
                      : 'transparent',
                    color: 'var(--ink-primary)',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.85rem',
                    }}
                  >
                    <span
                      style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        background: `radial-gradient(circle at 35% 35%, ${mat.swatchHex}, ${mat.grainHex})`,
                        border: '1px solid var(--hairline-strong)',
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.45rem',
                        fontWeight: 400,
                      }}
                    >
                      {mat.name}
                    </span>
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      color: active ? 'var(--accent-brass)' : 'var(--ink-muted)',
                    }}
                  >
                    {mat.index}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Material Dossier */}
          <div
            className="arch-frame"
            style={{
              backgroundColor: 'var(--bg-surface)',
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.66rem',
                  letterSpacing: '0.16em',
                  color: 'var(--accent-brass)',
                  marginBottom: '0.5rem',
                }}
              >
                {activeMaterial.index} • {activeMaterial.tag}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '2rem',
                  fontWeight: 400,
                  margin: '0 0 1rem',
                  color: 'var(--ink-primary)',
                }}
              >
                {activeMaterial.name}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.94rem',
                  color: 'var(--ink-muted)',
                  lineHeight: 1.72,
                }}
              >
                {activeMaterial.narrative}
              </p>
            </div>

            <dl style={{ margin: 0, borderTop: '1px solid var(--hairline)' }}>
              {activeMaterial.specs.map((spec) => (
                <div
                  key={spec.label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    padding: '0.75rem 0',
                    borderBottom: '1px solid var(--hairline)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                  }}
                >
                  <dt style={{ color: 'var(--ink-muted)' }}>{spec.label}</dt>
                  <dd
                    style={{
                      margin: 0,
                      color: 'var(--ink-primary)',
                      textAlign: 'right',
                    }}
                  >
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Chapter III — The Four-Stage Atelier Process (Interactive Scrubber) */}
      <section
        className="atelier-container"
        style={{
          paddingTop: 'clamp(4rem, 7vw, 6.5rem)',
          paddingBottom: 'clamp(4rem, 7vw, 6.5rem)',
          borderBottom: '1px solid var(--hairline)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1rem',
            paddingBottom: '2rem',
            borderBottom: '1px solid var(--hairline)',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                color: 'var(--accent-brass)',
                marginBottom: '0.65rem',
              }}
            >
              CHAPTER III — FOUR-STAGE ATELIER CHRONICLE
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'var(--text-h2)',
                fontWeight: 300,
                margin: 0,
                color: 'var(--ink-primary)',
              }}
            >
              From Rough Slab to Numbered Piece
            </h2>
          </div>

          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              letterSpacing: '0.16em',
              color: 'var(--ink-muted)',
            }}
          >
            STAGE {activeStage.step} OF 04
          </span>
        </div>

        {/* Interactive Scrubber Bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            borderBottom: '1px solid var(--hairline)',
          }}
          className="stage-scrubber-tabs"
        >
          {ATELIER_STAGES.map((stage, idx) => {
            const active = idx === activeStageIdx;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveStageIdx(idx)}
                style={{
                  padding: '1.25rem 1rem',
                  border: 'none',
                  borderBottom: active
                    ? '2px solid var(--accent-brass)'
                    : '2px solid transparent',
                  backgroundColor: active ? 'var(--bg-surface)' : 'transparent',
                  color: active ? 'var(--ink-primary)' : 'var(--ink-muted)',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.66rem',
                    letterSpacing: '0.16em',
                    color: active ? 'var(--accent-brass)' : 'var(--ink-muted)',
                  }}
                >
                  STAGE {stage.step}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.2rem',
                    fontWeight: 400,
                  }}
                >
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail */}
        <div
          style={{
            padding: 'clamp(1.75rem, 3.5vw, 3rem)',
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--hairline)',
            borderTop: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.9rem',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              letterSpacing: '0.18em',
              color: 'var(--accent-brass)',
            }}
          >
            {activeStage.step} • {activeStage.duration}
          </div>
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.85rem',
              fontWeight: 400,
              margin: 0,
              color: 'var(--ink-primary)',
            }}
          >
            {activeStage.title}
          </h3>
          <p
            style={{
              margin: 0,
              fontSize: '0.98rem',
              color: 'var(--ink-muted)',
              lineHeight: 1.75,
              maxWidth: '68ch',
            }}
          >
            {activeStage.detail}
          </p>
        </div>
      </section>

      {/* Chapter IV — Studio Principles Ledger */}
      <section
        className="atelier-container"
        style={{
          paddingTop: 'clamp(4rem, 7vw, 6.5rem)',
          paddingBottom: 'clamp(4rem, 7vw, 6.5rem)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1.25rem',
            paddingBottom: '2rem',
            borderBottom: '1px solid var(--hairline)',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                color: 'var(--accent-brass)',
                marginBottom: '0.65rem',
              }}
            >
              CHAPTER IV — STUDIO PRINCIPLES LEDGER
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'var(--text-h2)',
                fontWeight: 300,
                margin: 0,
                color: 'var(--ink-primary)',
              }}
            >
              Traceability &amp; Material Discipline
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <Link to="/archive" className="arch-link" data-cursor="OPEN">
              <span>Explore Permanent Archive</span>
              <ArrowUpRight size={14} />
            </Link>
            <Link to="/contact" className="arch-link" data-cursor="OPEN">
              <span>Book Studio Consultation</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {STUDIO_PRINCIPLES.map((p) => (
            <div key={p.code} className="principle-ledger-row">
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.65rem',
                  color: 'var(--accent-brass)',
                }}
              >
                {p.code}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.45rem',
                  color: 'var(--ink-primary)',
                }}
              >
                {p.title}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.14em',
                  color: 'var(--accent-brass)',
                }}
              >
                {p.spec}
              </span>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.9rem',
                  color: 'var(--ink-muted)',
                  lineHeight: 1.65,
                }}
              >
                {p.copy}
              </p>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .story-chapter-grid,
        .material-library-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: clamp(2rem, 4.5vw, 4.5rem);
          align-items: start;
          margin-top: 2rem;
        }
        .principle-ledger-row {
          display: grid;
          grid-template-columns: 56px 1.2fr 0.9fr 1.8fr;
          gap: 1.25rem;
          align-items: baseline;
          padding: 1.65rem 0;
          border-bottom: 1px solid var(--hairline);
        }
        @media (max-width: 960px) {
          .story-chapter-grid,
          .material-library-grid,
          .principle-ledger-row {
            grid-template-columns: 1fr;
          }
          .stage-scrubber-tabs {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
        @media (max-width: 560px) {
          .stage-scrubber-tabs {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
