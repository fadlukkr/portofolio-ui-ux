import {
  Bell,
  Camera,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  HelpCircle,
  Info,
  Link2,
  Lock,
  Mail,
  Map as MapIcon,
  MapPin,
  MessageSquare,
  Navigation,
  Plus,
  QrCode,
  Search,
  Send,
  Share2,
  Star,
  Store,
  User,
} from 'lucide-react';
import { CoffeeCupThumb, KopiPinLogo, MadiunMapCanvas } from './MobilePrototypeParts';

const qrisMatrix = [
  [1, 1, 1, 0, 1, 0, 1, 1, 1],
  [1, 0, 1, 1, 0, 1, 1, 0, 1],
  [1, 1, 1, 0, 1, 0, 1, 1, 1],
  [0, 1, 0, 1, 0, 1, 0, 1, 0],
  [1, 0, 1, 0, 2, 0, 1, 0, 1],
  [0, 1, 0, 1, 0, 1, 0, 1, 0],
  [1, 1, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 1, 1, 0, 0, 1, 1, 0],
  [1, 1, 1, 0, 1, 0, 1, 0, 1],
];

function QrisMatrixGraphic() {
  return (
    <svg width="112" height="112" viewBox="0 0 90 90" fill="none" aria-hidden="true">
      {qrisMatrix.map((row, r) =>
        row.map((cell, c) => {
          if (cell === 0) return null;
          if (cell === 2) {
            return (
              <rect
                key={`${r}-${c}`}
                x={c * 10 + 1}
                y={r * 10 + 1}
                width="8"
                height="8"
                rx="2"
                fill="#8A5530"
              />
            );
          }
          return (
            <rect
              key={`${r}-${c}`}
              x={c * 10 + 1}
              y={r * 10 + 1}
              width="8"
              height="8"
              rx="1.5"
              fill="#2A180B"
            />
          );
        }),
      )}
    </svg>
  );
}

function StatusPillBadge({ status }) {
  const cls =
    status === 'Buka' ? 'kl-pill-open' : status === 'Pindah' ? 'kl-pill-pindah' : 'kl-pill-tutup';
  return <span className={`kl-pill-status ${cls}`}>● {status}</span>;
}

export function renderExtraScreen(screenId, ctx) {
  const {
    go,
    notify,
    openVendorDetail,
    activeVendor,
    vendorsCatalog,
    reviews,
    checkInCount,
    menus,
    emailInput,
    setEmailInput,
    buyerName,
    setBuyerName,
    buyerUsername,
    setBuyerUsername,
    buyerEmail,
    setBuyerEmail,
    buyerArea,
    setBuyerArea,
    sellerArea,
    setSellerArea,
    sellerStatus,
    stallName,
    setStallName,
    stallBio,
    setStallBio,
    stallHours,
    setStallHours,
    acceptsQris,
    setAcceptsQris,
    acceptsCash,
    setAcceptsCash,
    allStallsQuery,
    setAllStallsQuery,
    allStallsChip,
    setAllStallsChip,
    discussionReplies,
    setDiscussionReplies,
    replyDraft,
    setReplyDraft,
    settingsState,
    setSettingsState,
    menuAvailable,
    setMenuAvailable,
  } = ctx;

  // 21: Lupa Password
  if (screenId === '21') {
    return (
      <div className="kl-scroll kl-scroll-no-nav" style={{ paddingTop: '8px' }}>
        <div style={{ marginBottom: '8px' }}>
          <button type="button" className="kl-icon-btn" aria-label="Kembali ke Login" onClick={() => go('02')}>
            <ChevronLeft size={18} />
          </button>
        </div>

        <KopiPinLogo size={46} />
        <h2 className="kl-title-lg" style={{ marginTop: '10px' }}>Lupa Password?</h2>
        <p className="kl-subtitle" style={{ marginTop: '4px', marginBottom: '12px' }}>
          Masukkan email akun Kopi Link kamu. Kami akan mengirimkan tautan untuk mengatur ulang kata sandi.
        </p>

        <div className="kl-role-grid">
          <button type="button" className="kl-role-tab" onClick={() => go('03')}>
            <strong>Penjual</strong>
            <span>punya lapak</span>
          </button>
          <button type="button" className="kl-role-tab active" onClick={() => go('02')}>
            <strong>Pembeli</strong>
            <span>cari kopi</span>
          </button>
        </div>

        <div className="kl-field-group">
          <label className="kl-label" htmlFor="kl-forgot-email">Email terdaftar</label>
          <div className="kl-input-box">
            <Mail size={15} color="#7D746D" />
            <input
              id="kl-forgot-email"
              type="email"
              value={emailInput || 'nama@email.com'}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="nama@email.com"
            />
          </div>
        </div>

        <div className="kl-note-box" style={{ margin: '10px 0 14px' }}>
          <Info size={14} color="#78510C" style={{ flexShrink: 0, marginTop: '1px' }} />
          <span>Tautan reset berlaku selama 15 menit. Periksa folder Spam bila email belum masuk.</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button
            type="button"
            className="kl-btn kl-btn-primary"
            onClick={() => go('02', 'Tautan reset kata sandi dikirim ke email terdaftar!')}
          >
            Kirim Tautan Reset
          </button>
          <button type="button" className="kl-btn kl-btn-outline" onClick={() => go('02')}>
            Kembali ke Login
          </button>
        </div>

        <p style={{ textAlign: 'center', fontSize: '11.5px', color: '#5C534D', marginTop: '28px' }}>
          Ingat password kamu?{' '}
          <button type="button" className="kl-link-sm" onClick={() => go('02')}>
            Masuk sekarang
          </button>
        </p>
      </div>
    );
  }

  // 22: Edit Profil Pembeli
  if (screenId === '22') {
    const initialChar = (buyerName.trim()[0] || 'S').toUpperCase();
    return (
      <div className="kl-scroll">
        <div className="kl-topbar">
          <div className="kl-topbar-left">
            <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('14')}>
              <ChevronLeft size={18} />
            </button>
            <h2 className="kl-title-md">Edit Profil</h2>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '12px' }}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <div
              style={{
                width: '62px',
                height: '62px',
                borderRadius: '50%',
                background: '#E3D0BE',
                color: '#58341B',
                fontWeight: 900,
                fontSize: '24px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {initialChar}
            </div>
            <button
              type="button"
              aria-label="Ubah foto profil"
              onClick={() => notify('Pilih foto galeri untuk avatar profil.')}
              style={{
                position: 'absolute',
                right: '-2px',
                bottom: '-2px',
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                border: '2px solid #FAF7F4',
                background: '#8A5530',
                color: '#FFFFFF',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Camera size={11} />
            </button>
          </div>
          <div>
            <button
              type="button"
              className="kl-link-sm"
              style={{ marginTop: '6px' }}
              onClick={() => notify('Pilih foto galeri untuk avatar profil.')}
            >
              Ubah foto profil
            </button>
          </div>
        </div>

        <div className="kl-field-group">
          <label className="kl-label" htmlFor="kl-ep-name">Nama lengkap</label>
          <div className="kl-input-box">
            <User size={14} color="#7D746D" />
            <input id="kl-ep-name" type="text" value={buyerName} onChange={(e) => setBuyerName(e.target.value)} />
          </div>
        </div>

        <div className="kl-field-group">
          <label className="kl-label" htmlFor="kl-ep-user">Username</label>
          <div className="kl-input-box">
            <span style={{ color: '#7D746D', fontSize: '12px', fontWeight: 700 }}>@</span>
            <input id="kl-ep-user" type="text" value={buyerUsername} onChange={(e) => setBuyerUsername(e.target.value)} />
          </div>
        </div>

        <div className="kl-field-group">
          <label className="kl-label" htmlFor="kl-ep-email">Email</label>
          <div className="kl-input-box">
            <Mail size={14} color="#7D746D" />
            <input id="kl-ep-email" type="email" value={buyerEmail} onChange={(e) => setBuyerEmail(e.target.value)} />
          </div>
        </div>

        <div className="kl-field-group">
          <label className="kl-label" htmlFor="kl-ep-area">Area favorit di Madiun</label>
          <div className="kl-input-box">
            <MapPin size={14} color="#7D746D" />
            <input id="kl-ep-area" type="text" value={buyerArea} onChange={(e) => setBuyerArea(e.target.value)} />
          </div>
        </div>

        <div style={{ background: '#F3ECE4', borderRadius: '12px', padding: '9px 10px', display: 'flex', gap: '8px', alignItems: 'flex-start', fontSize: '11px', color: '#5C534D', margin: '10px 0 12px' }}>
          <Info size={14} color="#8A5530" style={{ flexShrink: 0, marginTop: '1px' }} />
          <span>Area favorit membantu memprioritaskan rekomendasi lapak kopi terdekat dari aktivitasmu.</span>
        </div>

        <button
          type="button"
          className="kl-btn kl-btn-primary"
          onClick={() => go('14', `Profil ${buyerName || 'Pembeli'} berhasil diperbarui!`)}
        >
          Simpan Perubahan
        </button>
      </div>
    );
  }

  // 23: Riwayat Ulasan
  if (screenId === '23') {
    const totalReviewsStat = 12 + Math.max(0, reviews.length - 2);
    const items = [
      {
        id: 'more',
        vendor: 'More Coffee',
        time: '2 hari lalu',
        stars: 5,
        text: 'Es kopi arennya creamy, harganya ramah dan penjualnya cepat melayani.',
        area: 'Alun-alun',
      },
      {
        id: 'aruna',
        vendor: 'Aruna Coffee',
        time: '1 minggu lalu',
        stars: 5,
        text: 'Americano pas tidak terlalu asam, enak diminum sore dekat Taman Kota.',
        area: 'Taman Kota',
      },
      {
        id: 'teman',
        vendor: 'Teman Coffee',
        time: '2 minggu lalu',
        stars: 4,
        text: 'Matcha seriesnya segar, catatan lokasi di aplikasi sangat akurat.',
        area: 'Jl. Serayu',
      },
    ];

    return (
      <div className="kl-scroll">
        <div className="kl-topbar">
          <div className="kl-topbar-left">
            <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('14')}>
              <ChevronLeft size={18} />
            </button>
            <h2 className="kl-title-md">Riwayat Ulasan</h2>
          </div>
        </div>

        <div style={{ background: '#F3ECE4', borderRadius: '14px', padding: '11px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <div>
            <div style={{ fontSize: '20px', fontWeight: 900, color: '#58341B', lineHeight: 1.1 }}>{totalReviewsStat}</div>
            <div style={{ fontSize: '11px', color: '#5C534D' }}>Total ulasan ditulis</div>
          </div>
          <span style={{ background: '#FFF6DD', border: '1px solid #FDE8B0', borderRadius: '999px', padding: '5px 10px', fontSize: '11px', fontWeight: 800, color: '#78510C', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Star size={12} fill="#E8A92A" color="#E8A92A" /> Rata-rata 4,8
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '12px' }}>
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              className="kl-card kl-card-click"
              onClick={() => openVendorDetail(item.id)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3px' }}>
                <strong style={{ fontSize: '13px', color: '#2A180B' }}>{item.vendor}</strong>
                <span style={{ fontSize: '10px', color: '#7D746D' }}>{item.time}</span>
              </div>
              <div style={{ display: 'flex', gap: '2px', marginBottom: '5px' }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={11} fill={s <= item.stars ? '#E8A92A' : 'none'} color="#E8A92A" />
                ))}
              </div>
              <p style={{ fontSize: '11px', color: '#3F2412', marginBottom: '8px' }}>{item.text}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ background: '#F3ECE4', color: '#58341B', borderRadius: '999px', padding: '3px 10px', fontSize: '10px', fontWeight: 700 }}>
                  {item.area}
                </span>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#8A5530', display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
                  Lihat lapak <ChevronRight size={13} />
                </span>
              </div>
            </button>
          ))}
        </div>

        <button type="button" className="kl-btn kl-btn-primary" onClick={() => go('09')}>
          Tulis Ulasan Baru
        </button>
      </div>
    );
  }

  // 24: Riwayat Check-in
  if (screenId === '24') {
    const checkInTotal = 9 + Math.max(0, checkInCount - 10);
    const historyRows = [
      {
        id: 'more',
        vendor: 'More Coffee',
        status: 'Masih di lokasi',
        isOpen: true,
        meta: 'Alun-alun Madiun · Hari ini, 16.20',
        note: 'Antrean pendek, stok es kopi aren tersedia.',
      },
      {
        id: 'aruna',
        vendor: 'Aruna Coffee',
        status: 'Masih di lokasi',
        isOpen: true,
        meta: 'Taman Kota · Kemarin, 17.05',
        note: 'Buka di sisi utara taman, pembayaran QRIS lancar.',
      },
      {
        id: 'teman',
        vendor: 'Teman Coffee',
        status: 'Pindah titik',
        isOpen: false,
        meta: 'Jl. Serayu · 3 hari lalu',
        note: 'Bergeser 100 m mendekati gerbang selatan.',
      },
    ];

    return (
      <div className="kl-scroll">
        <div className="kl-topbar">
          <div className="kl-topbar-left">
            <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('14')}>
              <ChevronLeft size={18} />
            </button>
            <h2 className="kl-title-md">Riwayat Check-in</h2>
          </div>
        </div>

        <div className="kl-note-box" style={{ padding: '11px', alignItems: 'center', marginBottom: '12px' }}>
          <span style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#E8A92A', color: '#2A180B', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <CheckCircle2 size={17} />
          </span>
          <div>
            <div style={{ fontWeight: 900, fontSize: '12.5px', color: '#2A180B' }}>{checkInTotal} Check-in Terverifikasi</div>
            <div style={{ fontSize: '10.5px', color: '#503608' }}>Membantu 40+ pembeli menemukan lapak aktif.</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '12px' }}>
          {historyRows.map((row) => (
            <button
              key={row.id}
              type="button"
              className="kl-card kl-card-click"
              onClick={() => openVendorDetail(row.id)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
                <strong style={{ fontSize: '13px', color: '#2A180B' }}>{row.vendor}</strong>
                <span className={`kl-pill-status ${row.isOpen ? 'kl-pill-open' : 'kl-pill-pindah'}`}>● {row.status}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10.5px', color: '#7D746D', marginBottom: '4px' }}>
                <MapPin size={11} /> {row.meta}
              </div>
              <p style={{ fontSize: '11px', color: '#3F2412', marginBottom: '7px' }}>{row.note}</p>
              <span style={{ fontSize: '11px', fontWeight: 700, color: '#8A5530', display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
                Buka detail lapak <ChevronRight size={13} />
              </span>
            </button>
          ))}
        </div>

        <button type="button" className="kl-btn kl-btn-caramel" onClick={() => go('15')}>
          <CheckCircle2 size={15} /> Check-in Lokasi Baru
        </button>
      </div>
    );
  }

  // 25: Ubah Lokasi Penjual
  if (screenId === '25') {
    const areas = ['Alun-alun', 'Taman Kota', 'Jl. Serayu', 'Kampus'];
    return (
      <div className="kl-scroll">
        <div className="kl-topbar">
          <div className="kl-topbar-left">
            <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('16')}>
              <ChevronLeft size={18} />
            </button>
            <h2 className="kl-title-md">Ubah Lokasi</h2>
          </div>
        </div>

        <div className="kl-input-box kl-search-pill" style={{ marginBottom: '10px' }}>
          <Search size={14} color="#7D746D" />
          <input type="text" placeholder="Cari titik mangkal di Madiun..." />
        </div>

        <div style={{ position: 'relative', marginBottom: '10px' }}>
          <MadiunMapCanvas
            height={145}
            showUserDot={false}
            pins={[{ id: 'aruna', name: stallName, status: 'terpilih', x: 50, y: 45 }]}
            selectedPinId="aruna"
          />
          <div style={{ position: 'absolute', top: '8px', left: '50%', transform: 'translateX(-50%)', background: '#FFFFFF', border: '1px solid #DDD6CF', borderRadius: '999px', padding: '3px 10px', fontSize: '10px', fontWeight: 700, whiteSpace: 'nowrap', boxShadow: '0 2px 8px rgba(42,24,11,0.12)' }}>
            Geser peta untuk atur pin
          </div>
          <button
            type="button"
            onClick={() => notify('Titik GPS terkini terdeteksi akurat (±10 m).')}
            style={{ position: 'absolute', right: '8px', bottom: '8px', background: '#FFFFFF', border: '1px solid #8A5530', borderRadius: '999px', padding: '4px 10px', fontSize: '10.5px', fontWeight: 700, color: '#8A5530', display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
          >
            <Navigation size={11} /> GPS saat ini
          </button>
        </div>

        <div className="kl-label" style={{ marginBottom: '6px' }}>Area populer</div>
        <div className="kl-chip-row" style={{ marginBottom: '12px' }}>
          {areas.map((area) => (
            <button
              key={area}
              type="button"
              className={`kl-chip ${sellerArea === area ? 'active' : ''}`}
              onClick={() => {
                setSellerArea(area);
                notify(`Titik dipilih: ${area} Kota Madiun`);
              }}
            >
              {area}
            </button>
          ))}
        </div>

        <div className="kl-card" style={{ marginBottom: '12px' }}>
          <div style={{ fontSize: '10px', fontWeight: 800, color: '#8A5530', letterSpacing: '0.05em' }}>TITIK TERPILIH</div>
          <div style={{ fontWeight: 900, fontSize: '13.5px', margin: '2px 0' }}>{sellerArea} Kota Madiun (Sisi Timur)</div>
          <div style={{ fontSize: '10.5px', color: '#5C534D' }}>Terlihat langsung oleh pembeli dalam radius 2 km.</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button
            type="button"
            className="kl-btn kl-btn-primary"
            onClick={() => go('16', `Lokasi mangkal lapak diperbarui ke ${sellerArea}!`)}
          >
            Simpan Lokasi Lapak
          </button>
          <button type="button" className="kl-btn kl-btn-outline" onClick={() => go('18')}>
            Atur Jadwal Mingguan
          </button>
        </div>
      </div>
    );
  }

  // 26: Edit Profil Lapak
  if (screenId === '26') {
    return (
      <div className="kl-scroll">
        <div className="kl-topbar">
          <div className="kl-topbar-left">
            <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('20')}>
              <ChevronLeft size={18} />
            </button>
            <h2 className="kl-title-md">Edit Profil Lapak</h2>
          </div>
        </div>

        <div
          style={{
            background: '#F7EEE6',
            border: '1.3px dashed #D9B391',
            borderRadius: '14px',
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            marginBottom: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
            <CoffeeCupThumb variant="caramel" size={38} radius={19} />
            <div>
              <div style={{ fontWeight: 900, fontSize: '12.5px' }}>{stallName}</div>
              <div style={{ fontSize: '10.5px', color: '#5C534D' }}>Ketuk untuk ganti foto gerobak</div>
            </div>
          </div>
          <button
            type="button"
            className="kl-btn kl-btn-outline kl-btn-sm"
            onClick={() => notify('Pratinjau foto gerobak siap diperbarui.')}
          >
            Ganti
          </button>
        </div>

        <div className="kl-field-group">
          <label className="kl-label" htmlFor="kl-st-name">Nama lapak</label>
          <div className="kl-input-box">
            <Store size={14} color="#7D746D" />
            <input id="kl-st-name" type="text" value={stallName} onChange={(e) => setStallName(e.target.value)} />
          </div>
        </div>

        <div className="kl-field-group">
          <label className="kl-label" htmlFor="kl-st-bio">Deskripsi singkat</label>
          <textarea
            id="kl-st-bio"
            className="kl-textarea"
            style={{ minHeight: '52px' }}
            value={stallBio}
            onChange={(e) => setStallBio(e.target.value)}
          />
        </div>

        <div className="kl-field-group">
          <label className="kl-label" htmlFor="kl-st-hours">Jam operasional utama</label>
          <div className="kl-input-box">
            <Clock size={14} color="#7D746D" />
            <input id="kl-st-hours" type="text" value={stallHours} onChange={(e) => setStallHours(e.target.value)} />
          </div>
        </div>

        <div className="kl-field-group">
          <span className="kl-label">Metode pembayaran diterima</span>
          <div className="kl-chip-row" style={{ alignItems: 'center' }}>
            <button
              type="button"
              className="kl-chip"
              style={{
                background: acceptsQris ? '#E3F2E8' : '#FFFFFF',
                borderColor: acceptsQris ? '#2E7D4F' : '#DDD6CF',
                color: acceptsQris ? '#2E7D4F' : '#5C534D',
              }}
              onClick={() => setAcceptsQris((p) => !p)}
            >
              <Check size={12} /> QRIS
            </button>
            <button
              type="button"
              className="kl-chip"
              style={{
                background: acceptsCash ? '#F7EEE6' : '#FFFFFF',
                borderColor: acceptsCash ? '#8A5530' : '#DDD6CF',
                color: acceptsCash ? '#8A5530' : '#5C534D',
              }}
              onClick={() => setAcceptsCash((p) => !p)}
            >
              <Check size={12} /> Tunai
            </button>
            <button type="button" className="kl-link-sm" style={{ marginLeft: 'auto' }} onClick={() => go('33')}>
              Kelola QRIS →
            </button>
          </div>
        </div>

        <button
          type="button"
          className="kl-note-box kl-card-click"
          style={{ alignItems: 'center', justifyContent: 'space-between', margin: '10px 0 12px' }}
          onClick={() => go('25')}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin size={15} color="#8A5530" />
            <span>
              <strong style={{ display: 'block', color: '#2A180B' }}>Titik utama: {sellerArea}</strong>
              <span style={{ fontSize: '10.5px', color: '#503608' }}>Ketuk untuk ubah koordinat peta</span>
            </span>
          </span>
          <span style={{ fontWeight: 800, color: '#8A5530', fontSize: '11.5px', whiteSpace: 'nowrap' }}>Ubah &gt;</span>
        </button>

        <button
          type="button"
          className="kl-btn kl-btn-primary"
          onClick={() => go('20', `Profil lapak ${stallName} berhasil disimpan!`)}
        >
          Simpan Profil Lapak
        </button>
      </div>
    );
  }

  // 27: Pencarian & Semua Lapak
  if (screenId === '27') {
    const chips = ['Semua', 'Terdekat', 'Buka', 'QRIS', '4,8+'];
    const filteredList = vendorsCatalog.filter((v) => {
      const q = allStallsQuery.trim().toLowerCase();
      const qOk =
        !q ||
        q === 'kopi madiun' ||
        v.name.toLowerCase().includes(q) ||
        v.area.toLowerCase().includes(q) ||
        v.payment.toLowerCase().includes(q);
      if (!qOk) return false;
      if (allStallsChip === 'Terdekat') return v.distNum <= 650;
      if (allStallsChip === 'Buka') return v.status === 'Buka';
      if (allStallsChip === 'QRIS') return v.payment === 'QRIS';
      if (allStallsChip === '4,8+') return parseFloat(v.rating.replace(',', '.')) >= 4.8;
      return true;
    });

    return (
      <div className="kl-scroll">
        <div className="kl-topbar">
          <div className="kl-topbar-left">
            <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('06')}>
              <ChevronLeft size={18} />
            </button>
            <h2 className="kl-title-md">Semua Lapak</h2>
          </div>
          <button type="button" className="kl-icon-btn" aria-label="Lihat di Peta" onClick={() => go('07')}>
            <MapIcon size={16} color="#8A5530" />
          </button>
        </div>

        <div className="kl-input-box kl-search-pill" style={{ borderColor: '#8A5530', marginBottom: '10px' }}>
          <Search size={14} color="#8A5530" />
          <input
            type="text"
            value={allStallsQuery}
            onChange={(e) => setAllStallsQuery(e.target.value)}
            placeholder="Cari nama lapak atau area..."
          />
          {allStallsQuery && (
            <button
              type="button"
              aria-label="Hapus pencarian"
              onClick={() => setAllStallsQuery('')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#7D746D', fontWeight: 700 }}
            >
              ×
            </button>
          )}
        </div>

        <div className="kl-chip-row" style={{ marginBottom: '8px' }}>
          {chips.map((c) => (
            <button
              key={c}
              type="button"
              className={`kl-chip ${allStallsChip === c ? 'active' : ''}`}
              style={{ padding: '4px 10px', fontSize: '10.5px' }}
              onClick={() => setAllStallsChip(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div style={{ fontSize: '11px', color: '#5C534D', marginBottom: '8px' }}>
          {filteredList.length} lapak kopi keliling ditemukan
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {filteredList.map((v) => (
            <button
              key={v.id}
              type="button"
              className="kl-card kl-card-click"
              onClick={() => openVendorDetail(v.id)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                  <CoffeeCupThumb variant={v.thumbVariant} size={38} radius={10} />
                  <div>
                    <div style={{ fontWeight: 900, fontSize: '13px', color: '#2A180B' }}>{v.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '10.5px', color: '#5C534D' }}>
                      <Star size={11} fill="#E8A92A" color="#E8A92A" />
                      <span>
                        {v.rating} · {v.distance} · {v.area}
                      </span>
                    </div>
                  </div>
                </div>
                <StatusPillBadge status={v.status} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '7px' }}>
                <span style={{ background: '#F3ECE4', color: '#58341B', borderRadius: '999px', padding: '2px 9px', fontSize: '10px', fontWeight: 700 }}>
                  {v.payment}
                </span>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#8A5530', display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
                  Lihat detail <ChevronRight size={13} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // 28: Info QRIS & Pembayaran
  if (screenId === '28') {
    return (
      <div className="kl-scroll">
        <div className="kl-topbar">
          <div className="kl-topbar-left">
            <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('08')}>
              <ChevronLeft size={18} />
            </button>
            <h2 className="kl-title-md">Pembayaran &amp; QRIS</h2>
          </div>
        </div>

        <div className="kl-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
            <CoffeeCupThumb variant={activeVendor.thumbVariant} size={36} radius={9} />
            <div>
              <div style={{ fontWeight: 900, fontSize: '13px' }}>{activeVendor.name}</div>
              <div style={{ fontSize: '10.5px', color: '#5C534D' }}>
                {activeVendor.area} · Buka sampai {activeVendor.closeHour}
              </div>
            </div>
          </div>
          <span className="kl-pill-status kl-pill-open">QRIS Aktif</span>
        </div>

        <div className="kl-card" style={{ padding: 0, overflow: 'hidden', marginBottom: '10px' }}>
          <div style={{ background: '#F7EEE6', padding: '7px 11px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10px' }}>
            <strong style={{ color: '#8A5530', letterSpacing: '0.04em' }}>QRIS STATIS LAPAK</strong>
            <span style={{ color: '#5C534D' }}>Bebas biaya admin</span>
          </div>
          <div style={{ padding: '14px', textAlign: 'center' }}>
            <div style={{ display: 'inline-block', padding: '10px', borderRadius: '14px', border: '1px solid #E5DDD5', background: '#FFFFFF' }}>
              <QrisMatrixGraphic />
            </div>
            <div style={{ fontWeight: 900, fontSize: '12.5px', marginTop: '8px' }}>
              {activeVendor.name.toUpperCase()} MADIUN
            </div>
            <div style={{ fontSize: '10px', color: '#7D746D' }}>NMID: ID1026000482192</div>
          </div>
        </div>

        <div className="kl-note-box" style={{ marginBottom: '10px' }}>
          <Info size={14} color="#78510C" style={{ flexShrink: 0, marginTop: '1px' }} />
          <span>
            <strong>Catatan tunai penjual:</strong> Mohon siapkan uang pas — tidak ada kembalian untuk uang 100rb.
          </span>
        </div>

        <div className="kl-chip-row" style={{ marginBottom: '12px' }}>
          <span className="kl-chip" style={{ background: '#E3F2E8', borderColor: '#2E7D4F', color: '#2E7D4F', cursor: 'default' }}>
            <Check size={12} /> QRIS Semua E-Wallet
          </span>
          <span className="kl-chip" style={{ background: '#F7EEE6', borderColor: '#8A5530', color: '#8A5530', cursor: 'default' }}>
            <Check size={12} /> Tunai Uang Pas
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button type="button" className="kl-btn kl-btn-primary" onClick={() => go('11')}>
            Lihat Rute ke Lapak
          </button>
          <button type="button" className="kl-btn kl-btn-outline" onClick={() => go('08')}>
            Kembali ke Daftar Menu
          </button>
        </div>
      </div>
    );
  }

  // 29: Diskusi Komunitas
  if (screenId === '29') {
    const sendReply = () => {
      const clean = replyDraft.trim();
      if (!clean) {
        notify('Tulis balasan terlebih dahulu.');
        return;
      }
      setDiscussionReplies((prev) => [
        ...prev,
        {
          id: `dr-${Date.now()}`,
          initials: 'AC',
          bg: '#E3F2E8',
          author: stallName,
          isSelf: true,
          time: 'Baru saja',
          text: clean,
        },
      ]);
      setReplyDraft('');
      notify('Balasan terkirim ke forum Mas Pur!');
    };

    return (
      <div className="kl-scroll">
        <div className="kl-topbar">
          <div className="kl-topbar-left">
            <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('19')}>
              <ChevronLeft size={18} />
            </button>
            <h2 className="kl-title-md">Diskusi</h2>
          </div>
        </div>

        <div className="kl-card" style={{ borderColor: '#8A5530', marginBottom: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#EFEAE5', fontWeight: 800, fontSize: '10.5px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                MP
              </span>
              <div>
                <div style={{ fontWeight: 800, fontSize: '12.5px' }}>Mas Pur</div>
                <div style={{ fontSize: '10px', color: '#7D746D' }}>kemarin</div>
              </div>
            </div>
            <span className="kl-pill-status kl-pill-pindah">Baterai &amp; Logistik</span>
          </div>
          <p style={{ fontSize: '11.5px', color: '#2A180B', marginBottom: '7px' }}>
            Ada yang tahu tempat isi baterai gerobak listrik dekat Taman Kota? Hari ini rencananya buka sampai malam.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '10.5px', fontWeight: 700, color: '#8A5530' }}>
            <MessageSquare size={12} /> {discussionReplies.length} balasan dari sesama penjual
          </div>
        </div>

        <div className="kl-label" style={{ marginBottom: '7px' }}>Balasan terbaru</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
          {discussionReplies.map((r) => (
            <div key={r.id} className="kl-card">
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <span style={{ width: '30px', height: '30px', borderRadius: '50%', background: r.bg, fontWeight: 800, fontSize: '10px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {r.initials}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <strong style={{ fontSize: '12px' }}>{r.author}</strong>
                      {r.isSelf && <span className="kl-pill-status kl-pill-open" style={{ padding: '1px 6px', fontSize: '9px' }}>Anda</span>}
                    </span>
                    <span style={{ fontSize: '9.5px', color: '#7D746D' }}>{r.time}</span>
                  </div>
                  <p style={{ fontSize: '11px', color: '#3F2412', marginTop: '3px' }}>{r.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className="kl-input-box kl-search-pill" style={{ flex: 1 }}>
            <input
              type="text"
              value={replyDraft}
              onChange={(e) => setReplyDraft(e.target.value)}
              placeholder="Tulis balasan untuk Mas Pur..."
            />
            <Camera size={14} color="#8A5530" style={{ flexShrink: 0 }} />
          </div>
          <button
            type="button"
            aria-label="Kirim balasan"
            onClick={sendReply}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              border: 'none',
              background: '#8A5530',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    );
  }

  // 30: Pengaturan Lapak
  if (screenId === '30') {
    const toggles = [
      { key: 'reviewNotif', title: 'Ulasan pembeli baru', sub: 'Kabar langsung saat ada rating masuk' },
      { key: 'batteryReminder', title: 'Pengingat baterai gerobak', sub: 'Ingatkan 1 jam sebelum jam buka' },
      { key: 'communityInfo', title: 'Info komunitas penjual', sub: 'Kabar stok & event Car Free Day' },
    ];

    const toggleKey = (k, label) => {
      setSettingsState((prev) => {
        const nextVal = !prev[k];
        notify(`${label}: ${nextVal ? 'Aktif' : 'Nonaktif'}`);
        return { ...prev, [k]: nextVal };
      });
    };

    return (
      <div className="kl-scroll">
        <div className="kl-topbar">
          <div className="kl-topbar-left">
            <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('20')}>
              <ChevronLeft size={18} />
            </button>
            <h2 className="kl-title-md">Pengaturan</h2>
          </div>
        </div>

        <div className="kl-label" style={{ marginBottom: '6px' }}>Notifikasi &amp; Operasional</div>
        <div className="kl-card" style={{ padding: 0, overflow: 'hidden', marginBottom: '10px' }}>
          {toggles.map((item, idx) => {
            const on = settingsState[item.key];
            return (
              <div
                key={item.key}
                style={{
                  padding: '9px 11px',
                  borderTop: idx === 0 ? 'none' : '1px solid #EFEAE5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                }}
              >
                <div>
                  <div style={{ fontWeight: 800, fontSize: '12px' }}>{item.title}</div>
                  <div style={{ fontSize: '10px', color: '#5C534D' }}>{item.sub}</div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  className="kl-switch"
                  style={{ background: on ? '#8A5530' : '#B3AAA2', flexShrink: 0 }}
                  onClick={() => toggleKey(item.key, item.title)}
                >
                  <span className="kl-switch-knob" style={{ transform: on ? 'translateX(18px)' : 'translateX(0)' }} />
                </button>
              </div>
            );
          })}
        </div>

        <div className="kl-note-box" style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: '12px', color: '#2A180B' }}>Mode Libur karena Cuaca</div>
            <div style={{ fontSize: '10px', color: '#503608' }}>Otomatis beri tahu pelanggan favorit saat hujan deras.</div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settingsState.weatherOff}
            className="kl-switch"
            style={{ background: settingsState.weatherOff ? '#8A5530' : '#D5CDC5', flexShrink: 0 }}
            onClick={() => toggleKey('weatherOff', 'Mode Libur Cuaca')}
          >
            <span className="kl-switch-knob" style={{ transform: settingsState.weatherOff ? 'translateX(18px)' : 'translateX(0)' }} />
          </button>
        </div>

        <div className="kl-label" style={{ marginBottom: '6px' }}>Akun &amp; Pembayaran</div>
        <div className="kl-card" style={{ padding: 0, overflow: 'hidden', marginBottom: '12px' }}>
          {[
            { icon: QrCode, label: 'Info QRIS & pembayaran lapak', action: () => go('33') },
            { icon: Lock, label: 'Ubah kata sandi akun', action: () => go('21') },
            { icon: HelpCircle, label: 'Pusat bantuan UMKM Kopi Link', action: () => go('19') },
          ].map((row, idx) => {
            const Icon = row.icon;
            return (
              <button
                key={row.label}
                type="button"
                onClick={row.action}
                style={{
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  borderTop: idx === 0 ? 'none' : '1px solid #EFEAE5',
                  padding: '10px 11px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  color: '#2A180B',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <Icon size={14} color="#8A5530" /> {row.label}
                </span>
                <ChevronRight size={14} color="#7D746D" />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="kl-btn kl-btn-primary"
          onClick={() => go('20', 'Pengaturan notifikasi & operasional lapak tersimpan!')}
        >
          Simpan Pengaturan
        </button>
      </div>
    );
  }

  // 31: Kelola Katalog Menu
  if (screenId === '31') {
    const newCount = menus.filter((m) => m.isNew).length;
    return (
      <div className="kl-scroll">
        <div className="kl-topbar">
          <div className="kl-topbar-left">
            <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('20')}>
              <ChevronLeft size={18} />
            </button>
            <h2 className="kl-title-md">Kelola Menu</h2>
          </div>
          <button type="button" className="kl-btn kl-btn-primary kl-btn-sm" onClick={() => go('17')}>
            <Plus size={13} /> Tambah
          </button>
        </div>

        <div style={{ background: '#F3ECE4', borderRadius: '12px', padding: '8px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', textAlign: 'center', marginBottom: '10px' }}>
          <div>
            <div style={{ fontWeight: 900, fontSize: '12.5px' }}>{menus.length} Menu</div>
            <div style={{ fontSize: '9.5px', color: '#5C534D' }}>Tampil aktif</div>
          </div>
          <div style={{ borderLeft: '1px solid #DDD6CF', borderRight: '1px solid #DDD6CF' }}>
            <div style={{ fontWeight: 900, fontSize: '12.5px' }}>1 Item</div>
            <div style={{ fontSize: '9.5px', color: '#5C534D' }}>Best Seller</div>
          </div>
          <div>
            <div style={{ fontWeight: 900, fontSize: '12.5px' }}>{newCount} Item</div>
            <div style={{ fontSize: '9.5px', color: '#5C534D' }}>Menu Baru</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '12px' }}>
          {menus.map((m, idx) => {
            const avail = menuAvailable[m.id] !== false;
            return (
              <div key={m.id} className="kl-card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '7px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                    <CoffeeCupThumb variant={m.variant} size={36} radius={9} />
                    <div>
                      <div style={{ fontWeight: 900, fontSize: '12.5px' }}>{m.name}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexWrap: 'wrap', marginTop: '2px' }}>
                        {idx === 0 && <span className="kl-badge-baru">BEST SELLER</span>}
                        {m.isNew && <span className="kl-badge-baru">BARU</span>}
                        <span style={{ fontSize: '10px', color: '#5C534D' }}>{m.flavors.join(', ')}</span>
                      </div>
                    </div>
                  </div>
                  <strong style={{ fontSize: '12px', color: '#8A5530' }}>{m.price}</strong>
                </div>

                <div style={{ borderTop: '1px solid #EFEAE5', paddingTop: '7px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <button
                    type="button"
                    onClick={() => {
                      const nextAvail = !avail;
                      setMenuAvailable((prev) => ({ ...prev, [m.id]: nextAvail }));
                      notify(`${m.name} ditandai ${nextAvail ? 'Tersedia' : 'Habis'}.`);
                    }}
                    className={`kl-pill-status ${avail ? 'kl-pill-open' : 'kl-pill-tutup'}`}
                    style={{ border: 'none', cursor: 'pointer' }}
                  >
                    ● {avail ? 'Tersedia' : 'Habis'}
                  </button>
                  <button
                    type="button"
                    className="kl-link-sm"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '2px' }}
                    onClick={() => openVendorDetail('aruna')}
                  >
                    Lihat di profil <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button type="button" className="kl-btn kl-btn-primary" onClick={() => go('17')}>
            + Tambah Menu Baru
          </button>
          <button type="button" className="kl-btn kl-btn-outline" onClick={() => go('32')}>
            Bagikan Poster Promo Menu
          </button>
        </div>
      </div>
    );
  }

  // 32: Bagikan & Promo Lapak
  if (screenId === '32') {
    const shareStatusBadge = sellerStatus === 'Tutup' ? 'TUTUP SEMENTARA' : sellerStatus === 'Pindah' ? 'SEDANG PINDAH' : 'BUKA HARI INI';
    const menuSummary = menus.slice(0, 3).map((m) => `${m.name} ${m.price}`).join(' · ');
    const promoCaption = `Lagi di sekitar ${sellerArea} Madiun? ${stallName} sudah buka sampai jam 22.00! Cek lokasi real-time & menu kami di Kopi Link.`;

    return (
      <div className="kl-scroll">
        <div className="kl-topbar">
          <div className="kl-topbar-left">
            <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('20')}>
              <ChevronLeft size={18} />
            </button>
            <h2 className="kl-title-md">Bagikan Lapak</h2>
          </div>
        </div>

        <div
          style={{
            background: 'linear-gradient(155deg, #4B2B15 0%, #2A180B 100%)',
            borderRadius: '18px',
            padding: '13px',
            color: '#FFFFFF',
            marginBottom: '11px',
            boxShadow: '0 10px 24px rgba(42, 24, 11, 0.22)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '9.5px', fontWeight: 800, color: '#FDE8B0', letterSpacing: '0.05em' }}>
              <KopiPinLogo size={20} /> KOPI LINK MADIUN
            </span>
            <span className="kl-pill-status kl-pill-open" style={{ fontSize: '9.5px' }}>● {shareStatusBadge}</span>
          </div>

          <div style={{ fontSize: '20px', fontWeight: 900, fontFamily: 'var(--font-lato)', lineHeight: 1.15 }}>
            {stallName}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10.5px', color: '#EBD6C2', margin: '4px 0 9px' }}>
            <Star size={11} fill="#E8A92A" color="#E8A92A" /> 4,8 (210 ulasan) · {sellerArea} Madiun
          </div>

          <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '10px', padding: '8px 10px', marginBottom: '8px' }}>
            <div style={{ fontSize: '9px', fontWeight: 800, color: '#E8A92A', letterSpacing: '0.06em', marginBottom: '2px' }}>
              MENU ANDALAN
            </div>
            <div style={{ fontSize: '10.5px', color: '#FAF7F4' }}>{menuSummary}</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '10px', color: '#D9B391' }}>
            <MapPin size={11} /> Lacak lokasi real-time kami di aplikasi Kopi Link
          </div>
        </div>

        <div className="kl-card" style={{ marginBottom: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
            <strong style={{ fontSize: '11.5px', color: '#8A5530' }}>Caption otomatis siap pakai</strong>
            <button
              type="button"
              onClick={() => {
                if (navigator.clipboard) navigator.clipboard.writeText(promoCaption).catch(() => {});
                notify('Caption promo disalin ke clipboard!');
              }}
              style={{ background: '#F7EEE6', border: 'none', borderRadius: '999px', padding: '3px 9px', fontSize: '10px', fontWeight: 800, color: '#8A5530', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <Copy size={10} /> Salin
            </button>
          </div>
          <p style={{ fontSize: '10.5px', color: '#3F2412', lineHeight: 1.4 }}>{promoCaption}</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '7px', marginBottom: '10px' }}>
          {[
            { icon: Camera, label: 'IG Story', msg: 'Poster siap diunggah ke Instagram Story!' },
            { icon: MessageSquare, label: 'WhatsApp', msg: 'Membuka pratinjau status & grup WhatsApp!' },
            { icon: Link2, label: 'Salin Link', msg: 'Tautan lapak Kopi Link disalin!' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                className="kl-card kl-card-click"
                style={{ textAlign: 'center', padding: '8px 4px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' }}
                onClick={() => notify(item.msg)}
              >
                <Icon size={15} color="#8A5530" />
                <span style={{ fontSize: '10.5px', fontWeight: 700 }}>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button
            type="button"
            className="kl-btn kl-btn-primary"
            onClick={() => go('16', `Poster & caption promo ${stallName} siap dibagikan!`)}
          >
            <Share2 size={14} /> Bagikan Sekarang
          </button>
          <button type="button" className="kl-btn kl-btn-outline" onClick={() => go('31')}>
            Kelola Katalog Menu
          </button>
        </div>
      </div>
    );
  }

  // 33: Kelola QRIS Lapak (Khusus Penjual)
  return (
    <div className="kl-scroll">
      <div className="kl-topbar">
        <div className="kl-topbar-left">
          <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('30')}>
            <ChevronLeft size={18} />
          </button>
          <h2 className="kl-title-md">QRIS Lapak</h2>
        </div>
        <span className={`kl-pill-status ${acceptsQris ? 'kl-pill-open' : 'kl-pill-tutup'}`}>
          ● {acceptsQris ? 'QRIS Aktif' : 'Nonaktif'}
        </span>
      </div>

      <div className="kl-card" style={{ padding: 0, overflow: 'hidden', marginBottom: '10px' }}>
        <div style={{ background: '#F7EEE6', padding: '7px 11px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10px' }}>
          <strong style={{ color: '#8A5530', letterSpacing: '0.04em' }}>QRIS STATIS PENJUAL</strong>
          <span style={{ color: '#5C534D' }}>Siap dipindai</span>
        </div>
        <div style={{ padding: '12px', textAlign: 'center' }}>
          <div style={{ display: 'inline-block', padding: '9px', borderRadius: '14px', border: '1px solid #E5DDD5', background: '#FFFFFF' }}>
            <QrisMatrixGraphic />
          </div>
          <div style={{ fontWeight: 900, fontSize: '12.5px', marginTop: '7px' }}>
            {stallName.toUpperCase()} MADIUN
          </div>
          <div style={{ fontSize: '10px', color: '#7D746D', marginBottom: '9px' }}>NMID: ID1026000514820</div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '7px' }}>
            <button
              type="button"
              onClick={() => notify(`Poster QRIS statis ${stallName} disimpan ke galeri!`)}
              style={{
                height: '33px',
                borderRadius: '10px',
                border: '1px solid #D9B391',
                background: '#F7EEE6',
                color: '#8A5530',
                fontWeight: 800,
                fontSize: '11px',
                cursor: 'pointer',
              }}
            >
              Unduh QRIS
            </button>
            <button
              type="button"
              onClick={() => notify('QRIS ditampilkan dengan kecerahan layar penuh untuk pembeli!')}
              style={{
                height: '33px',
                borderRadius: '10px',
                border: '1px solid #FDE8B0',
                background: '#FFF6DD',
                color: '#78510C',
                fontWeight: 800,
                fontSize: '11px',
                cursor: 'pointer',
              }}
            >
              Layar Penuh
            </button>
          </div>
        </div>
      </div>

      <div className="kl-card" style={{ padding: 0, overflow: 'hidden', marginBottom: '10px' }}>
        {[
          {
            title: 'Terima pembayaran QRIS',
            sub: 'Tampil aktif di halaman lapak pembeli',
            checked: acceptsQris,
            toggle: () => {
              setAcceptsQris((p) => {
                notify(!p ? 'Pembayaran QRIS diaktifkan di profil lapak.' : 'Pembayaran QRIS dinonaktifkan sementara.');
                return !p;
              });
            },
          },
          {
            title: 'Terima pembayaran Tunai',
            sub: 'Ingatkan pembeli menyiapkan uang pas',
            checked: acceptsCash,
            toggle: () => {
              setAcceptsCash((p) => {
                notify(!p ? 'Pembayaran Tunai diaktifkan.' : 'Pembayaran Tunai dimatikan.');
                return !p;
              });
            },
          },
        ].map((row, idx) => (
          <div
            key={row.title}
            style={{
              padding: '9px 11px',
              borderTop: idx === 0 ? 'none' : '1px solid #EFEAE5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
            }}
          >
            <div>
              <div style={{ fontWeight: 800, fontSize: '11.5px' }}>{row.title}</div>
              <div style={{ fontSize: '10px', color: '#5C534D' }}>{row.sub}</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={row.checked}
              className="kl-switch"
              style={{ background: row.checked ? '#8A5530' : '#B3AAA2', flexShrink: 0 }}
              onClick={row.toggle}
            >
              <span className="kl-switch-knob" style={{ transform: row.checked ? 'translateX(18px)' : 'translateX(0)' }} />
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="kl-note-box kl-card-click"
        style={{ alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}
        onClick={() => go('16')}
      >
        <span style={{ display: 'flex', alignItems: 'flex-start', gap: '7px' }}>
          <Info size={14} color="#78510C" style={{ flexShrink: 0, marginTop: '1px' }} />
          <span>
            <strong style={{ display: 'block' }}>Catatan tunai untuk pembeli:</strong>
            <span>Tidak ada kembalian untuk uang 100rb.</span>
          </span>
        </span>
        <span style={{ fontWeight: 800, color: '#8A5530', fontSize: '11px', whiteSpace: 'nowrap' }}>Ubah &gt;</span>
      </button>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <button type="button" className="kl-btn kl-btn-primary" onClick={() => go('26', 'Pilih gambar QRIS terbaru lapak!')}>
          Unggah / Ganti Gambar QRIS
        </button>
        <button type="button" className="kl-btn kl-btn-outline" onClick={() => go('32')}>
          <Share2 size={14} /> Bagikan Poster &amp; QRIS Lapak
        </button>
      </div>
    </div>
  );
}
