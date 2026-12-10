import {
  STUDIO_WHATSAPP_NUMBER,
  type NormalizedArchivePiece,
} from '../../data/catalogAdapter.ts';

interface FloatingWhatsAppProps {
  selectedPiece?: NormalizedArchivePiece;
}

export function FloatingWhatsApp({ selectedPiece }: FloatingWhatsAppProps) {
  const message = selectedPiece
    ? [
        'Hello KILN & CLANE Atelier,',
        '',
        'Interested to commission / enquire about:',
        `• Piece: ${selectedPiece.name} (${selectedPiece.code})`,
        `• Dimensions: ${selectedPiece.dimensions}`,
        `• Timber & Cane: ${selectedPiece.defaultTimber} • ${selectedPiece.defaultCane}`,
        '',
        'Could you please share availability, physical swatch options, and bespoke lead time?',
      ].join('\n')
    : [
        'Hello KILN & CLANE Atelier,',
        '',
        'Interested to enquire about commissioning architectural timber and woven cane furniture.',
        'Could you please share your studio availability and material swatch options?',
      ].join('\n');

  const href = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire through WhatsApp"
      title="Studio Concierge on WhatsApp"
      className="atelier-whatsapp-orb"
      data-cursor="OPEN"
    >
      {/* Subtle Outer Orbital Halo */}
      <span className="atelier-whatsapp-halo" aria-hidden="true" />

      {/* Precision Geometric WhatsApp Glyph */}
      <svg
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        style={{ position: 'relative', zIndex: 1 }}
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        <path d="M9.5 9.5c.4 1.6 2 3.2 3.6 3.6.5.1 1-.2 1.3-.5l.6-.6c.2-.2.6-.2.8 0l1.1.9c.3.2.3.7 0 1-.6.6-1.5.9-2.4.7-2.6-.5-5.3-3.2-5.8-5.8-.2-.9.1-1.8.7-2.4.3-.3.8-.3 1 0l.9 1.1c.2.2.2.6 0 .8l-.6.6c-.3.3-.6.8-.5 1.3z" />
      </svg>

      {/* Live Concierge Dot */}
      <span className="atelier-whatsapp-dot" aria-hidden="true" />

      <style>{`
        .atelier-whatsapp-orb {
          position: fixed;
          right: clamp(1.1rem, 2.5vw, 1.85rem);
          bottom: clamp(1.1rem, 2.5vw, 1.85rem);
          z-index: 45;
          width: 54px;
          height: 54px;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(
            circle at 30% 25%,
            rgba(230, 155, 95, 0.22),
            var(--bg-elevated) 72%
          );
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(230, 155, 95, 0.55);
          box-shadow:
            0 12px 32px rgba(0, 0, 0, 0.34),
            inset 0 1px 0 rgba(251, 234, 219, 0.22);
          color: var(--accent-brass);
          text-decoration: none;
          transition:
            transform 320ms cubic-bezier(0.22, 1, 0.36, 1),
            border-color 260ms ease,
            box-shadow 320ms ease,
            color 260ms ease;
        }
        .atelier-whatsapp-halo {
          position: absolute;
          inset: -5px;
          border-radius: 999px;
          border: 1px solid rgba(230, 155, 95, 0.22);
          pointer-events: none;
          transition:
            transform 380ms cubic-bezier(0.22, 1, 0.36, 1),
            opacity 300ms ease;
        }
        .atelier-whatsapp-dot {
          position: absolute;
          top: 9px;
          right: 10px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: var(--accent-brass);
          box-shadow: 0 0 8px rgba(230, 155, 95, 0.8);
        }
        .atelier-whatsapp-orb:hover,
        .atelier-whatsapp-orb:focus-visible {
          transform: translateY(-3px) scale(1.04);
          border-color: var(--accent-brass);
          box-shadow:
            0 18px 40px rgba(0, 0, 0, 0.42),
            0 0 22px rgba(230, 155, 95, 0.24),
            inset 0 1px 0 rgba(251, 234, 219, 0.35);
          color: var(--ink-primary);
        }
        .atelier-whatsapp-orb:hover .atelier-whatsapp-halo {
          transform: scale(1.12);
          opacity: 0.9;
        }
        @media (prefers-reduced-motion: reduce) {
          .atelier-whatsapp-orb,
          .atelier-whatsapp-halo {
            transition: none !important;
          }
        }
      `}</style>
    </a>
  );
}
