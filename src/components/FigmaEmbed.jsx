import { useState } from 'react';
import { ExternalLink, LoaderCircle } from 'lucide-react';

function FigmaLogoIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 38 57" fill="none" aria-hidden="true">
      <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
      <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83" />
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
    </svg>
  );
}

export default function FigmaEmbed({
  embedUrl,
  directUrl,
  title,
  subtitle,
  height = 500,
  dark = false,
  badgeLabel = 'Live Figma',
  viewportClassName = '',
}) {
  const [loadedUrl, setLoadedUrl] = useState('');
  const isLoaded = loadedUrl === embedUrl;

  return (
    <div className={`figma-embed-wrap ${dark ? 'dark' : ''}`}>
      <div className="figma-embed-header">
        <div className="figma-embed-title-group">
          <span className="figma-embed-icon">
            <FigmaLogoIcon size={18} />
          </span>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="figma-live-badge">{badgeLabel}</span>
              <strong className="figma-embed-title">{title}</strong>
            </div>
            {subtitle && <p className="figma-embed-subtitle">{subtitle}</p>}
          </div>
        </div>

        <a
          href={directUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn btn-sm ${dark ? 'btn-primary' : 'btn-outline'}`}
        >
          Buka di Figma <ExternalLink size={14} />
        </a>
      </div>

      <div
        className={`figma-embed-viewport ${viewportClassName}`.trim()}
        style={height ? { height: `${height}px` } : undefined}
      >
        {!isLoaded && (
          <div className="figma-embed-loader" aria-hidden="true">
            <LoaderCircle size={22} className="figma-spin" />
            <span>Memuat kanvas Figma langsung…</span>
          </div>
        )}
        <iframe
          key={embedUrl}
          src={embedUrl}
          title={title}
          className="figma-embed-iframe"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setLoadedUrl(embedUrl)}
        />
      </div>

      <div className="figma-embed-footer">
        <span>
          Geser atau zoom langsung pada kanvas Figma di atas, atau klik <strong>Buka di Figma</strong> untuk layar penuh.
        </span>
      </div>
    </div>
  );
}
