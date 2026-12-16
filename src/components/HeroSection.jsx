import { useEffect, useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import BrandLogo from './BrandLogo';
import MobilePrototypeApp from './prototype/MobilePrototypeApp';
import { ScaledPhonePreview } from './prototype/MobilePrototypeParts';
import { projectMeta } from '../data/kopiLinkData';
import { buildFigmaDesignUrl, FIGMA_FILES } from '../data/figmaLinks';

const heroMockups = [
  { id: '00', label: '00 · Splash Screen', offset: false },
  { id: '06', label: '06 · Beranda Pembeli', offset: true },
  { id: '08', label: '08 · Detail Lapak', offset: true },
  { id: '16', label: '16 · Beranda Penjual', offset: false },
];

export default function HeroSection({ onSelectScreen }) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(Math.min(window.scrollY, 600));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePreviewClick = (screenId) => {
    if (onSelectScreen) onSelectScreen(screenId);
    const protoEl = document.getElementById('prototype');
    if (protoEl) {
      protoEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div
        className="hero-blob hero-blob-top"
        style={{ transform: `translateY(${scrollY * 0.16}px)` }}
        aria-hidden="true"
      />
      <div
        className="hero-blob hero-blob-bottom"
        style={{ transform: `translateY(${-scrollY * 0.12}px)` }}
        aria-hidden="true"
      />

      <div className="container">
        <div className="hero-content">
          <span className="hero-eyebrow">UI/UX Case Study · Kota Madiun · Design Thinking</span>

          <div className="hero-logo-wrap">
            <BrandLogo variant="light" size="lg" />
          </div>

          <p className="hero-subtitle">{projectMeta.heroSubtitle}</p>

          <div className="hero-actions">
            <a href="#prototype" className="btn btn-primary">
              <Play size={18} /> Coba Prototype (34 Layar)
            </a>
            <a
              href={buildFigmaDesignUrl(FIGMA_FILES.uikit, '0-1')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-glass"
            >
              Kunjungi Projek di Figma <ExternalLink size={17} />
            </a>
          </div>
        </div>

        <div className="hero-showcase" aria-label="Pratinjau empat layar utama Kopi Link">
          {heroMockups.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`hero-phone-card ${item.offset ? 'offset-up' : ''}`}
              onClick={() => handlePreviewClick(item.id)}
              title={`Buka ${item.label} di Prototype Interaktif`}
            >
              <div className="hero-phone-bezel">
                <ScaledPhonePreview>
                  <MobilePrototypeApp screenId={item.id} previewOnly />
                </ScaledPhonePreview>
              </div>
              <span className="hero-phone-label">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
