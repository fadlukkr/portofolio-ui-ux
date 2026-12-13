import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';

function LightboxContent({ items, currentIndex, onClose, onNavigate }) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
      if (e.key === 'ArrowRight' && items.length > 1) {
        onNavigate((currentIndex + 1) % items.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [currentIndex, items.length, onClose, onNavigate]);

  const current = items[currentIndex];
  if (!current) return null;

  return (
    <div
      className="lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-toolbar">
        <div>
          <strong style={{ fontSize: '1.05rem', display: 'block' }}>{current.title}</strong>
          {current.caption && (
            <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.75)' }}>{current.caption}</span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
          {items.length > 1 && (
            <>
              <button
                type="button"
                className="btn btn-glass btn-sm"
                aria-label="Sebelumnya"
                onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="btn btn-glass btn-sm"
                aria-label="Berikutnya"
                onClick={() => onNavigate((currentIndex + 1) % items.length)}
              >
                <ChevronRight size={16} />
              </button>
            </>
          )}
          <button
            type="button"
            className="btn btn-glass btn-sm"
            aria-label="Perkecil"
            onClick={() => setScale((s) => Math.max(0.75, Number((s - 0.25).toFixed(2))))}
          >
            <ZoomOut size={16} />
          </button>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, minWidth: '46px', textAlign: 'center' }}>
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            className="btn btn-glass btn-sm"
            aria-label="Perbesar"
            onClick={() => setScale((s) => Math.min(2.25, Number((s + 0.25).toFixed(2))))}
          >
            <ZoomIn size={16} />
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            aria-label="Tutup pratinjau"
            onClick={onClose}
          >
            <X size={16} /> Tutup
          </button>
        </div>
      </div>

      <div
        className="lightbox-stage"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <img
          src={current.src}
          alt={current.title}
          className="lightbox-img"
          style={{
            maxWidth: scale === 1 ? 'min(1080px, 100%)' : 'none',
            width: scale === 1 ? 'auto' : `${Math.round(scale * 900)}px`,
          }}
        />
      </div>
    </div>
  );
}

export default function LightboxModal({ items, currentIndex, onClose, onNavigate }) {
  if (currentIndex === null || !items[currentIndex]) return null;
  return (
    <LightboxContent
      key={currentIndex}
      items={items}
      currentIndex={currentIndex}
      onClose={onClose}
      onNavigate={onNavigate}
    />
  );
}
