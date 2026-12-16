import { CheckCircle2, ClipboardCheck, Sparkles, Wrench } from 'lucide-react';
import Reveal from './Reveal';
import { testingData } from '../data/kopiLinkData';

export default function TestSection() {
  return (
    <section id="test" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">05 · Test &amp; Evaluasi</span>
            <h2 className="section-title">Test &amp; Evaluasi</h2>
            <p className="section-subtitle">
              Audit kualitas lintas 34 layar, 278 interaksi prototype &amp; UI Kit sebelum uji lapangan, disertai 5 skenario
              tugas Usability Testing untuk memvalidasi alur Pembeli dan Penjual secara objektif.
            </p>
          </div>
        </Reveal>

        {/* Row 1: Metode Evaluasi + Tabel 5 Skenario Tugas UT */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginBottom: '2rem',
          }}
        >
          <Reveal>
            <div className="card" style={{ height: '100%' }}>
              <span className="card-eyebrow">
                <ClipboardCheck size={15} /> Protokol Pengujian & Audit
              </span>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '1.1rem' }}>Metode Evaluasi</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
                {testingData.methods.map((m) => (
                  <li key={m.label}>
                    <strong>{m.label}:</strong> <span style={{ color: '#5C534D' }}>{m.value}</span>
                  </li>
                ))}
              </ul>

              <div
                style={{
                  marginTop: '1.4rem',
                  background: '#FFF6DD',
                  border: '1px solid #FDE8B0',
                  borderRadius: '14px',
                  padding: '0.9rem 1rem',
                  fontSize: '0.86rem',
                  color: '#503608',
                }}
              >
                <strong>Catatan Transparansi:</strong> Sesuai hasil audit dokumen proyek, skor SUS dan foto sesi uji
                lapangan belum diisi hingga pengujian pengguna akhir dilaksanakan—sehingga bagian ini menyajikan
                skenario uji asli dan perbaikan audit Figma yang benar-benar telah dijalankan.
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="card" style={{ height: '100%' }}>
              <span className="card-eyebrow">Skenario Pengujian 5 Task</span>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>Matriks Tugas Usability Testing</h3>
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Task</th>
                      <th>Alur Layar</th>
                      <th>Kriteria Keberhasilan</th>
                      <th>Status Audit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {testingData.taskScenarios.map((row) => (
                      <tr key={row.id}>
                        <td>
                          <strong>{row.id}</strong> ({row.role})
                          <div style={{ fontSize: '0.85rem', color: '#5C534D', marginTop: '0.2rem' }}>{row.task}</div>
                        </td>
                        <td style={{ whiteSpace: 'nowrap', fontWeight: 700, color: '#8A5530' }}>{row.route}</td>
                        <td style={{ fontSize: '0.86rem', color: '#5C534D' }}>{row.successMetric}</td>
                        <td>
                          <span className="badge badge-open">
                            <CheckCircle2 size={13} /> {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Row 2: Temuan Audit + Hasil & Perbaikan (Before vs After) */}
        <div className="grid-responsive" style={{ marginBottom: '2rem' }}>
          <Reveal>
            <div className="card" style={{ height: '100%' }}>
              <span className="card-eyebrow">Evaluasi Desain & Privasi</span>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '1.15rem' }}>Q&A Temuan Audit</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {testingData.auditFindings.map((item) => (
                  <div key={item.question}>
                    <div style={{ fontWeight: 800, marginBottom: '0.45rem', color: '#2A180B' }}>{item.question}</div>
                    <div className="quote-block" style={{ fontStyle: 'normal' }}>
                      {item.answer}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="card" style={{ height: '100%' }}>
              <span className="card-eyebrow">
                <Wrench size={15} /> Hasil & Perbaikan (Before vs After)
              </span>
              <h3 style={{ fontSize: '1.35rem', marginBottom: '1.15rem' }}>Iterasi UI Kit & 34 Layar</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {testingData.beforeAfterImprovements.map((imp) => (
                  <div
                    key={imp.title}
                    style={{
                      background: '#FAF7F4',
                      border: '1px solid #DDD6CF',
                      borderRadius: '14px',
                      padding: '1rem',
                    }}
                  >
                    <strong style={{ display: 'block', fontSize: '0.94rem', marginBottom: '0.55rem' }}>
                      {imp.title}
                    </strong>
                    <p style={{ fontSize: '0.86rem', color: '#B93A2B', marginBottom: '0.35rem' }}>
                      <strong>Before:</strong> {imp.before}
                    </p>
                    <p style={{ fontSize: '0.86rem', color: '#2E7D4F' }}>
                      <strong>After:</strong> {imp.after}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Row 3: Kesimpulan & Refleksi (Changed Design Decision) */}
        <Reveal>
          <div
            className="card"
            style={{
              background: '#E3F2E8',
              border: '1px solid #B7DFC5',
            }}
          >
            <span className="card-eyebrow" style={{ color: '#2E7D4F' }}>
              <Sparkles size={15} /> Kesimpulan & Refleksi Akhir
            </span>
            <h3 style={{ fontSize: '1.5rem', color: '#1F5C38', marginBottom: '0.85rem' }}>
              Ringkasan Hasil Rancangan & Keputusan yang Berubah
            </h3>
            <p style={{ color: '#244A34', marginBottom: '1.25rem', fontSize: '1rem' }}>
              {testingData.conclusion.summary}
            </p>

            <div className="grid-2" style={{ gap: '1.25rem' }}>
              <div
                style={{
                  background: 'rgba(255,255,255,0.82)',
                  borderRadius: '14px',
                  padding: '1.15rem',
                  border: '1px solid #C5E4D0',
                }}
              >
                <strong style={{ color: '#1F5C38', display: 'block', marginBottom: '0.5rem' }}>
                  {testingData.conclusion.changedDecision.title}
                </strong>
                <p style={{ fontSize: '0.88rem', color: '#B93A2B', marginBottom: '0.4rem' }}>
                  <strong>Sebelum:</strong> {testingData.conclusion.changedDecision.before}
                </p>
                <p style={{ fontSize: '0.88rem', color: '#2E7D4F' }}>
                  <strong>Sesudah:</strong> {testingData.conclusion.changedDecision.after}
                </p>
              </div>

              <div
                style={{
                  background: 'rgba(255,255,255,0.82)',
                  borderRadius: '14px',
                  padding: '1.15rem',
                  border: '1px solid #C5E4D0',
                }}
              >
                <strong style={{ color: '#1F5C38', display: 'block', marginBottom: '0.5rem' }}>
                  Rencana Pengembangan Selanjutnya
                </strong>
                <ul style={{ fontSize: '0.88rem', color: '#244A34', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {testingData.conclusion.nextSteps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
