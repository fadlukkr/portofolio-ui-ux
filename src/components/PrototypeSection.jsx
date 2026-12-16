import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Layers,
  Maximize2,
  Play,
  RotateCcw,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import FigmaEmbed from './FigmaEmbed';
import InteractiveBackground from './InteractiveBackground';
import MobilePrototypeApp from './prototype/MobilePrototypeApp';
import Reveal from './Reveal';
import { guidedScenarios, prototypeScreens } from '../data/prototypeScreens';
import {
  buildFigmaDesignUrl,
  buildFigmaProtoEmbedUrl,
  buildFigmaProtoUrl,
  FIGMA_FILES,
} from '../data/figmaLinks';

const roleFilters = [
  { id: 'ALL', label: 'Semua (34)' },
  { id: 'Auth', label: 'Auth (7)' },
  { id: 'Pembeli', label: 'Pembeli (15)' },
  { id: 'Penjual', label: 'Penjual (12)' },
];

export default function PrototypeSection({ theme = 'kopi', activeScreenId, onSelectScreen, onOpenLightbox }) {
  const isLightMode = theme === 'light';
  const [protoMode, setProtoMode] = useState('redesign');
  const [history, setHistory] = useState(['00']);
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [showHotspots, setShowHotspots] = useState(true);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef(null);

  const currentScreen =
    prototypeScreens.find((s) => s.id === activeScreenId) || prototypeScreens[0];
  const currentScreenIndex = prototypeScreens.findIndex((s) => s.id === currentScreen.id);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const triggerToast = (msg) => {
    if (!msg) return;
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMsg('');
    }, 2800);
  };

  const navigateTo = (targetId, toast) => {
    if (toast) triggerToast(toast);
    if (!targetId || targetId === activeScreenId) return;
    setHistory((prev) => [...prev.slice(-14), targetId]);
    onSelectScreen(targetId);
  };

  const handleBack = () => {
    if (history.length <= 1) return;
    const prevId = history[history.length - 2];
    setHistory((prev) => prev.slice(0, -1));
    onSelectScreen(prevId);
  };

  const handleReset = () => {
    setHistory(['00']);
    setToastMsg('');
    onSelectScreen('00');
  };

  const filteredScreens =
    roleFilter === 'ALL'
      ? prototypeScreens
      : prototypeScreens.filter((s) => s.role === roleFilter);

  const figmaProtoEmbedUrl = buildFigmaProtoEmbedUrl(FIGMA_FILES.uikit, currentScreen.figmaNodeId);
  const figmaProtoDirectUrl = buildFigmaProtoUrl(FIGMA_FILES.uikit, currentScreen.figmaNodeId);
  const figmaDesignDirectUrl = buildFigmaDesignUrl(FIGMA_FILES.uikit, currentScreen.figmaNodeId);

  return (
    <section id="prototype" className="section section-dark">
      <InteractiveBackground variant={isLightMode ? 'light' : 'dark'} />
      <div className="container">
        <Reveal>
          <div className="section-header" style={{ marginBottom: '2.25rem' }}>
            <span className="section-kicker">04 · Prototype</span>
            <h2 className="section-title">Interactive Prototype</h2>
            <p className="section-subtitle">
              34 layar interaktif (278 interaksi prototype Figma) mengikuti token{' '}
              <span className="text-highlight">UI Kit Kopi Link</span> dengan layar QRIS terpisah untuk Pembeli dan
              Penjual. Jelajahi <strong>UI Interaktif</strong>, <strong>Figma Live</strong>, atau{' '}
              <strong>PNG Asli Figma</strong>.
            </p>
          </div>
        </Reveal>

        {/* Top Mode Switcher */}
        <Reveal>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
            <div className="tab-bar tab-bar-dark" style={{ marginBottom: 0 }}>
              <button
                type="button"
                className={`tab-btn ${protoMode === 'redesign' ? 'active' : ''}`}
                onClick={() => setProtoMode('redesign')}
              >
                <Sparkles size={15} /> UI Redesign Interaktif (34 Layar)
              </button>
              <button
                type="button"
                className={`tab-btn ${protoMode === 'figma' ? 'active' : ''}`}
                onClick={() => setProtoMode('figma')}
              >
                <Play size={15} /> Figma Live Prototype
              </button>
              <button
                type="button"
                className={`tab-btn ${protoMode === 'local' ? 'active' : ''}`}
                onClick={() => setProtoMode('local')}
              >
                <ImageIcon size={15} /> PNG Asli Figma (Hotspot)
              </button>
            </div>
          </div>
        </Reveal>

        {protoMode === 'figma' ? (
          <Reveal>
            <div>
              <FigmaEmbed
                embedUrl={figmaProtoEmbedUrl}
                directUrl={figmaProtoDirectUrl}
                title={`Layar ${currentScreen.id} · ${currentScreen.title} (${currentScreen.role})`}
                subtitle={currentScreen.description}
                dark={!isLightMode}
                badgeLabel="Figma Prototype"
                height={null}
                viewportClassName="figma-proto-viewport"
              />

              {/* Active Screen Rationale + Guided Scenarios */}
              <div className="proto-panel" style={{ marginTop: '1.75rem' }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    marginBottom: '1rem',
                  }}
                >
                  <div>
                    <span className="badge badge-caramel" style={{ marginBottom: '0.45rem' }}>
                      <Smartphone size={14} /> Node Figma Aktif: {currentScreen.figmaNodeId} · Mode {currentScreen.role}
                    </span>
                    <div style={{ fontSize: '0.94rem', color: 'var(--band-text-accent)' }}>
                      <strong>Alasan Desain:</strong> {currentScreen.designDecision}
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                    <a
                      href={figmaProtoDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      Buka di Figma (Full Screen) <ExternalLink size={15} />
                    </a>
                    <a
                      href={figmaDesignDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-glass btn-sm"
                    >
                      <Layers size={15} /> Buka File Desain di Figma
                    </a>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    paddingTop: '0.75rem',
                    borderTop: '1px solid var(--band-border)',
                  }}
                >
                  {guidedScenarios.map((scenario) => (
                    <div key={scenario.id}>
                      <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--band-text-muted)' }}>
                        {scenario.label}
                      </div>
                      <div className="proto-step-list">
                        {scenario.steps.map((stepId) => {
                          const target = prototypeScreens.find((s) => s.id === stepId);
                          if (!target) return null;
                          return (
                            <button
                              key={stepId}
                              type="button"
                              className={`proto-step-chip ${activeScreenId === stepId ? 'active' : ''}`}
                              onClick={() => navigateTo(stepId)}
                            >
                              {target.id} {target.title}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ) : (
          <Reveal>
            <div className="proto-stage">
              {/* Left: Interactive Smartphone Frame (Redesign or Original PNG) */}
              <div className="phone-stage-col">
                <div className="phone-device">
                  <div className="phone-viewport">
                    {protoMode === 'redesign' ? (
                      <MobilePrototypeApp
                        screenId={currentScreen.id}
                        onNavigate={navigateTo}
                        onToast={triggerToast}
                      />
                    ) : (
                      <>
                        <img
                          key={currentScreen.id}
                          src={currentScreen.image}
                          alt={`${currentScreen.id} - ${currentScreen.title}`}
                          className="phone-screen-img"
                        />

                        {currentScreen.hotspots.map((spot, idx) => (
                          <button
                            key={`${currentScreen.id}-${idx}`}
                            type="button"
                            className={`hotspot-btn ${showHotspots ? 'highlighted' : ''}`}
                            style={{
                              left: `${spot.x}%`,
                              top: `${spot.y}%`,
                              width: `${spot.w}%`,
                              height: `${spot.h}%`,
                            }}
                            title={spot.label}
                            aria-label={spot.label}
                            onClick={() => navigateTo(spot.target, spot.toast)}
                          />
                        ))}
                      </>
                    )}

                    {toastMsg && (
                      <div className="phone-toast" role="status">
                        {toastMsg}
                      </div>
                    )}
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.6rem',
                    justifyContent: 'center',
                    marginTop: '1.25rem',
                  }}
                >
                  <button
                    type="button"
                    className="btn btn-glass btn-sm"
                    onClick={handleBack}
                    disabled={history.length <= 1}
                    style={{ opacity: history.length <= 1 ? 0.45 : 1 }}
                  >
                    <ArrowLeft size={15} /> Kembali
                  </button>
                  <button type="button" className="btn btn-glass btn-sm" onClick={handleReset}>
                    <RotateCcw size={15} /> Reset (00)
                  </button>
                  {protoMode === 'local' && (
                    <button
                      type="button"
                      className="btn btn-glass btn-sm"
                      onClick={() => setShowHotspots((prev) => !prev)}
                    >
                      {showHotspots ? <EyeOff size={15} /> : <Eye size={15} />}
                      {showHotspots ? 'Sembunyikan Hotspot' : 'Sorot Area Klik'}
                    </button>
                  )}
                </div>
              </div>

              {/* Right: Screen Details, UI Kit Polish Highlights & Guided Scenarios */}
              <div className="proto-panel">
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    marginBottom: '1rem',
                  }}
                >
                  <span className="badge badge-caramel">
                    <Smartphone size={14} /> Layar {currentScreenIndex + 1} / {prototypeScreens.length} · Mode {currentScreen.role}
                  </span>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <a
                      href={figmaProtoDirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-glass btn-sm"
                    >
                      Buka di Figma <ExternalLink size={14} />
                    </a>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() =>
                        onOpenLightbox(
                          prototypeScreens.map((s) => ({
                            src: s.image,
                            title: `${s.id} · ${s.title} (${s.role})`,
                            caption: s.description,
                          })),
                          prototypeScreens.findIndex((s) => s.id === currentScreen.id),
                        )
                      }
                    >
                      <Maximize2 size={15} /> Perbesar PNG Asli
                    </button>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.75rem', color: 'var(--band-text)', marginBottom: '0.65rem' }}>
                  {currentScreen.title}
                </h3>
                <p style={{ color: 'var(--band-text-muted)', marginBottom: '1.15rem', fontSize: '0.98rem' }}>
                  {currentScreen.description}
                </p>

                <div
                  style={{
                    background: 'var(--proto-decision-bg)',
                    border: '1px solid var(--proto-decision-border)',
                    borderRadius: '14px',
                    padding: '0.95rem 1.1rem',
                    marginBottom: '1rem',
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      color: 'var(--proto-decision-label)',
                      marginBottom: '0.25rem',
                    }}
                  >
                    Alasan Keputusan Desain
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--proto-decision-text)' }}>
                    {currentScreen.designDecision}
                  </p>
                </div>

                {protoMode === 'redesign' && (
                  <div
                    style={{
                      background: 'var(--proto-active-bg)',
                      border: '1px solid var(--proto-active-border)',
                      borderRadius: '14px',
                      padding: '0.8rem 1rem',
                      marginBottom: '1.35rem',
                      fontSize: '0.84rem',
                      lineHeight: 1.55,
                      color: 'var(--proto-active-text)',
                    }}
                  >
                    <strong>Mode Interaktif Aktif:</strong> Tombol aksi, navbar Pembeli &amp; Penjual (ikon cangkir kopi),
                    layar QRIS terpisah, input form, dan status lapak dapat dicoba langsung sesuai UI Kit Figma.
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                  {guidedScenarios.map((scenario) => (
                    <div key={scenario.id}>
                      <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--band-text-muted)' }}>
                        {scenario.label}
                      </div>
                      <div className="proto-step-list">
                        {scenario.steps.map((stepId) => {
                          const target = prototypeScreens.find((s) => s.id === stepId);
                          if (!target) return null;
                          return (
                            <button
                              key={stepId}
                              type="button"
                              className={`proto-step-chip ${activeScreenId === stepId ? 'active' : ''}`}
                              onClick={() => navigateTo(stepId)}
                            >
                              {target.id} {target.title}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Bottom 21-Screen Quick Switcher Strip */}
        <Reveal delay={100}>
          <div style={{ marginTop: '3rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--band-text)' }}>
                Galeri Seluruh 34 Layar (Sinkron Node Figma)
              </h3>
              <div className="tab-bar tab-bar-dark" style={{ marginBottom: 0 }}>
                {roleFilters.map((rf) => (
                  <button
                    key={rf.id}
                    type="button"
                    className={`tab-btn ${roleFilter === rf.id ? 'active' : ''}`}
                    onClick={() => setRoleFilter(rf.id)}
                  >
                    {rf.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="proto-thumb-strip">
              {filteredScreens.map((screen) => (
                <button
                  key={screen.id}
                  type="button"
                  className={`proto-thumb-btn ${activeScreenId === screen.id ? 'active' : ''}`}
                  onClick={() => navigateTo(screen.id)}
                >
                  <img src={screen.image} alt={`${screen.id} ${screen.title}`} loading="lazy" />
                  <span className="proto-thumb-title">
                    {screen.id} · {screen.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
