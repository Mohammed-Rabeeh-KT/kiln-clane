import { useEffect, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import {
  NORMALIZED_CATALOG,
  STUDIO_WHATSAPP_NUMBER,
  type NormalizedArchivePiece,
} from '../../data/catalogAdapter.ts';

interface CommissionModalProps {
  open: boolean;
  item: NormalizedArchivePiece;
  activeTimber: string;
  activeCane: string;
  onSelectPiece: (code: string) => void;
  onClose: () => void;
}

export function CommissionModal({
  open,
  item,
  activeTimber,
  activeCane,
  onSelectPiece,
  onClose,
}: CommissionModalProps) {
  const [clientName, setClientName] = useState('');
  const [cityOrStudio, setCityOrStudio] = useState('');
  const [customNotes, setCustomNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (open) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      const timer = window.setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 40);
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', onKeyDown);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener('keydown', onKeyDown);
      };
    }
    previousFocusRef.current?.focus();
    previousFocusRef.current = null;
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const specLines = [
    'KILN & CLANE — BESPOKE COMMISSION SPECIFICATION',
    `Archive Piece: ${item.code} — ${item.name}`,
    `Timber Finish: ${activeTimber}`,
    `Woven Cane: ${activeCane}`,
    `Standard Dimensions: ${item.dimensions}`,
    `Joinery System: ${item.joinery}`,
    clientName.trim() ? `Client: ${clientName.trim()}` : null,
    cityOrStudio.trim() ? `City / Studio: ${cityOrStudio.trim()}` : null,
    customNotes.trim() ? `Project / Custom Notes: ${customNotes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    specLines
  )}`;

  const handleCopySpec = async () => {
    try {
      await navigator.clipboard.writeText(specLines);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = specLines;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bespoke Studio Commission Inquiry"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'var(--backdrop-tint)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
      />

      {/* Modal Card */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: 'min(580px, 100%)',
          maxHeight: '92vh',
          overflowY: 'auto',
          backgroundColor: 'var(--bg-canvas)',
          border: '1px solid var(--hairline-strong)',
          padding: 'clamp(1.5rem, 3vw, 2.25rem)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            borderBottom: '1px solid var(--hairline)',
            paddingBottom: '1.1rem',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--accent-brass)',
              }}
            >
              BESPOKE STUDIO COMMISSION
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.85rem',
                fontWeight: 400,
                margin: '0.25rem 0 0',
                color: 'var(--ink-primary)',
              }}
            >
              Architectural Specification Desk
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close commission modal"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '999px',
              border: '1px solid var(--hairline)',
              backgroundColor: 'transparent',
              color: 'var(--ink-primary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Piece Switcher + Specification Summary */}
        <div
          style={{
            border: '1px solid var(--hairline)',
            backgroundColor: 'var(--bg-surface)',
            padding: '1rem 1.15rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem',
          }}
        >
          <label
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.4rem',
            }}
          >
            <span className="modal-field-label">Selected Archive Piece</span>
            <select
              value={item.code}
              onChange={(e) => onSelectPiece(e.target.value)}
              style={{
                padding: '9px 10px',
                backgroundColor: 'var(--bg-canvas)',
                color: 'var(--ink-primary)',
                border: '1px solid var(--hairline-strong)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.88rem',
              }}
            >
              {NORMALIZED_CATALOG.map((p) => (
                <option key={p.code} value={p.code}>
                  {p.code} — {p.name}
                </option>
              ))}
            </select>
          </label>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '0.75rem',
              paddingTop: '0.5rem',
              borderTop: '1px solid var(--hairline)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
            }}
          >
            <div>
              <span style={{ color: 'var(--ink-muted)', display: 'block' }}>
                TIMBER FINISH
              </span>
              <span style={{ color: 'var(--ink-primary)' }}>{activeTimber}</span>
            </div>
            <div>
              <span style={{ color: 'var(--ink-muted)', display: 'block' }}>
                WOVEN CANE
              </span>
              <span style={{ color: 'var(--ink-primary)' }}>{activeCane}</span>
            </div>
            <div style={{ gridColumn: 'span 2' }}>
              <span style={{ color: 'var(--ink-muted)', display: 'block' }}>
                STANDARD DIMENSIONS
              </span>
              <span style={{ color: 'var(--ink-primary)' }}>
                {item.dimensions}
              </span>
            </div>
          </div>
        </div>

        {/* Client & Project Fields */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '0.85rem',
          }}
        >
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <span className="modal-field-label">Client Name</span>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="e.g., Arjun Menon"
              className="modal-input"
            />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <span className="modal-field-label">City / Studio Name</span>
            <input
              type="text"
              value={cityOrStudio}
              onChange={(e) => setCityOrStudio(e.target.value)}
              placeholder="e.g., Kochi / Studio Malabar"
              className="modal-input"
            />
          </label>
          <label
            style={{
              gridColumn: 'span 2',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.35rem',
            }}
          >
            <span className="modal-field-label">
              Custom Dimensions / Architectural Project Notes
            </span>
            <textarea
              rows={3}
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder="Optional custom span, finish swatch box request, or project timeline..."
              className="modal-input"
              style={{ resize: 'vertical' }}
            />
          </label>
        </div>

        {/* Dual Submission Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.55rem',
              padding: '15px 20px',
              backgroundColor: 'var(--accent-terracotta)',
              border: '1px solid var(--accent-brass)',
              color: '#FBEADB',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              textDecoration: 'none',
            }}
          >
            <span>Send Specification via WhatsApp</span>
            <ExternalLink size={14} />
          </a>

          <button
            type="button"
            onClick={handleCopySpec}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              padding: '13px 20px',
              backgroundColor: 'transparent',
              border: '1px solid var(--hairline-strong)',
              color: copied ? 'var(--accent-brass)' : 'var(--ink-primary)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>
              {copied ? 'Specification Copied ✓' : 'Copy Specification Sheet'}
            </span>
          </button>
        </div>
      </div>

      <style>{`
        .modal-field-label {
          font-family: var(--font-mono);
          font-size: 0.64rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--ink-muted);
        }
        .modal-input {
          padding: 10px 12px;
          background-color: var(--bg-surface);
          color: var(--ink-primary);
          border: 1px solid var(--hairline);
          font-family: var(--font-sans);
          font-size: 0.88rem;
        }
        .modal-input:focus {
          outline: none;
          border-color: var(--accent-brass);
        }
      `}</style>
    </div>
  );
}
