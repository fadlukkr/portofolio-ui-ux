import { ExternalLink, Play } from 'lucide-react';
import BrandLogo from './BrandLogo';
import InteractiveBackground from './InteractiveBackground';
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

export default function HeroSection({ theme = 'kopi', onSelectScreen }) {
  const handlePreviewClick = (screenId) => {
    if (onSelectScreen) onSelectScreen(screenId);
    const protoEl = document.getElementById('prototype');
    if (protoEl) {
      protoEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isLightMode = theme === 'light';

  return (
    <section id="hero" className="hero">
      <InteractiveBackground variant={isLightMode ? 'light' : 'dark'} />
      <div className="container">
        <div className="hero-content">
          <span className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            UI/UX Case Study · Kota Madiun · Design Thinking
          </span>

          <div className="hero-logo-wrap">
            <BrandLogo variant={isLightMode ? 'dark' : 'light'} size="lg" />
          </div>

          <p className="hero-subtitle">{projectMeta.heroSubtitle}</p>

          <div className="hero-actions">
            <a href="#prototype" className="btn btn-primary">
              <Play size={17} /> Coba Prototype (34 Layar)
            </a>
            <a
              href={buildFigmaDesignUrl(FIGMA_FILES.uikit, '0-1')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-glass"
            >
              Kunjungi Projek di Figma <ExternalLink size={16} />
            </a>
          </div>

          <div className="hero-metrics" aria-label="Ringkasan metrik desain Kopi Link">
            <span>
              <strong>34</strong> Layar Hi-Fi
            </span>
            <span className="hero-metric-sep" aria-hidden="true" />
            <span>
              <strong>278</strong> Interaksi Prototype
            </span>
            <span className="hero-metric-sep" aria-hidden="true" />
            <span>
              <strong>2 Peran</strong> Pembeli &amp; Penjual
            </span>
            <span className="hero-metric-sep" aria-hidden="true" />
            <span>
              <strong>3</strong> Live File Figma
            </span>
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
                <div className="hero-phone-inner">
                  <ScaledPhonePreview>
                    <MobilePrototypeApp screenId={item.id} previewOnly />
                  </ScaledPhonePreview>
                </div>
              </div>
              <span className="hero-phone-label">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
