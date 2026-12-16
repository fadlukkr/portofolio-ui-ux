import { Heart, Layers, Play } from 'lucide-react';
import Reveal from './Reveal';
import { creatorProfile } from '../data/kopiLinkData';
import { buildFigmaDesignUrl, FIGMA_FILES } from '../data/figmaLinks';

export default function CreatorFooterSection() {
  return (
    <>
      {/* Section 9: Creator / Personal Project Profile */}
      <section id="creator" className="section creator-section">
        <div className="container">
          <Reveal>
            <div className="section-header" style={{ marginBottom: '2.5rem' }}>
              <span className="section-kicker">Profil Proyek</span>
              <h2 className="section-title">Creator Profile</h2>
            </div>

            <div className="creator-glass">
              <div className="creator-avatar-squircle">
                <img
                  src={creatorProfile.avatar}
                  alt={creatorProfile.name}
                  className="creator-avatar-img"
                  loading="lazy"
                />
              </div>

              <h3 style={{ fontSize: 'clamp(1.5rem, 3vw, 1.95rem)', color: 'var(--color-text)' }}>
                {creatorProfile.name}
              </h3>
              <p style={{ fontSize: '1.02rem', color: 'var(--color-accent-text)', fontWeight: 700, marginTop: '0.3rem' }}>
                {creatorProfile.subtitle}
              </p>
              <p style={{ maxWidth: '600px', margin: '0.85rem auto 1.75rem', color: 'var(--color-text-muted)', fontSize: '0.96rem' }}>
                {creatorProfile.description}
              </p>

              <div className="grid-3" style={{ gap: '0.9rem' }}>
                {creatorProfile.details.map((item) => (
                  <div
                    key={item.label}
                    style={{
                      background: 'var(--color-surface-sub)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '16px',
                      padding: '1rem',
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: 'var(--color-text-subtle)',
                        marginBottom: '0.25rem',
                      }}
                    >
                      {item.label}
                    </div>
                    <div style={{ fontWeight: 800, fontSize: '0.98rem', color: 'var(--color-text)' }}>{item.value}</div>
                  </div>
                ))}
              </div>

              <div className="social-circle-row">
                <a
                  href={buildFigmaDesignUrl(FIGMA_FILES.uikit, '0-1')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle"
                  style={{ background: '#1E1E1E' }}
                  aria-label="Buka Proyek Figma UI-Kit-Design-Kopi-Link"
                  title="Buka di Figma"
                >
                  <svg width="20" height="20" viewBox="0 0 38 57" fill="none" aria-hidden="true">
                    <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
                    <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83" />
                    <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
                    <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
                    <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
                  </svg>
                </a>
                <a
                  href={creatorProfile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-circle"
                  style={{ background: '#1E1109' }}
                  aria-label="Repositori GitHub Kopi Link"
                  title="GitHub Repository"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                </a>
                <a
                  href="#prototype"
                  className="social-circle"
                  style={{ background: '#8A5530' }}
                  aria-label="Buka Prototype Interaktif"
                  title="Prototype 34 Layar"
                >
                  <Play size={20} />
                </a>
                <a
                  href="#ideate"
                  className="social-circle"
                  style={{ background: '#C98C18' }}
                  aria-label="Lihat UI Kit & Design System"
                  title="UI Kit Terbaru"
                >
                  <Layers size={20} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 10: Footer with Giant Edge-to-Edge Watermark */}
      <footer className="site-footer">
        <div className="container">
          <p className="footer-attribution">
            Designed with{' '}
            <Heart
              size={14}
              fill="#D64533"
              color="#D64533"
              style={{ display: 'inline', verticalAlign: '-2px', margin: '0 2px' }}
              aria-hidden="true"
            />{' '}
            by {creatorProfile.name} ({creatorProfile.nim} · Kelas {creatorProfile.kelas}) · Perancangan UI &amp; UX
          </p>
        </div>
        <div className="footer-watermark" aria-hidden="true">
          Kopi Link
        </div>
      </footer>
    </>
  );
}
