import { useState } from 'react';
import { ChevronDown, ChevronUp, Expand, ExternalLink, Info, Layers } from 'lucide-react';
import FigmaEmbed from './FigmaEmbed';
import Reveal from './Reveal';
import { ideateData } from '../data/kopiLinkData';
import {
  buildFigmaDesignEmbedUrl,
  buildFigmaDesignUrl,
  FIGMA_FILES,
  flowFigmaBoards,
  ideateHmwFigmaBoards,
  uiKitFigmaBoards,
} from '../data/figmaLinks';

export default function IdeateSection({ onOpenLightbox }) {
  const [selectedHmwBoardId, setSelectedHmwBoardId] = useState(ideateHmwFigmaBoards[0].id);
  const [sketchView, setSketchView] = useState('paper');
  const [showExplorationSketches, setShowExplorationSketches] = useState(false);
  const [selectedFlowBoardId, setSelectedFlowBoardId] = useState(flowFigmaBoards[0].id);
  const [iaView, setIaView] = useState('diagram');
  const [selectedUiKitBoardId, setSelectedUiKitBoardId] = useState(uiKitFigmaBoards[0].id);

  const activeHmwBoard =
    ideateHmwFigmaBoards.find((b) => b.id === selectedHmwBoardId) || ideateHmwFigmaBoards[0];
  const activeHmwSummary = ideateData.hmwGroups.find((g) => g.id === selectedHmwBoardId) || null;
  const activeFlowBoard =
    flowFigmaBoards.find((b) => b.id === selectedFlowBoardId) || flowFigmaBoards[0];
  const activeUiKitBoard =
    uiKitFigmaBoards.find((b) => b.id === selectedUiKitBoardId) || uiKitFigmaBoards[0];

  const selectedSketches = ideateData.sketches.filter((s) => s.id === 'sketsa-4' || s.id === 'sketsa-5');
  const explorationSketches = ideateData.sketches.filter((s) => s.id === 'sketsa-2' || s.id === 'sketsa-3');

  return (
    <section id="ideate" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">03 · Ideate</span>
            <h2 className="section-title">Ideate</h2>
            <p className="section-subtitle">
              Seluruh artefak perancangan—HMW 1–5, Prioritization Idea, Mid-Fi Wireflow, Flowchart, hingga UI Kit
              terbaru—terhubung langsung dengan ketiga proyek Figma sumber.
            </p>
          </div>
        </Reveal>

        {/* Artifact 1: How Might We (26 Ide) & Prioritization Matrix (Live Figma) */}
        <Reveal>
          <div className="artifact-block">
            <div className="artifact-heading">
              <div>
                <span className="card-eyebrow">Artefak 1 · Brainstorming &amp; Prioritas (Live Figma)</span>
                <h3>How Might We (26 Ide) &amp; Prioritization Matrix</h3>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() =>
                  onOpenLightbox([
                    {
                      src: '/assets/artifacts/prioritization-idea.png',
                      title: 'Prioritization Idea Matrix (Impact vs Effort)',
                      caption: 'Pemetaan ide berdasarkan dampak terhadap pengguna dan usaha implementasi.',
                    },
                    ...ideateData.hmwGroups.map((g) => ({
                      src: g.image,
                      title: g.label,
                      caption: g.question,
                    })),
                  ])
                }
              >
                <Expand size={15} /> Galeri Gambar Resolusi Penuh
              </button>
            </div>

            <div className="card">
              <div className="tab-bar" aria-label="Pilih papan Prioritization atau HMW di Figma">
                {ideateHmwFigmaBoards.map((board) => (
                  <button
                    key={board.id}
                    type="button"
                    className={`tab-btn ${activeHmwBoard.id === board.id ? 'active' : ''}`}
                    onClick={() => setSelectedHmwBoardId(board.id)}
                  >
                    {board.label}
                  </button>
                ))}
              </div>

              <FigmaEmbed
                embedUrl={buildFigmaDesignEmbedUrl(activeHmwBoard.file, activeHmwBoard.nodeId)}
                directUrl={buildFigmaDesignUrl(activeHmwBoard.file, activeHmwBoard.nodeId)}
                title={activeHmwBoard.title}
                subtitle={activeHmwBoard.subtitle}
                height={480}
              />

              {/* Concise Summary Below Live Embed */}
              <div style={{ marginTop: '1.75rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border-subtle)' }}>
                {activeHmwSummary ? (
                  <div>
                    <span className="badge badge-caramel" style={{ marginBottom: '0.6rem' }}>
                      {activeHmwSummary.label}
                    </span>
                    <h4 style={{ fontSize: '1.15rem', marginBottom: '0.85rem' }}>“{activeHmwSummary.question}”</h4>
                    <div className="grid-2" style={{ gap: '0.75rem' }}>
                      {activeHmwSummary.ideas.map((idea, idx) => (
                        <div
                          key={idx}
                          style={{
                            background: 'var(--color-surface-sub)',
                            border: '1px solid var(--color-border)',
                            borderRadius: '12px',
                            padding: '0.75rem 0.95rem',
                            fontSize: '0.9rem',
                            color: 'var(--color-text)',
                          }}
                        >
                          {idea}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="grid-2" style={{ gap: '1rem' }}>
                    {ideateData.matrixQuadrants.map((quad) => (
                      <div
                        key={quad.title}
                        style={{
                          background: 'var(--color-surface-sub)',
                          border: '1px solid var(--color-border)',
                          borderRadius: '14px',
                          padding: '1rem',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            flexWrap: 'wrap',
                            gap: '0.4rem',
                            marginBottom: '0.45rem',
                          }}
                        >
                          <strong style={{ fontSize: '0.92rem' }}>{quad.title}</strong>
                          <span className={`badge ${quad.badgeClass}`}>{quad.badge}</span>
                        </div>
                        <ul style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                          {quad.items.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                <div
                  style={{
                    marginTop: '1.25rem',
                    background: 'var(--color-callout-bg)',
                    border: '1px solid var(--color-callout-border)',
                    borderRadius: '14px',
                    padding: '1rem 1.25rem',
                    fontSize: '0.9rem',
                    color: 'var(--color-callout-text)',
                    display: 'flex',
                    gap: '0.65rem',
                    alignItems: 'flex-start',
                  }}
                >
                  <Info size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{ideateData.retentionRationale}</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Artifact 2: Low-Fidelity Sketches & Digital Mid-Fi Figma */}
        <Reveal>
          <div className="artifact-block">
            <div className="artifact-heading">
              <div>
                <span className="card-eyebrow">Artefak 2 · Low-Fidelity &amp; Mid-Fi Figma</span>
                <h3>Sketsa Kertas Terpilih &amp; Kanvas Awal KOpilink</h3>
              </div>
              <div className="tab-bar" style={{ marginBottom: 0 }}>
                <button
                  type="button"
                  className={`tab-btn ${sketchView === 'paper' ? 'active' : ''}`}
                  onClick={() => setSketchView('paper')}
                >
                  Sketsa Kertas (Sketsa 4 &amp; 5)
                </button>
                <button
                  type="button"
                  className={`tab-btn ${sketchView === 'figma-midfi' ? 'active' : ''}`}
                  onClick={() => setSketchView('figma-midfi')}
                >
                  <Layers size={15} /> Mid-Fi &amp; Kanvas Figma
                </button>
              </div>
            </div>

            <div className="card">
              {sketchView === 'paper' ? (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => setShowExplorationSketches((prev) => !prev)}
                    >
                      {showExplorationSketches ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      {showExplorationSketches ? 'Sembunyikan Sketsa Eksplorasi' : 'Lihat 2 Sketsa Eksplorasi Awal'}
                    </button>
                  </div>

                  <div className="grid-2" style={{ gap: '1.5rem' }}>
                    {selectedSketches.map((sk, idx) => (
                      <div key={sk.id}>
                        <div
                          className="zoomable-frame"
                          onClick={() =>
                            onOpenLightbox(
                              selectedSketches.map((s) => ({ src: s.image, title: s.title, caption: s.caption })),
                              idx,
                            )
                          }
                        >
                          <img src={sk.image} alt={sk.title} loading="lazy" />
                          <span className="zoom-hint">
                            <Expand size={14} /> Perbesar Sketsa
                          </span>
                        </div>
                        <div style={{ marginTop: '0.9rem' }}>
                          <span className="badge badge-espresso">{sk.role}</span>
                          <h4 style={{ fontSize: '1.08rem', marginTop: '0.45rem' }}>{sk.title}</h4>
                          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginTop: '0.35rem' }}>{sk.caption}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {showExplorationSketches && (
                    <div
                      className="grid-2"
                      style={{ gap: '1.5rem', marginTop: '2rem', paddingTop: '1.75rem', borderTop: '1px solid var(--color-border-subtle)' }}
                    >
                      {explorationSketches.map((sk, idx) => (
                        <div key={sk.id}>
                          <div
                            className="zoomable-frame"
                            onClick={() =>
                              onOpenLightbox(
                                explorationSketches.map((s) => ({ src: s.image, title: s.title, caption: s.caption })),
                                idx,
                              )
                            }
                          >
                            <img src={sk.image} alt={sk.title} loading="lazy" />
                            <span className="zoom-hint">
                              <Expand size={14} /> Perbesar
                            </span>
                          </div>
                          <div style={{ marginTop: '0.75rem' }}>
                            <span className="badge badge-caramel">{sk.role}</span>
                            <h4 style={{ fontSize: '1rem', marginTop: '0.4rem' }}>{sk.title}</h4>
                            <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', marginTop: '0.3rem' }}>{sk.caption}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <FigmaEmbed
                  embedUrl={buildFigmaDesignEmbedUrl(FIGMA_FILES.flow, '0-1')}
                  directUrl={buildFigmaDesignUrl(FIGMA_FILES.flow, '0-1')}
                  title="KOpilink — Kanvas Mid-Fi, Wireflow & Eksplorasi (Page 1)"
                  subtitle="Menampilkan transisi rancangan awal dari sketsa menuju layar digital di file KOpilink."
                  height={500}
                />
              )}
            </div>
          </div>
        </Reveal>

        {/* Artifact 3: User Flow & Wireflow (Live Figma File 1) */}
        <Reveal>
          <div className="artifact-block">
            <div className="artifact-heading">
              <div>
                <span className="card-eyebrow">Artefak 3 · Alur Pengguna (Live Figma)</span>
                <h3>User Flow &amp; Wireflow Lengkap (File KOpilink)</h3>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() =>
                  onOpenLightbox([
                    {
                      src: '/assets/artifacts/user-flow.png',
                      title: 'User Flow Lengkap Kopi Link (9 Alur Fitur)',
                      caption:
                        'Mencakup Autentikasi, Cari & Lihat Penjual, Rute & Check-in, Ulasan & Rating, Jadwal, Favorit & Notifikasi, Peringkat, Profil Pembeli, Kelola Lapak, dan Komunitas Penjual.',
                    },
                  ])
                }
              >
                <Expand size={15} /> Pratinjau Flowchart Resolusi Penuh
              </button>
            </div>

            <div className="card">
              <div className="tab-bar" aria-label="Pilih papan Flowchart atau Wireflow di Figma">
                {flowFigmaBoards.map((board) => (
                  <button
                    key={board.id}
                    type="button"
                    className={`tab-btn ${activeFlowBoard.id === board.id ? 'active' : ''}`}
                    onClick={() => setSelectedFlowBoardId(board.id)}
                  >
                    {board.label}
                  </button>
                ))}
              </div>

              <FigmaEmbed
                embedUrl={buildFigmaDesignEmbedUrl(activeFlowBoard.file, activeFlowBoard.nodeId)}
                directUrl={buildFigmaDesignUrl(activeFlowBoard.file, activeFlowBoard.nodeId)}
                title={activeFlowBoard.title}
                subtitle={activeFlowBoard.subtitle}
                height={500}
              />

              <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', marginTop: '1rem' }}>
                Flowchart dan Wireflow di file Figma <strong>KOpilink</strong> merinci jalur keputusan dari layar 01
                hingga 20 beserta penandaan cabang peran Pembeli dan Penjual.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Artifact 4: Information Architecture */}
        <Reveal>
          <div className="artifact-block">
            <div className="artifact-heading">
              <div>
                <span className="card-eyebrow">Artefak 4 · Struktur Navigasi</span>
                <h3>Information Architecture (20 Layar Inti → 34 Layar Lengkap)</h3>
              </div>
              <div className="tab-bar" style={{ marginBottom: 0 }}>
                <button
                  type="button"
                  className={`tab-btn ${iaView === 'diagram' ? 'active' : ''}`}
                  onClick={() => setIaView('diagram')}
                >
                  Diagram IA Lengkap
                </button>
                <button
                  type="button"
                  className={`tab-btn ${iaView === 'figma-page2' ? 'active' : ''}`}
                  onClick={() => setIaView('figma-page2')}
                >
                  <Layers size={15} /> Kanvas Page 2 Figma
                </button>
              </div>
            </div>

            <div className="card">
              {iaView === 'diagram' ? (
                <div>
                  <div
                    className="zoomable-frame"
                    onClick={() =>
                      onOpenLightbox([
                        {
                          src: '/assets/artifacts/information-architecture.png',
                          title: 'Information Architecture — Kopi Link',
                          caption:
                            'Garis sorotan karamel menandai Usulan Skenario Utama (01 → 02 → 06 → 08 → 09/10/11/15), sedangkan node putus-putus menandai layar sekunder di luar lingkup 20 layar.',
                        },
                      ])
                    }
                  >
                    <img
                      src="/assets/artifacts/information-architecture.png"
                      alt="Diagram Information Architecture Kopi Link"
                      loading="lazy"
                    />
                    <span className="zoom-hint">
                      <Expand size={14} /> Perbesar Diagram IA
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      marginTop: '1rem',
                    }}
                  >
                    <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', flex: '1 1 420px' }}>
                      Diagram IA memetakan pemisahan navigasi <strong>4 tab Pembeli</strong> dan{' '}
                      <strong>5 tab Penjual</strong> dari 20 layar inti, yang pada versi Figma terbaru sudah dilengkapi
                      seluruh layar sekunder dan fitur HMW menjadi <strong>34 layar hi-fi terhubung penuh</strong>.
                    </p>
                    <a
                      href={buildFigmaDesignUrl(FIGMA_FILES.uikit, '0-1')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      Cocokkan ke Kanvas Figma <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              ) : (
                <FigmaEmbed
                  embedUrl={buildFigmaDesignEmbedUrl(FIGMA_FILES.flow, '53-259')}
                  directUrl={buildFigmaDesignUrl(FIGMA_FILES.flow, '53-259')}
                  title="KOpilink — Page 2 Figma"
                  subtitle="Tautan langsung ke Page 2 pada file Figma KOpilink."
                  height={480}
                />
              )}
            </div>
          </div>
        </Reveal>

        {/* Artifact 5: UI Kit & Design System (Live Figma File 3) */}
        <Reveal>
          <div className="artifact-block">
            <div className="artifact-heading">
              <div>
                <span className="card-eyebrow">Artefak 5 · Sistem Desain (Live Figma)</span>
                <h3>UI Kit &amp; Design System (Mobile 440×956 · 34 Layar)</h3>
              </div>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() =>
                  onOpenLightbox([
                    {
                      src: '/assets/artifacts/ui-kit-latest.svg',
                      title: 'Kopi Link UI Kit Lengkap (SVG)',
                      caption:
                        'Koplink-Main 1 — warna, tipografi, logo, pin peta, ikon, dan komponen 440×956.',
                    },
                  ])
                }
              >
                <Expand size={15} /> Pratinjau SVG Lengkap
              </button>
            </div>

            <div className="card">
              <div className="grid-2" style={{ gap: '1.5rem', marginBottom: '1.75rem' }}>
                <div>
                  <h4 style={{ fontSize: '1.05rem', marginBottom: '0.85rem' }}>Palet Warna Utama &amp; Status</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    {[...ideateData.uiKitTokens.primaryColors, ...ideateData.uiKitTokens.secondaryColors].map((c) => (
                      <div
                        key={c.token}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '0.75rem',
                          background: 'var(--color-surface-sub)',
                          padding: '0.5rem 0.75rem',
                          borderRadius: '10px',
                          border: '1px solid var(--color-border-subtle)',
                          fontSize: '0.85rem',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                          <span
                            style={{
                              width: '22px',
                              height: '22px',
                              borderRadius: '6px',
                              background: c.hex,
                              border: '1px solid var(--color-border-strong)',
                              flexShrink: 0,
                            }}
                          />
                          <strong>{c.token}</strong>
                          <span style={{ color: 'var(--color-text-subtle)' }}>{c.hex}</span>
                        </div>
                        <span style={{ color: 'var(--color-text-muted)', textAlign: 'right' }}>{c.role}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 style={{ fontSize: '1.05rem', marginBottom: '0.85rem' }}>Skala Tipografi (Lato &amp; Roboto)</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    {ideateData.uiKitTokens.typography.map((t) => (
                      <div
                        key={t.style}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          background: 'var(--color-surface-sub)',
                          padding: '0.75rem 0.9rem',
                          borderRadius: '10px',
                          border: '1px solid var(--color-border-subtle)',
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontWeight: 800,
                              fontFamily: t.font.includes('Lato') ? 'var(--font-lato)' : 'var(--font-roboto)',
                            }}
                          >
                            {t.style}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--color-text-subtle)' }}>{t.font}</div>
                        </div>
                        <span className="badge badge-espresso">{t.spec}</span>
                      </div>
                    ))}
                  </div>

                  <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', marginTop: '1rem' }}>
                    Terhubung langsung ke frame <code>Koplink-Main 1</code> pada file Figma{' '}
                    <strong>UI-Kit-Design-Kopi-Link</strong> (Mobile 440×956 · 34 layar · 278 interaksi prototype).
                  </p>
                </div>
              </div>

              <div className="tab-bar" aria-label="Pilih tampilan UI Kit atau Kanvas 34 Layar di Figma">
                {uiKitFigmaBoards.map((board) => (
                  <button
                    key={board.id}
                    type="button"
                    className={`tab-btn ${activeUiKitBoard.id === board.id ? 'active' : ''}`}
                    onClick={() => setSelectedUiKitBoardId(board.id)}
                  >
                    {board.label}
                  </button>
                ))}
              </div>

              <FigmaEmbed
                embedUrl={buildFigmaDesignEmbedUrl(activeUiKitBoard.file, activeUiKitBoard.nodeId)}
                directUrl={buildFigmaDesignUrl(activeUiKitBoard.file, activeUiKitBoard.nodeId)}
                title={activeUiKitBoard.title}
                subtitle={activeUiKitBoard.subtitle}
                height={520}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
