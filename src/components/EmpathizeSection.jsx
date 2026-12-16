import { useState } from 'react';
import { Check, ClipboardList, Layers, MessageSquareQuote, Minus, Table2, Users } from 'lucide-react';
import FigmaEmbed from './FigmaEmbed';
import Reveal from './Reveal';
import { empathizeData } from '../data/kopiLinkData';
import { buildFigmaDesignEmbedUrl, buildFigmaDesignUrl, empathizeFigmaBoards } from '../data/figmaLinks';

export default function EmpathizeSection() {
  const [viewMode, setViewMode] = useState('figma');
  const [activeBoardId, setActiveBoardId] = useState(empathizeFigmaBoards[0].id);
  const [summaryTab, setSummaryTab] = useState('respondents');

  const activeBoard =
    empathizeFigmaBoards.find((b) => b.id === activeBoardId) || empathizeFigmaBoards[0];

  return (
    <section id="empathize" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">01 · Empathize</span>
            <h2 className="section-title">Empathize</h2>
            <p className="section-subtitle">
              Memahami keseharian empat pemilik dan penjaga usaha kopi keliling di Kota Madiun melalui papan wawancara
              dan observasi lapangan yang terhubung langsung ke Figma, disertai ringkasan data terstruktur.
            </p>
          </div>
        </Reveal>

        {/* Centerpiece Card: Live Figma Research Boards + Anonymized Summary Toggle */}
        <Reveal>
          <div className="card" style={{ marginBottom: '2.5rem' }}>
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
                <span className="card-eyebrow">
                  <ClipboardList size={15} /> Papan Riset Lapangan (Live Figma)
                </span>
                <h3 style={{ fontSize: '1.35rem' }}>Rekap Wawancara &amp; Observasi 4 Usaha Kopi</h3>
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
                  <Table2 size={15} /> Ringkasan &amp; Matriks Anonim
                </button>
              </div>
            </div>

            {viewMode === 'figma' ? (
              <div>
                <div className="tab-bar" aria-label="Pilih papan wawancara atau observasi di Figma">
                  {empathizeFigmaBoards.map((board) => (
                    <button
                      key={board.id}
                      type="button"
                      className={`tab-btn ${activeBoard.id === board.id ? 'active' : ''}`}
                      onClick={() => setActiveBoardId(board.id)}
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
                    className={`tab-btn ${summaryTab === 'respondents' ? 'active' : ''}`}
                    onClick={() => setSummaryTab('respondents')}
                  >
                    <Users size={15} /> 4 Narasumber (Kode Anonim)
                  </button>
                  <button
                    type="button"
                    className={`tab-btn ${summaryTab === 'matrix' ? 'active' : ''}`}
                    onClick={() => setSummaryTab('matrix')}
                  >
                    <Table2 size={15} /> Matriks Lintas Narasumber
                  </button>
                </div>

                {summaryTab === 'respondents' ? (
                  <div className="grid-2" style={{ gap: '1.25rem' }}>
                    {empathizeData.respondents.map((item) => (
                      <div
                        key={item.code}
                        style={{
                          background: 'var(--color-surface-sub)',
                          border: '1px solid var(--color-border)',
                          borderRadius: '16px',
                          padding: '1.35rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.75rem',
                        }}
                      >
                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem' }}>
                          <div>
                            <span className="badge badge-espresso">{item.code}</span>
                            <h4 style={{ fontSize: '1.15rem', marginTop: '0.45rem' }}>{item.shop}</h4>
                          </div>
                          <span className="badge badge-caramel">{item.hours}</span>
                        </div>

                        <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>
                          <strong>Profil:</strong> {item.profile}
                          <br />
                          <strong>Lokasi:</strong> {item.location}
                        </p>

                        <ul style={{ fontSize: '0.9rem', color: 'var(--color-text)', lineHeight: 1.55 }}>
                          {item.findings.map((f, idx) => (
                            <li key={idx} style={{ marginBottom: '0.25rem' }}>
                              {f}
                            </li>
                          ))}
                        </ul>

                        <div className="quote-block" style={{ marginTop: 'auto' }}>
                          <MessageSquareQuote
                            size={14}
                            style={{ display: 'inline', marginRight: '0.35rem', color: 'var(--color-accent-text)' }}
                          />
                          {item.quote}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div>
                    <div className="table-scroll">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Aspek Temuan Lapangan</th>
                            <th style={{ textAlign: 'center' }}>N1 (More)</th>
                            <th style={{ textAlign: 'center' }}>N2 (Teman)</th>
                            <th style={{ textAlign: 'center' }}>N3 (Saujana)</th>
                            <th style={{ textAlign: 'center' }}>N4 (Aruna)</th>
                            <th>Pola Utama</th>
                          </tr>
                        </thead>
                        <tbody>
                          {empathizeData.crossMatrix.map((row) => (
                            <tr key={row.aspect}>
                              <td style={{ fontWeight: 600 }}>{row.aspect}</td>
                              {[row.n1, row.n2, row.n3, row.n4].map((flag, i) => (
                                <td key={i} style={{ textAlign: 'center' }}>
                                  {flag ? (
                                    <span className="badge badge-open" aria-label="Ya">
                                      <Check size={14} />
                                    </span>
                                  ) : (
                                    <span style={{ color: 'var(--color-text-subtle)' }} aria-label="Tidak">
                                      <Minus size={14} />
                                    </span>
                                  )}
                                </td>
                              ))}
                              <td style={{ color: 'var(--color-text-muted)' }}>{row.pattern}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p style={{ fontSize: '0.84rem', color: 'var(--color-text-subtle)', marginTop: '0.85rem' }}>
                      Catatan verifikasi sumber: Narasumber 2 (Teman Coffee) belum menyebut penggunaan QRIS dalam catatan
                      wawancara.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </Reveal>

        {/* Gonceng-style 2-column Methodology & Key Interview Insights */}
        <div className="grid-responsive">
          <Reveal>
            <div className="card" style={{ height: '100%' }}>
              <span className="card-eyebrow">Metodologi Riset</span>
              <h3 style={{ fontSize: '1.45rem', marginBottom: '1.25rem' }}>
                Pendekatan Kualitatif Lapangan
              </h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {empathizeData.methodology.map((item) => (
                  <li key={item.title} style={{ color: 'var(--color-text)' }}>
                    <strong>{item.title}:</strong>{' '}
                    <span style={{ color: 'var(--color-text-muted)' }}>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="card" style={{ height: '100%' }}>
              <span className="card-eyebrow">Key Interview Insights</span>
              <h3 style={{ fontSize: '1.45rem', marginBottom: '1.25rem' }}>
                6 Temuan Utama Menuju Fase Define
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                {empathizeData.keyInsights.map((ins) => (
                  <div key={ins.label}>
                    <div style={{ fontWeight: 800, color: 'var(--color-accent-text)', fontSize: '0.95rem' }}>{ins.label}</div>
                    <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)' }}>{ins.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
