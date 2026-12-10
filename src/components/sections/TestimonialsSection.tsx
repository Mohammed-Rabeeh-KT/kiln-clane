import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';

interface TestimonialsSectionProps {
  onSelectPiece: (code: string) => void;
}

interface CommissionNote {
  readonly id: string;
  readonly client: string;
  readonly pieceLabel: string;
  readonly pieceCode: string;
  readonly quote: string;
}

const COMMISSION_NOTES: readonly CommissionNote[] = [
  {
    id: 'siddharth',
    client: 'Ar. Siddharth K. — Principal Architect, Kochi & Bengaluru',
    pieceLabel: 'KC-03 • Monolith Kiln Dining Table',
    pieceCode: 'KC-03',
    quote:
      'We commissioned the KC-03 for a coastal residence. The 46mm book-matched teak slabs and flush brass butterfly bowties read like structural engineering. Zero movement through two monsoons.',
  },
  {
    id: 'elena',
    client: 'Elena M. — Interior Architecture Studio, Mumbai',
    pieceLabel: 'KC-01 & KC-02 • Cantilever Lounge & Solis Daybed',
    pieceCode: 'KC-01',
    quote:
      "Hand-tensioned octagonal cane carries a quiet spring and breathability that machine-pressed webbing never achieves. The studio's 1:1 timber sample review made specifying effortless.",
  },
  {
    id: 'tarun-meera',
    client: 'Tarun & Meera S. — Private Residence, New Delhi',
    pieceLabel: 'KC-04 • Atelier Cane & Brass Credenza',
    pieceCode: 'KC-04',
    quote:
      'You recognize the craft the moment you slide the doors—the weight of Malabar rosewood, the muted acoustic cane shutters, and brass pulls already warming into patina.',
  },
] as const;

const CREDIBILITY_ITEMS = [
  'MADE TO ORDER • 6–8 WEEK STUDIO LEAD TIME',
  'NUMBERED ARCHIVE STAMP • SOLID HARDWOOD TRACEABILITY',
  'PRIVATE VIEWINGS • MONDAY–SATURDAY, 10:00–18:30 IST',
] as const;

export function TestimonialsSection({
  onSelectPiece,
}: TestimonialsSectionProps) {
  const [activeId, setActiveId] = useState<string>(COMMISSION_NOTES[0].id);
  const quoteRef = useRef<HTMLDivElement>(null);

  const activeNote =
    COMMISSION_NOTES.find((n) => n.id === activeId) ?? COMMISSION_NOTES[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !quoteRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        quoteRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }
      );
    }, quoteRef);

    return () => ctx.revert();
  }, [activeId]);

  return (
    <section
      id="testimonials"
      className="atelier-container"
      style={{
        paddingTop: 'clamp(4.5rem, 8vw, 7rem)',
        paddingBottom: 'clamp(4.5rem, 8vw, 7rem)',
        borderBottom: '1px solid var(--hairline)',
      }}
    >
      {/* Section Header */}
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
            textTransform: 'uppercase',
            color: 'var(--accent-brass)',
            marginBottom: '0.65rem',
          }}
        >
          INSTALLED WORKS &amp; ARCHITECTURAL NOTES
        </div>
        <h2
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'var(--text-h2)',
            fontWeight: 300,
            lineHeight: 1.04,
            margin: 0,
            color: 'var(--ink-primary)',
          }}
        >
          In Homes &amp; Studios.
        </h2>
      </div>

      {/* 7fr / 5fr Interactive Editorial Quote Showcase + Project Ledger */}
      <div className="testimonials-split-grid">
        {/* Left 7fr: Unhurried Editorial Pull-Quote */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            paddingRight: 'clamp(0rem, 2vw, 2rem)',
          }}
        >
          <div
            ref={quoteRef}
            style={{
              borderLeft: '2px solid var(--accent-brass)',
              paddingLeft: 'clamp(1.25rem, 2.5vw, 2.25rem)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
            }}
          >
            <blockquote
              style={{
                margin: 0,
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.65rem, 2.7vw, 2.55rem)',
                fontWeight: 300,
                lineHeight: 1.24,
                color: 'var(--ink-primary)',
              }}
            >
              &ldquo;{activeNote.quote}&rdquo;
            </blockquote>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.35rem',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.92rem',
                  fontWeight: 500,
                  color: 'var(--ink-primary)',
                }}
              >
                {activeNote.client}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.14em',
                  color: 'var(--accent-brass)',
                }}
              >
                {activeNote.pieceLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Right 5fr: Vertical Ledger of 3 Commissions */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            borderTop: '1px solid var(--hairline)',
          }}
        >
          {COMMISSION_NOTES.map((note) => {
            const isActive = note.id === activeNote.id;
            return (
              <div
                key={note.id}
                onClick={() => setActiveId(note.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(note.id);
                  }
                }}
                aria-pressed={isActive}
                style={{
                  padding: '1.35rem 1rem',
                  borderBottom: '1px solid var(--hairline)',
                  borderLeft: isActive
                    ? '2px solid var(--accent-brass)'
                    : '2px solid transparent',
                  backgroundColor: isActive
                    ? 'var(--bg-surface)'
                    : 'transparent',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.55rem',
                  transition: 'background-color 220ms ease, border-color 220ms ease',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.92rem',
                    fontWeight: 500,
                    color: 'var(--ink-primary)',
                  }}
                >
                  {note.client}
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      letterSpacing: '0.1em',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {note.pieceLabel}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectPiece(note.pieceCode);
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-brass)',
                    }}
                  >
                    <span>View Piece</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quiet Studio Credibility Strip */}
      <div className="credibility-strip">
        {CREDIBILITY_ITEMS.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>

      <style>{`
        .testimonials-split-grid {
          display: grid;
          grid-template-columns: 7fr 5fr;
          gap: clamp(2rem, 4.5vw, 4.5rem);
          padding: clamp(2.5rem, 4.5vw, 3.75rem) 0;
          align-items: center;
        }
        .credibility-strip {
          border-top: 1px solid var(--hairline);
          padding-top: 1.25rem;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 0.75rem 1.5rem;
          font-family: var(--font-mono);
          font-size: 0.68rem;
          letter-spacing: 0.16em;
          color: var(--ink-muted);
          text-transform: uppercase;
        }
        @media (max-width: 960px) {
          .testimonials-split-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
