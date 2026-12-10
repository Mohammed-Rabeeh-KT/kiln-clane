import {
  STUDIO_WHATSAPP_NUMBER,
  type NormalizedArchivePiece,
} from '../../data/catalogAdapter.ts';

interface FloatingWhatsAppProps {
  selectedPiece?: NormalizedArchivePiece;
}

export function FloatingWhatsApp({ selectedPiece }: FloatingWhatsAppProps) {
  const message = selectedPiece
    ? `Interested to enquire about ${selectedPiece.name} (${selectedPiece.code}) from KILN & CLANE.`
    : 'Interested to enquire about KILN & CLANE architectural furniture.';

  const href = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire through WhatsApp"
      title="Enquire on WhatsApp"
      className="atelier-whatsapp-fab"
      data-cursor="OPEN"
      style={{
        position: 'fixed',
        right: 'clamp(1rem, 2.5vw, 1.75rem)',
        bottom: 'clamp(1rem, 2.5vw, 1.75rem)',
        zIndex: 45,
        width: '48px',
        height: '48px',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--bg-elevated)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid var(--accent-brass)',
        color: 'var(--accent-brass)',
        textDecoration: 'none',
        transition:
          'background-color 240ms cubic-bezier(0.22, 1, 0.36, 1), color 240ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        <path d="M9.5 9.5c.4 1.6 2 3.2 3.6 3.6.5.1 1-.2 1.3-.5l.6-.6c.2-.2.6-.2.8 0l1.1.9c.3.2.3.7 0 1-.6.6-1.5.9-2.4.7-2.6-.5-5.3-3.2-5.8-5.8-.2-.9.1-1.8.7-2.4.3-.3.8-.3 1 0l.9 1.1c.2.2.2.6 0 .8l-.6.6c-.3.3-.6.8-.5 1.3z" />
      </svg>

      <style>{`
        .atelier-whatsapp-fab:hover,
        .atelier-whatsapp-fab:focus-visible {
          background-color: var(--accent-brass) !important;
          color: var(--cta-ink) !important;
          transform: translateY(-2px);
        }
      `}</style>
    </a>
  );
}
