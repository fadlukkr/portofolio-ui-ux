import { useState } from 'react';
import { BarChart3, CheckCircle2, Grid, Layers, Route, Table2, UserCheck } from 'lucide-react';
import FigmaEmbed from './FigmaEmbed';
import Reveal from './Reveal';
import { defineData, ideateData } from '../data/kopiLinkData';
import { buildFigmaDesignEmbedUrl, buildFigmaDesignUrl, defineFigmaBoards } from '../data/figmaLinks';

export default function DefineSection() {
  const [viewMode, setViewMode] = useState('figma');
  const [activeFigmaBoardId, setActiveFigmaBoardId] = useState(defineFigmaBoards[0].id);
  const [artifactTab, setArtifactTab] = useState('affinity');

  const activeBoard =
    defineFigmaBoards.find((b) => b.id === activeFigmaBoardId) || defineFigmaBoards[0];

  return (
    <section id="define" className="section section-tint">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">02 · Define</span>
            <h2 className="section-title">Define</h2>
            <p className="section-subtitle">
              Mengelompokkan temuan wawancara dan observasi menjadi Affinity Diagram, User Persona, User Journey Map,
              Competitive Analysis, dan Problem Statement langsung dari papan Figma Koplink.
            </p>
          </div>
        </Reveal>

        {/* Row 1: Problem Statement & How Might We */}
        <div className="grid-responsive" style={{ marginBottom: '2rem' }}>
          <Reveal>
            <div className="card" style={{ height: '100%' }}>
              <span className="card-eyebrow">Problem Statement</span>
              <div className="quote-block" style={{ marginBottom: '1.25rem', fontSize: '1rem', color: 'var(--color-text)' }}>
                “{defineData.problemStatement}”
              </div>
              <div style={{ fontSize: '0.86rem', fontWeight: 800, color: 'var(--color-text-muted)', marginBottom: '0.55rem' }}>
                6 Insight Utama Penyusun Problem Statement:
              </div>
              <ul style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {defineData.problemInsights.map((insight, idx) => (
                  <li key={idx}>{insight}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="card" style={{ height: '100%' }}>
              <span className="card-eyebrow">How Might We (HMW)</span>
              <p style={{ fontSize: '0.94rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
                Lima pertanyaan peluang solusi yang menjembatani fase Define ke Ideate:
              </p>
              <ol style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.94rem', color: 'var(--color-text)' }}>
                {ideateData.hmwGroups.map((hmw) => (
                  <li key={hmw.id}>
                    <strong>{hmw.label.split('·')[1]?.trim()}:</strong> {hmw.question}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        {/* Row 2: Live Figma Define Boards (Default) + Structured Summary Switch */}
        <Reveal>
          <div className="card" style={{ marginBottom: '2rem' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '1.25rem',
              }}
            >
              <div>
                <span className="card-eyebrow">Sintesis Data Define (Terhubung ke Figma)</span>
                <h3 style={{ fontSize: '1.35rem' }}>Papan Affinity, Persona, Journey Map &amp; Kompetitor</h3>
              </div>

              <div className="tab-bar" style={{ marginBottom: 0 }}>
                <button
                  type="button"
                  className={`tab-btn ${viewMode === 'figma' ? 'active' : ''}`}
                  onClick={() => setViewMode('figma')}
                >
                  <Layers size={15} /> Live Figma
                </button>
                <button
                  type="button"
                  className={`tab-btn ${viewMode === 'summary' ? 'active' : ''}`}
                  onClick={() => setViewMode('summary')}
                >
                  <Table2 size={15} /> Ringkasan Tabel Anonim
                </button>
              </div>
            </div>

            {viewMode === 'figma' ? (
              <div>
                <div className="tab-bar" aria-label="Pilih artefak Define di Figma">
                  {defineFigmaBoards.map((board) => (
                    <button
                      key={board.id}
                      type="button"
                      className={`tab-btn ${activeBoard.id === board.id ? 'active' : ''}`}
                      onClick={() => setActiveFigmaBoardId(board.id)}
                    >
                      {board.label}
                    </button>
                  ))}
                </div>

                <FigmaEmbed
                  embedUrl={buildFigmaDesignEmbedUrl(activeBoard.file, activeBoard.nodeId)}
                  directUrl={buildFigmaDesignUrl(activeBoard.file, activeBoard.nodeId)}
                  title={activeBoard.title}
                  subtitle={activeBoard.subtitle}
                  height={520}
                />
              </div>
            ) : (
              <div>
                <div className="tab-bar">
                  <button
                    type="button"
                    className={`tab-btn ${artifactTab === 'affinity' ? 'active' : ''}`}
                    onClick={() => setArtifactTab('affinity')}
                  >
                    <Grid size={15} /> Affinity Diagram (5)
                  </button>
                  <button
                    type="button"
                    className={`tab-btn ${artifactTab === 'persona' ? 'active' : ''}`}
                    onClick={() => setArtifactTab('persona')}
                  >
                    <UserCheck size={15} /> User Persona (4)
                  </button>
                  <button
                    type="button"
                    className={`tab-btn ${artifactTab === 'journey' ? 'active' : ''}`}
                    onClick={() => setArtifactTab('journey')}
                  >
                    <Route size={15} /> Journey Map
                  </button>
                  <button
                    type="button"
                    className={`tab-btn ${artifactTab === 'competitive' ? 'active' : ''}`}
                    onClick={() => setArtifactTab('competitive')}
                  >
                    <BarChart3 size={15} /> Competitive Analysis
                  </button>
                </div>

                {artifactTab === 'affinity' && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem' }}>
                    {defineData.affinityCategories.map((cat) => (
                      <div
                        key={cat.title}
                        style={{
                          background: 'var(--color-surface-sub)',
                          borderRadius: '14px',
                          padding: '1rem',
                          border: '1px solid var(--color-border)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.65rem',
                        }}
                      >
                        <h4 style={{ fontSize: '0.96rem', color: cat.tag }}>{cat.title}</h4>
                        {cat.notes.map((note, idx) => (
                          <div
                            key={idx}
                            style={{
                              background: cat.color,
                              borderLeft: `3px solid ${cat.border}`,
                              borderRadius: '10px',
                              padding: '0.65rem 0.75rem',
                              fontSize: '0.84rem',
                              color: '#2A180B',
                            }}
                          >
                            <div>{note.text}</div>
                            <span
                              style={{
                                display: 'inline-block',
                                marginTop: '0.3rem',
                                fontWeight: 800,
                                fontSize: '0.72rem',
                                color: cat.tag,
                              }}
                            >
                              {note.source}
                            </span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}

                {artifactTab === 'persona' && (
                  <div className="grid-2" style={{ gap: '1.25rem' }}>
                    {defineData.personas.map((persona) => (
                      <div
                        key={persona.code}
                        style={{
                          background: 'var(--color-surface-sub)',
                          border: '1px solid var(--color-border)',
                          borderRadius: '16px',
                          padding: '1.35rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.7rem',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                          <div>
                            <span className="badge badge-espresso">{persona.code}</span>
                            <h4 style={{ fontSize: '1.15rem', marginTop: '0.4rem' }}>{persona.shop}</h4>
                            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>
                              {persona.role} · {persona.location}
                            </div>
                          </div>
                        </div>
                        <p style={{ fontSize: '0.89rem', color: 'var(--color-text-muted)' }}>{persona.bio}</p>
                        <div className="grid-2" style={{ gap: '0.85rem' }}>
                          <div>
                            <strong style={{ fontSize: '0.82rem', color: 'var(--color-positive)' }}>Goals</strong>
                            <ul style={{ fontSize: '0.84rem', color: 'var(--color-text)', marginTop: '0.25rem' }}>
                              {persona.goals.map((g, i) => (
                                <li key={i}>{g}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <strong style={{ fontSize: '0.82rem', color: 'var(--color-negative)' }}>Challenges</strong>
                            <ul style={{ fontSize: '0.84rem', color: 'var(--color-text)', marginTop: '0.25rem' }}>
                              {persona.challenges.map((c, i) => (
                                <li key={i}>{c}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <div
                          style={{
                            fontSize: '0.84rem',
                            background: 'var(--color-surface-elevated)',
                            padding: '0.65rem 0.85rem',
                            borderRadius: '10px',
                            border: '1px solid var(--color-border-subtle)',
                          }}
                        >
                          <strong>Varian Menu:</strong>{' '}
                          <span style={{ color: 'var(--color-text-muted)' }}>{persona.products}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {artifactTab === 'journey' && (
                  <div className="table-scroll">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Tahap</th>
                          <th>Aktivitas Penjual</th>
                          <th>Emosi</th>
                          <th>Pain Point</th>
                          <th>Peluang Solusi Kopi Link</th>
                        </tr>
                      </thead>
                      <tbody>
                        {defineData.journeyStages.map((st) => (
                          <tr key={st.stage}>
                            <td style={{ fontWeight: 800, color: 'var(--color-accent-text)', whiteSpace: 'nowrap' }}>{st.stage}</td>
                            <td>{st.activity}</td>
                            <td style={{ color: 'var(--color-text-muted)' }}>{st.emotion}</td>
                            <td style={{ color: 'var(--color-negative)' }}>{st.painPoint}</td>
                            <td style={{ color: 'var(--color-positive)', fontWeight: 600 }}>{st.opportunity}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {artifactTab === 'competitive' && (
                  <div>
                    <div className="table-scroll">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Aspek</th>
                            {defineData.competitiveAnalysis.competitors.map((comp) => (
                              <th key={comp}>{comp}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {defineData.competitiveAnalysis.rows.map((row) => (
                            <tr key={row.criterion}>
                              <td style={{ fontWeight: 800, color: 'var(--color-accent-text)' }}>{row.criterion}</td>
                              {row.values.map((val, i) => (
                                <td
                                  key={i}
                                  style={
                                    i === 3
                                      ? { background: 'var(--color-highlight-cell-bg)', fontWeight: 600, color: 'var(--color-text)' }
                                      : { color: 'var(--color-text-muted)' }
                                  }
                                >
                                  {val}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p style={{ fontSize: '0.84rem', color: 'var(--color-text-subtle)', marginTop: '0.85rem' }}>
                      {defineData.competitiveAnalysis.note}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </Reveal>

        {/* Row 3: Full-width Prioritas Masalah */}
        <Reveal>
          <div className="card">
            <span className="card-eyebrow">Prioritas Masalah</span>
            <p style={{ fontSize: '0.98rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
              Prioritas diarahkan pada fitur berdampak tertinggi (Highest Impact) yang langsung menjawab kendala lokasi berpindah
              dan katalog menu sebelum memperluasnya menjadi 34 layar prototipe lengkap.
            </p>
            <div style={{ fontWeight: 800, marginBottom: '0.75rem', fontSize: '1rem' }}>Top Priorities:</div>
            <div className="grid-3">
              {defineData.priorities.map((pr) => (
                <div
                  key={pr.title}
                  style={{
                    background: 'var(--color-surface-sub)',
                    borderRadius: '14px',
                    padding: '1.1rem',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 800, marginBottom: '0.4rem' }}>
                    <CheckCircle2 size={17} color="var(--color-positive)" />
                    <span>{pr.title}</span>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>{pr.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
