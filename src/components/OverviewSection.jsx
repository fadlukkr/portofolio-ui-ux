import { Coffee, Compass, ExternalLink, Layers, MapPin, Navigation, Users, Zap } from 'lucide-react';
import InteractiveBackground from './InteractiveBackground';
import Reveal from './Reveal';
import { projectMeta, whyKopiLink } from '../data/kopiLinkData';
import { buildFigmaDesignUrl, FIGMA_FILES } from '../data/figmaLinks';

const metaIcons = {
  compass: Compass,
  figma: Layers,
  users: Users,
  mappin: MapPin,
};

const goalIcons = {
  navigation: Navigation,
  coffee: Coffee,
  zap: Zap,
};

const sourceFigmaLinks = [
  {
    label: '1. Riset, Define & HMW (Koplink)',
    url: buildFigmaDesignUrl(FIGMA_FILES.research, '275-2'),
  },
  {
    label: '2. Wireflow & Flowchart (KOpilink)',
    url: buildFigmaDesignUrl(FIGMA_FILES.flow, '0-1'),
  },
  {
    label: '3. UI Kit & 34 Layar Prototype',
    url: buildFigmaDesignUrl(FIGMA_FILES.uikit, '0-1'),
  },
];

export default function OverviewSection({ theme = 'kopi' }) {
  const isLightMode = theme === 'light';

  return (
    <>
      {/* Section 2: Project Overview */}
      <section id="overview" className="section">
        <div className="container">
          <Reveal>
            <div className="overview-intro">
              <span className="section-kicker">Project Overview</span>
              <h2 className="display-heading">
                Temukan, Kunjungi, <span className="text-highlight serif-accent">Nikmati.</span>
              </h2>
              <p className="overview-copy">{projectMeta.overviewCopy}</p>
            </div>
          </Reveal>

          <div className="grid-responsive">
            {projectMeta.cards.map((item, idx) => {
              const Icon = metaIcons[item.icon] || Compass;
              return (
                <Reveal key={item.label} delay={idx * 70}>
                  <div className="card meta-card">
                    <div className="meta-icon-circle" style={{ backgroundColor: item.bg, color: item.color }}>
                      <Icon size={24} />
                    </div>
                    <div>
                      <div className="meta-label">{item.label}</div>
                      <div className="meta-value">{item.value}</div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={140}>
            <div className="figma-links-row" aria-label="Tautan langsung tiga file Figma sumber">
              <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--color-text-muted)' }}>
                Sumber Live Figma:
              </span>
              {sourceFigmaLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  {item.label} <ExternalLink size={14} />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 3: Background & Design Goals */}
      <section id="why-kopi-link" className="section section-roast">
        <InteractiveBackground variant={isLightMode ? 'light' : 'dark'} />
        <div className="container">
          <div className="why-grid">
            <Reveal>
              <div className="why-narrative">
                <span className="section-kicker">Latar Belakang</span>
                <h2 className="display-heading" style={{ color: 'var(--band-text)' }}>
                  {whyKopiLink.title}{' '}
                  <span className="text-highlight serif-accent">{whyKopiLink.highlight}</span>
                </h2>
                {whyKopiLink.paragraphs.map((text, index) => (
                  <p key={index}>{text}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="goals-glass-card">
                <h3>Design Goals</h3>
                {whyKopiLink.goals.map((goal) => {
                  const Icon = goalIcons[goal.icon] || Coffee;
                  return (
                    <div key={goal.title} className="goal-row">
                      <div className="goal-icon-tile" style={{ backgroundColor: goal.bg }}>
                        <Icon size={23} />
                      </div>
                      <div>
                        <h4>{goal.title}</h4>
                        <p>{goal.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
