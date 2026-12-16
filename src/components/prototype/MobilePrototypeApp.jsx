import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  Heart,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Navigation,
  QrCode,
  Search,
  Send,
  Settings,
  Star,
  Store,
  Tag,
  Trophy,
  User,
} from 'lucide-react';
import './mobilePrototype.css';
import { renderExtraScreen } from './MobilePrototypeExtraScreens';
import {
  CoffeeCupThumb,
  KopiPinLogo,
  MadiunMapCanvas,
  MapDropPin,
  PembeliBottomNav,
  PenjualBottomNav,
  PhoneStatusBar,
} from './MobilePrototypeParts';

const initialVendors = [
  {
    id: 'more',
    name: 'More Coffee',
    rating: '4,9',
    reviewsLabel: '300+',
    distance: '777 m',
    walkMinutes: '10 menit lagi · jalan kaki',
    area: 'Alun-alun',
    status: 'Buka',
    closeHour: '21.00',
    description:
      'Kopi keliling dengan racikan susu dan gula aren. Biasa mangkal di Alun-alun setiap sore, selengkapnya ada di profil lapak.',
    scheduleNote: 'Selasa buka',
    rank: 1,
    rankReviews: '300+ ulasan',
    thumbVariant: 'espresso',
  },
  {
    id: 'aruna',
    name: 'Aruna Coffee',
    rating: '4,8',
    reviewsLabel: '210',
    distance: '500 m',
    walkMinutes: '7 menit lagi · jalan kaki',
    area: 'Taman Kota',
    status: 'Buka',
    closeHour: '22.00',
    description:
      'Racikan manual brew & espresso klasik dengan harga ramah kantong mahasiswa di sekitar Sirkuit Bantaran & Taman Kota.',
    scheduleNote: 'Rabu menu baru',
    rank: 2,
    rankReviews: '210 ulasan',
    thumbVariant: 'caramel',
  },
  {
    id: 'teman',
    name: 'Teman Coffee',
    rating: '4,7',
    reviewsLabel: '180',
    distance: '200 m',
    walkMinutes: '3 menit lagi · jalan kaki',
    area: 'Jl. Serayu',
    status: 'Buka',
    closeHour: '22.00',
    description:
      'Menu beragam dari Coffee, Matcha Series, Signature hingga Non Coffee di area RSUD Sogaten & Jl. Serayu.',
    scheduleNote: 'Kamis buka sore',
    rank: 3,
    rankReviews: '180 ulasan',
    thumbVariant: 'latte',
  },
];

const extraRankedVendors = [
  { id: 'saujana', name: 'Kopi Saujana', rating: '4,7', reviews: '120 ulasan', rank: 4 },
  { id: 'pakdar', name: 'Kopi Pak Dar', rating: '4,6', reviews: '98 ulasan', rank: 5 },
];

const allVendorsCatalog = [
  { id: 'more', name: 'More Coffee', rating: '4,9', distance: '777 m', distNum: 777, area: 'Alun-alun', status: 'Buka', payment: 'QRIS', thumbVariant: 'espresso' },
  { id: 'aruna', name: 'Aruna Coffee', rating: '4,8', distance: '500 m', distNum: 500, area: 'Taman Kota', status: 'Buka', payment: 'QRIS', thumbVariant: 'caramel' },
  { id: 'teman', name: 'Teman Coffee', rating: '4,7', distance: '200 m', distNum: 200, area: 'Jl. Serayu', status: 'Buka', payment: 'Tunai', thumbVariant: 'latte' },
  { id: 'saujana', name: 'Kopi Saujana', rating: '4,7', distance: '650 m', distNum: 650, area: 'Gulun', status: 'Pindah', payment: 'QRIS', thumbVariant: 'latte' },
  { id: 'pakdar', name: 'Kopi Pak Dar', rating: '4,6', distance: '920 m', distNum: 920, area: 'Kampus', status: 'Tutup', payment: 'Tunai', thumbVariant: 'espresso' },
];

const initialDiscussionReplies = [
  { id: 'd1', initials: 'MA', bg: '#EBD6C2', author: 'Mas Aziel', isSelf: false, time: '45 mnt lalu', text: 'Di warung utara gerbang Taman Kota bisa numpang colok, Mas. Biasa Rp5rb sekali cas penuh.' },
  { id: 'd2', initials: 'BD', bg: '#FDE8B0', author: 'Bu Dihaw', isSelf: false, time: '20 mnt lalu', text: 'Betul, saya juga sering titip cas di sana sebelum jam ramai sore. Orangnya ramah.' },
  { id: 'd3', initials: 'AC', bg: '#E3F2E8', author: 'Aruna Coffee', isSelf: true, time: 'Baru saja', text: 'Kalau darurat saya bawa kabel rol 5 meter hari ini di sisi timur taman, kabari saja ya!' },
];

const PEMBELI_NAV_IDS = new Set(['06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '22', '23', '24', '27', '28']);
const PENJUAL_NAV_IDS = new Set(['16', '17', '18', '19', '20', '25', '26', '29', '30', '31', '32', '33']);

const initialMenus = [
  { id: 'm1', name: 'Butterscotch', flavors: ['manis', 'creamy'], price: 'Rp15rb', isNew: false, variant: 'caramel' },
  { id: 'm2', name: 'Americano', flavors: ['pahit'], price: 'Rp10rb', isNew: false, variant: 'espresso' },
  { id: 'm3', name: 'Es Kopi Aren', flavors: ['manis', 'segar'], price: 'Rp12rb', isNew: true, variant: 'latte' },
];

const initialReviews = [
  {
    id: 'r1',
    initials: 'RK',
    bg: '#EFE4D6',
    author: 'rina.kopi',
    time: '2 hari lalu',
    stars: 5,
    text: 'Es kopi arennya creamy, harganya ramah.',
  },
  {
    id: 'r2',
    initials: 'BS',
    bg: '#FDE8B0',
    author: 'bimo_sk',
    time: '5 hari lalu',
    stars: 4,
    text: 'Penjualnya ramah, lokasinya mudah ditemukan lewat aplikasi.',
  },
];

const initialCheckIns = [
  { id: 'c1', initials: 'RP', bg: '#EBD6C2', name: 'Rina Putri', note: 'Ada di Alun-alun, antrean pendek', time: '5 mnt' },
  { id: 'c2', initials: 'AD', bg: '#FDE8B0', name: 'Adi', note: 'Masih buka, menu baru sudah ada', time: '18 mnt' },
  { id: 'c3', initials: 'BS', bg: '#EFEAE5', name: 'Bu Sri', note: 'Di depan gerbang taman', time: '32 mnt' },
];

const initialSchedule = [
  { day: 'Sen', fullDay: 'Senin', hours: '16.00–21.00', area: 'Alun-alun', active: false, off: false },
  { day: 'Sel', fullDay: 'Selasa', hours: '16.00–21.00', area: 'Alun-alun', active: false, off: false },
  { day: 'Rab', fullDay: 'Rabu', hours: '16.00–21.00', area: 'Taman Kota', active: true, off: false },
  { day: 'Kam', fullDay: 'Kamis', hours: '16.00–21.00', area: 'Alun-alun', active: false, off: false },
  { day: 'Jum', fullDay: 'Jumat', hours: '16.00–21.00', area: 'Kampus', active: false, off: false },
  { day: 'Sab', fullDay: 'Sabtu', hours: '06.00–11.00', area: 'Car Free Day', active: false, off: false },
  { day: 'Min', fullDay: 'Minggu', hours: 'Libur', area: 'Tidak berjualan', active: false, off: true },
];

const initialCommunity = [
  { id: 'p1', initials: 'MA', bg: '#EBD6C2', author: 'Mas Aziel', time: '20 mnt lalu', text: 'Hari ini stok susu cepat habis, siap-siap ya.' },
  { id: 'p2', initials: 'BD', bg: '#FDE8B0', author: 'Bu Dihaw', time: '1 jam lalu', text: 'Car Free Day Sabtu ramai, datang lebih awal biar dapat tempat.' },
  { id: 'p3', initials: 'MP', bg: '#EFEAE5', author: 'Mas Pur', time: 'kemarin', text: 'Ada yang tahu tempat isi baterai gerobak dekat Taman Kota?' },
];

export default function MobilePrototypeApp({ screenId = '00', onNavigate, onToast, previewOnly = false }) {
  const [selectedVendorId, setSelectedVendorId] = useState('more');
  const [searchQuery, setSearchQuery] = useState('');
  const [mapFilter, setMapFilter] = useState('ALL');
  const [favoriteIds, setFavoriteIds] = useState(['more', 'aruna']);
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [showPass, setShowPass] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Auth & forms state
  const [emailInput, setEmailInput] = useState('');
  const [passInput, setPassInput] = useState('');
  const [usernameInput, setUsernameInput] = useState('');
  const [stallNameInput, setStallNameInput] = useState('');

  // Reviews & Check-ins state
  const [reviews, setReviews] = useState(initialReviews);
  const [reviewStars, setReviewStars] = useState(4);
  const [reviewText, setReviewText] = useState('');
  const [checkIns, setCheckIns] = useState(initialCheckIns);
  const [checkInCount, setCheckInCount] = useState(10);

  // Seller state
  const [sellerStatus, setSellerStatus] = useState('Buka');
  const [sellerNote, setSellerNote] = useState('Tidak ada kembalian untuk uang 100rb.');
  const [menus, setMenus] = useState(initialMenus);
  const [newMenuName, setNewMenuName] = useState('Es Kopi Aren');
  const [newMenuPrice, setNewMenuPrice] = useState('Rp 12.000');
  const [newMenuFlavors, setNewMenuFlavors] = useState(['manis', 'creamy']);
  const [schedule, setSchedule] = useState(initialSchedule);
  const [communityPosts, setCommunityPosts] = useState(initialCommunity);
  const [communityDraft, setCommunityDraft] = useState('');

  // Extended 33-screen state (screens 21-32)
  const [buyerName, setBuyerName] = useState('Sandya');
  const [buyerUsername, setBuyerUsername] = useState('sandya.kopi');
  const [buyerEmail, setBuyerEmail] = useState('nama@email.com');
  const [buyerArea, setBuyerArea] = useState('Alun-alun & Taman Kota');
  const [sellerArea, setSellerArea] = useState('Alun-alun');
  const [stallName, setStallName] = useState('Aruna Coffee');
  const [stallBio, setStallBio] = useState('Manual brew & espresso klasik dekat Sirkuit Bantaran & Taman Kota.');
  const [stallHours, setStallHours] = useState('15.00 – 22.00 WIB');
  const [acceptsQris, setAcceptsQris] = useState(true);
  const [acceptsCash, setAcceptsCash] = useState(true);
  const [allStallsQuery, setAllStallsQuery] = useState('Kopi Madiun');
  const [allStallsChip, setAllStallsChip] = useState('Semua');
  const [discussionReplies, setDiscussionReplies] = useState(initialDiscussionReplies);
  const [replyDraft, setReplyDraft] = useState('');
  const [settingsState, setSettingsState] = useState({
    reviewNotif: true,
    batteryReminder: true,
    communityInfo: true,
    weatherOff: false,
  });
  const [menuAvailable, setMenuAvailable] = useState({});

  const go = (target, toastMsg) => {
    if (toastMsg && onToast) onToast(toastMsg);
    if (target && onNavigate) onNavigate(target);
  };

  const notify = (msg) => {
    if (onToast) onToast(msg);
  };

  const activeVendor =
    initialVendors.find((v) => v.id === selectedVendorId) || initialVendors[0];

  const isFavorite = favoriteIds.includes(activeVendor.id);

  const toggleFavorite = (vendorId) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(vendorId);
      const next = exists ? prev.filter((id) => id !== vendorId) : [...prev, vendorId];
      notify(exists ? 'Dihapus dari daftar favorit.' : 'Ditambahkan ke favorit!');
      return next;
    });
  };

  const openVendorDetail = (vendorId) => {
    if (initialVendors.some((v) => v.id === vendorId)) {
      setSelectedVendorId(vendorId);
    }
    go('08');
  };

  const filteredVendors = initialVendors.filter((v) =>
    v.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
    v.area.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  const sellerBadgeClass =
    sellerStatus === 'Buka'
      ? 'kl-pill-open'
      : sellerStatus === 'Pindah'
        ? 'kl-pill-pindah'
        : 'kl-pill-tutup';

  const statusHelperText =
    sellerStatus === 'Buka'
      ? 'Lapakmu tampil Buka di peta pelanggan.'
      : sellerStatus === 'Pindah'
        ? 'Pembeli mendapat info bahwa lapakmu sedang pindah titik.'
        : 'Lapakmu bertanda Tutup sementara di peta pelanggan.';

  const renderScreen = () => {
    // 00: Splash Screen (node 147-2)
    if (screenId === '00') {
      return (
        <div
          style={{
            flex: 1,
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px 20px',
            overflow: 'hidden',
            cursor: 'pointer',
          }}
          onClick={() => go('01')}
        >
          <div style={{ position: 'relative', width: '270px', height: '270px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="kl-radar-ring" style={{ width: '264px', height: '264px' }} />
            <div className="kl-radar-ring" style={{ width: '198px', height: '198px', animationDelay: '0.6s' }} />
            <div className="kl-radar-ring" style={{ width: '138px', height: '138px', borderColor: '#D9B391', animationDelay: '1.2s' }} />

            {/* 4 Radar Pins matching 147:10 */}
            <div style={{ position: 'absolute', left: '16%', top: '22%' }}><MapDropPin color="#8A5530" size={18} /></div>
            <div style={{ position: 'absolute', right: '14%', top: '16%' }}><MapDropPin color="#E8A92A" selected size={21} /></div>
            <div style={{ position: 'absolute', right: '14%', bottom: '18%' }}><MapDropPin color="#7D746D" size={17} /></div>
            <div style={{ position: 'absolute', left: '13%', bottom: '20%' }}><MapDropPin color="#8A5530" size={15} /></div>

            <div style={{ position: 'relative', zIndex: 3, filter: 'drop-shadow(0 12px 24px rgba(138, 85, 48, 0.25))' }}>
              <KopiPinLogo size={84} />
            </div>
          </div>

          <h1 style={{ fontSize: '31px', fontWeight: 900, color: '#8A5530', marginTop: '4px' }}>
            Kopi <span style={{ color: '#2A180B' }}>link</span>
          </h1>
          <p style={{ fontSize: '12.5px', color: '#5C534D', marginTop: '4px' }}>Temukan kopi favoritmu</p>

          <button
            type="button"
            className="kl-btn kl-btn-primary kl-btn-sm"
            style={{ position: 'absolute', bottom: '28px', padding: '0 18px', height: '36px' }}
            onClick={(e) => {
              e.stopPropagation();
              go('01');
            }}
          >
            Ketuk untuk mulai <ArrowRight size={14} />
          </button>
        </div>
      );
    }

    // 01: Onboarding & Mulai
    if (screenId === '01') {
      return (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ position: 'relative', height: '48%', overflow: 'hidden' }}>
            <MadiunMapCanvas
              height={330}
              showUserDot={false}
              pins={[
                { id: 'p1', name: 'Teman Coffee', status: 'buka', x: 20, y: 42 },
                { id: 'p2', name: 'More Coffee', status: 'terpilih', x: 60, y: 24 },
                { id: 'p3', name: 'Kopi Saujana', status: 'tutup', x: 80, y: 56 },
              ]}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(250,247,244,0.18) 0%, rgba(250,247,244,0.92) 95%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                paddingTop: '14px',
              }}
            >
              <KopiPinLogo size={68} />
              <h1 style={{ fontSize: '29px', fontWeight: 900, color: '#8A5530', marginTop: '8px' }}>
                Kopi <span style={{ color: '#2A180B' }}>link</span>
              </h1>
              <p style={{ fontSize: '12px', fontWeight: 600, color: '#5C534D' }}>Temukan kopi favoritmu</p>
            </div>
          </div>

          <div style={{ flex: 1, padding: '14px 18px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h2 className="kl-title-lg" style={{ fontSize: '21px', lineHeight: 1.25 }}>
                Kopi keliling, kini mudah dicari
              </h2>
              <p className="kl-subtitle" style={{ marginTop: '8px' }}>
                Lihat penjual kopi keliling yang sedang berjualan di sekitarmu, cek jadwalnya, dan simpan lapak favoritmu di Madiun.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button type="button" className="kl-btn kl-btn-primary" onClick={() => go('02')}>
                Masuk
              </button>
              <button type="button" className="kl-btn kl-btn-outline" onClick={() => go('04')}>
                Belum punya akun? Daftar dulu
              </button>
            </div>
          </div>
        </div>
      );
    }

    // 02 & 03: Login Pembeli / Penjual
    if (screenId === '02' || screenId === '03') {
      const isSeller = screenId === '03';
      return (
        <div className="kl-scroll kl-scroll-no-nav" style={{ paddingTop: '12px' }}>
          <button
            type="button"
            aria-label="Kembali ke Onboarding"
            onClick={() => go('01')}
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'inline-flex' }}
          >
            <KopiPinLogo size={46} />
          </button>
          <h2 className="kl-title-lg" style={{ marginTop: '10px' }}>Login</h2>
          <p className="kl-subtitle" style={{ marginTop: '3px', marginBottom: '12px' }}>
            {isSeller ? 'Lanjutkan untuk masuk ke akun lapakmu' : 'Lanjutkan untuk masuk ke akunmu'}
          </p>

          <div className="kl-role-grid">
            <button
              type="button"
              className={`kl-role-tab ${isSeller ? 'active' : ''}`}
              onClick={() => go('03')}
            >
              <strong>Penjual</strong>
              <span>punya lapak</span>
            </button>
            <button
              type="button"
              className={`kl-role-tab ${!isSeller ? 'active' : ''}`}
              onClick={() => go('02')}
            >
              <strong>Pembeli</strong>
              <span>cari kopi</span>
            </button>
          </div>

          <div className="kl-field-group">
            <label className="kl-label" htmlFor="kl-login-email">Email</label>
            <div className="kl-input-box">
              <Mail size={15} color="#7D746D" />
              <input
                id="kl-login-email"
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Masukkan emailmu"
              />
            </div>
          </div>

          <div className="kl-field-group">
            <label className="kl-label" htmlFor="kl-login-pass">Password</label>
            <div className="kl-input-box">
              <Lock size={15} color="#7D746D" />
              <input
                id="kl-login-pass"
                type={showPass ? 'text' : 'password'}
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                placeholder="Masukkan password"
              />
              <button
                type="button"
                aria-label="Lihat atau sembunyikan password"
                onClick={() => setShowPass((p) => !p)}
                style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', color: '#7D746D', display: 'flex' }}
              >
                {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '8px 0 14px', fontSize: '11.5px' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer', color: '#3D3733' }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ accentColor: '#8A5530' }}
              />
              Ingat saya
            </label>
            <button type="button" className="kl-link-sm" onClick={() => go('21')}>
              Lupa password?
            </button>
          </div>

          <button
            type="button"
            className="kl-btn kl-btn-primary"
            onClick={() => go(isSeller ? '16' : '06', `Berhasil masuk sebagai ${isSeller ? 'Penjual' : 'Pembeli'}`)}
          >
            Login
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '14px 0', color: '#7D746D', fontSize: '11px' }}>
            <span style={{ flex: 1, height: '1px', background: '#DDD6CF' }} />
            <span>Atau</span>
            <span style={{ flex: 1, height: '1px', background: '#DDD6CF' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '18px' }}>
            {['G', 'f', 'X'].map((provider) => (
              <button
                key={provider}
                type="button"
                className="kl-card kl-card-click"
                style={{ textAlign: 'center', fontWeight: 900, fontSize: '14px', padding: '9px 0' }}
                onClick={() => go(isSeller ? '16' : '06', `Masuk cepat via ${provider}`)}
              >
                {provider}
              </button>
            ))}
          </div>

          <p style={{ textAlign: 'center', fontSize: '11.5px', color: '#5C534D' }}>
            Belum punya akun?{' '}
            <button type="button" className="kl-link-sm" onClick={() => go(isSeller ? '05' : '04')}>
              Daftar sekarang
            </button>
          </p>
        </div>
      );
    }

    // 04 & 05: Registrasi Pembeli / Penjual (includes Nama lapak on 05!)
    if (screenId === '04' || screenId === '05') {
      const isSeller = screenId === '05';
      return (
        <div className="kl-scroll kl-scroll-no-nav" style={{ paddingTop: '10px' }}>
          <button
            type="button"
            aria-label="Kembali ke Onboarding"
            onClick={() => go('01')}
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'inline-flex' }}
          >
            <KopiPinLogo size={42} />
          </button>
          <h2 className="kl-title-lg" style={{ marginTop: '8px' }}>Registrasi</h2>
          <p className="kl-subtitle" style={{ marginTop: '2px', marginBottom: '10px' }}>
            {isSeller ? 'Lanjutkan untuk membuat akun lapakmu' : 'Lanjutkan untuk membuat akunmu'}
          </p>

          <div className="kl-role-grid" style={{ marginBottom: '10px' }}>
            <button
              type="button"
              className={`kl-role-tab ${isSeller ? 'active' : ''}`}
              onClick={() => go('05')}
            >
              <strong>Penjual</strong>
              <span>punya lapak</span>
            </button>
            <button
              type="button"
              className={`kl-role-tab ${!isSeller ? 'active' : ''}`}
              onClick={() => go('04')}
            >
              <strong>Pembeli</strong>
              <span>cari kopi</span>
            </button>
          </div>

          <div className="kl-field-group">
            <label className="kl-label" htmlFor="kl-reg-user">Username</label>
            <div className="kl-input-box" style={{ height: '35px' }}>
              <User size={14} color="#7D746D" />
              <input
                id="kl-reg-user"
                type="text"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                placeholder="Masukkan username"
              />
            </div>
          </div>

          {isSeller && (
            <div className="kl-field-group">
              <label className="kl-label" htmlFor="kl-reg-stall">Nama lapak</label>
              <div className="kl-input-box" style={{ height: '35px' }}>
                <Store size={14} color="#8A5530" />
                <input
                  id="kl-reg-stall"
                  type="text"
                  value={stallNameInput}
                  onChange={(e) => setStallNameInput(e.target.value)}
                  placeholder="Contoh: Aruna Coffee"
                />
              </div>
            </div>
          )}

          <div className="kl-field-group">
            <label className="kl-label" htmlFor="kl-reg-email">Email</label>
            <div className="kl-input-box" style={{ height: '35px' }}>
              <Mail size={14} color="#7D746D" />
              <input
                id="kl-reg-email"
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Masukkan emailmu"
              />
            </div>
          </div>

          <div className="kl-field-group">
            <label className="kl-label" htmlFor="kl-reg-pass">Password</label>
            <div className="kl-input-box" style={{ height: '35px' }}>
              <Lock size={14} color="#7D746D" />
              <input
                id="kl-reg-pass"
                type={showPass ? 'text' : 'password'}
                placeholder="Masukkan password"
              />
            </div>
          </div>

          <div className="kl-field-group">
            <label className="kl-label" htmlFor="kl-reg-pass2">Ulangi Password</label>
            <div className="kl-input-box" style={{ height: '35px' }}>
              <Lock size={14} color="#7D746D" />
              <input
                id="kl-reg-pass2"
                type={showPass ? 'text' : 'password'}
                placeholder="Ulangi password"
              />
            </div>
          </div>

          <button
            type="button"
            className="kl-btn kl-btn-primary"
            style={{ marginTop: '6px' }}
            onClick={() => go(isSeller ? '16' : '06', `Akun ${isSeller ? 'Penjual' : 'Pembeli'} berhasil terdaftar!`)}
          >
            Daftar
          </button>

          <p style={{ textAlign: 'center', fontSize: '11.5px', color: '#5C534D', marginTop: '12px' }}>
            Sudah punya akun?{' '}
            <button type="button" className="kl-link-sm" onClick={() => go(isSeller ? '03' : '02')}>
              Login sekarang
            </button>
          </p>
        </div>
      );
    }

    // 06: Beranda Pembeli
    if (screenId === '06') {
      const recVendors = [initialVendors[2], initialVendors[1], initialVendors[0]];
      return (
        <div className="kl-scroll">
          <div className="kl-topbar">
            <h2 className="kl-title-lg" style={{ fontSize: '20px' }}>Halo, {buyerName}</h2>
            <button type="button" className="kl-icon-btn" aria-label="Notifikasi" onClick={() => go('13')}>
              <Bell size={16} />
              <span className="kl-notif-dot" />
            </button>
          </div>

          <div className="kl-input-box kl-search-pill" style={{ marginBottom: '4px' }}>
            <button
              type="button"
              aria-label="Buka pencarian semua lapak"
              onClick={() => go('27')}
              style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'inline-flex' }}
            >
              <Search size={14} color="#8A5530" />
            </button>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari kopi keliling..."
            />
            <button
              type="button"
              className="kl-link-sm"
              style={{ fontSize: '10px', flexShrink: 0 }}
              onClick={() => go('27')}
            >
              Semua
            </button>
          </div>

          <div className="kl-section-row">
            <span className="kl-section-title">Rekomendasi kopi untukmu</span>
            <button type="button" className="kl-link-sm" onClick={() => go('27')}>
              Lihat semua
            </button>
          </div>

          <div className="kl-rec-grid">
            {recVendors.map((v) => (
              <button key={v.id} type="button" className="kl-rec-card" onClick={() => openVendorDetail(v.id)}>
                <div style={{ background: 'linear-gradient(145deg, #F4E4D1 0%, #CFA37B 100%)', height: '54px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CoffeeCupThumb variant={v.thumbVariant} size={34} radius={8} />
                </div>
                <div style={{ padding: '6px 7px' }}>
                  <div style={{ fontWeight: 800, fontSize: '10.5px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {v.name}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '10px', marginTop: '2px' }}>
                    <Star size={10} fill="#E8A92A" color="#E8A92A" />
                    <strong>{v.rating}</strong>
                  </div>
                  <div style={{ fontSize: '9.5px', color: '#7D746D' }}>{v.distance}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="kl-section-row">
            <span className="kl-section-title">Penjual di sekitar</span>
          </div>

          <MadiunMapCanvas
            height={118}
            selectedPinId={selectedVendorId}
            onSelectPin={(id) => {
              if (initialVendors.some((v) => v.id === id)) setSelectedVendorId(id);
            }}
            expandMode="expand"
            onToggleExpand={() => go('07')}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
            {filteredVendors.slice(0, 2).map((v) => (
              <button
                key={v.id}
                type="button"
                className="kl-card kl-card-click"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}
                onClick={() => openVendorDetail(v.id)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '9px', minWidth: 0 }}>
                  <CoffeeCupThumb variant={v.thumbVariant} size={36} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: '12.5px' }}>{v.name}</div>
                    <div style={{ fontSize: '10.5px', color: '#5C534D', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {v.distance} dari lokasimu · {v.area}
                    </div>
                  </div>
                </div>
                <span className="kl-pill-status kl-pill-open">● {v.status}</span>
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 07: Peta Penuh (Cleanly spaced filter pills + Collapse icon)
    if (screenId === '07') {
      return (
        <div className="kl-scroll">
          <div className="kl-topbar">
            <h2 className="kl-title-lg" style={{ fontSize: '20px' }}>Halo, {buyerName}</h2>
            <button type="button" className="kl-icon-btn" aria-label="Notifikasi" onClick={() => go('13')}>
              <Bell size={16} />
              <span className="kl-notif-dot" />
            </button>
          </div>

          <div className="kl-input-box kl-search-pill" style={{ marginBottom: '10px' }}>
            <button
              type="button"
              aria-label="Buka direktori semua lapak"
              onClick={() => go('27')}
              style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'inline-flex' }}
            >
              <Search size={14} color="#8A5530" />
            </button>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari kopi keliling..."
            />
            <button type="button" className="kl-link-sm" style={{ fontSize: '10px', flexShrink: 0 }} onClick={() => go('27')}>
              Semua
            </button>
          </div>

          {/* Filter pills cleanly spaced 6px apart */}
          <div className="kl-chip-row" style={{ marginBottom: '10px' }}>
            {[
              { id: 'ALL', label: 'Semua', dot: '#2A180B' },
              { id: 'buka', label: 'Buka', dot: '#8A5530' },
              { id: 'terpilih', label: 'Terpilih', dot: '#E8A92A' },
              { id: 'tutup', label: 'Tutup', dot: '#7D746D' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                className={`kl-chip ${mapFilter === f.id ? 'active' : ''}`}
                style={{ padding: '4px 9px', fontSize: '10.5px' }}
                onClick={() => setMapFilter(f.id)}
              >
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: mapFilter === f.id ? '#FDE8B0' : f.dot,
                  }}
                />
                {f.label}
              </button>
            ))}
          </div>

          <MadiunMapCanvas
            height={286}
            selectedPinId={selectedVendorId}
            statusFilter={mapFilter}
            onSelectPin={(id) => {
              if (initialVendors.some((v) => v.id === id)) setSelectedVendorId(id);
            }}
            expandMode="collapse"
            onToggleExpand={() => go('06')}
          />

          <button
            type="button"
            className="kl-card kl-card-click"
            style={{
              marginTop: '10px',
              borderColor: '#E8A92A',
              boxShadow: '0 6px 16px rgba(232, 169, 42, 0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
            }}
            onClick={() => go('08')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
              <CoffeeCupThumb variant={activeVendor.thumbVariant} size={38} />
              <div>
                <div style={{ fontWeight: 900, fontSize: '13px' }}>{activeVendor.name}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10.5px', color: '#5C534D' }}>
                  <Star size={11} fill="#E8A92A" color="#E8A92A" />
                  <span>
                    {activeVendor.rating} · {activeVendor.distance} dari lokasimu
                  </span>
                </div>
              </div>
            </div>
            <span className="kl-pill-status kl-pill-open">● {activeVendor.status}</span>
          </button>
        </div>
      );
    }

    // 08: Detail Lapak (Fixes badge BARU placement onto row 2!)
    if (screenId === '08') {
      return (
        <div className="kl-scroll">
          <div className="kl-topbar" style={{ marginBottom: '6px' }}>
            <div className="kl-topbar-left">
              <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('06')}>
                <ChevronLeft size={18} />
              </button>
              <h2 className="kl-title-md">{activeVendor.name}</h2>
            </div>
            <button
              type="button"
              className="kl-icon-btn"
              aria-label="Favoritkan lapak"
              onClick={() => toggleFavorite(activeVendor.id)}
            >
              <Heart size={16} fill={isFavorite ? '#E8A92A' : 'none'} color={isFavorite ? '#E8A92A' : '#7D746D'} />
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11.5px' }}>
              <span className="kl-pill-status kl-pill-open">● {activeVendor.status}</span>
              <button
                type="button"
                onClick={() => go('09')}
                style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '3px', fontWeight: 700, fontSize: '11.5px', color: '#2A180B' }}
              >
                <Star size={12} fill="#E8A92A" color="#E8A92A" /> {activeVendor.rating} ({activeVendor.reviewsLabel})
              </button>
            </div>

            <button type="button" className="kl-btn kl-btn-primary kl-btn-sm" onClick={() => go('11')}>
              <Navigation size={12} /> Rute
            </button>
          </div>

          <MadiunMapCanvas
            height={102}
            showUserDot={false}
            pins={[{ id: activeVendor.id, name: activeVendor.name, status: 'terpilih', x: 50, y: 42 }]}
            selectedPinId={activeVendor.id}
            expandMode="expand"
            onToggleExpand={() => go('07')}
          />

          <div className="kl-note-box" style={{ margin: '10px 0' }}>
            <Tag size={14} color="#78510C" style={{ flexShrink: 0, marginTop: '1px' }} />
            <span>
              <strong>Catatan penjual:</strong> {sellerNote}
            </span>
          </div>

          <div className="kl-section-row" style={{ marginTop: '6px' }}>
            <span className="kl-section-title">Daftar menu</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginBottom: '10px' }}>
            {menus.map((menu) => (
              <div
                key={menu.id}
                className="kl-card"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', padding: '8px 10px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '9px', minWidth: 0 }}>
                  <CoffeeCupThumb variant={menu.variant} size={34} radius={9} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: '12.5px', color: '#2A180B' }}>{menu.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexWrap: 'wrap', marginTop: '2px' }}>
                      {menu.isNew && <span className="kl-badge-baru">BARU</span>}
                      <span style={{ fontSize: '10.5px', color: '#5C534D' }}>{menu.flavors.join(', ')}</span>
                    </div>
                  </div>
                </div>
                <strong style={{ fontSize: '12px', color: '#8A5530', flexShrink: 0 }}>{menu.price}</strong>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '8px' }}>
            <button type="button" className="kl-btn kl-btn-outline" style={{ height: '36px', fontSize: '12px' }} onClick={() => go('10')}>
              <Calendar size={14} /> Jadwal
            </button>
            <button type="button" className="kl-btn kl-btn-caramel" style={{ height: '36px', fontSize: '12px' }} onClick={() => go('15')}>
              <CheckCircle2 size={14} /> Check-in
            </button>
          </div>

          <button
            type="button"
            className="kl-btn"
            style={{
              height: '36px',
              fontSize: '12px',
              marginBottom: '8px',
              background: '#E3F2E8',
              borderColor: '#2E7D4F',
              color: '#2E7D4F',
              justifyContent: 'space-between',
              padding: '0 12px',
            }}
            onClick={() => go('28')}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <QrCode size={14} /> Info QRIS &amp; Pembayaran
            </span>
            <ChevronRight size={14} />
          </button>

          <button type="button" className="kl-btn kl-btn-primary" style={{ height: '36px', fontSize: '12px' }} onClick={() => go('09')}>
            Tulis ulasan
          </button>
        </div>
      );
    }

    // 09: Ulasan
    if (screenId === '09') {
      const submitReview = () => {
        const clean = reviewText.trim();
        if (!clean) {
          notify('Tulis isi ulasan terlebih dahulu.');
          return;
        }
        setReviews((prev) => [
          {
            id: `r-${Date.now()}`,
            initials: 'SN',
            bg: '#E3F2E8',
            author: 'sandya.madiun',
            time: 'Baru saja',
            stars: reviewStars,
            text: clean,
          },
          ...prev,
        ]);
        setReviewText('');
        notify('Ulasan terkirim! Rating lapak diperbarui.');
      };

      return (
        <div className="kl-scroll">
          <div className="kl-topbar">
            <div className="kl-topbar-left">
              <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('08')}>
                <ChevronLeft size={18} />
              </button>
              <h2 className="kl-title-md">Ulasan</h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <span style={{ fontSize: '34px', fontWeight: 900, color: '#8A5530', lineHeight: 1 }}>{activeVendor.rating}</span>
            <div>
              <div style={{ display: 'flex', gap: '2px' }}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} size={14} fill={n <= 4 ? '#E8A92A' : 'none'} color="#E8A92A" />
                ))}
              </div>
              <div style={{ fontSize: '11px', color: '#5C534D', marginTop: '2px' }}>
                {activeVendor.reviewsLabel} ulasan · {activeVendor.name}
              </div>
            </div>
          </div>

          <div style={{ background: '#F3ECE4', borderRadius: '12px', padding: '9px 11px', marginBottom: '10px' }}>
            <strong style={{ fontSize: '11.5px', color: '#8A5530' }}>Deskripsi</strong>
            <p style={{ fontSize: '11px', color: '#3F2412', marginTop: '2px' }}>{activeVendor.description}</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginBottom: '12px' }}>
            {reviews.map((rev) => (
              <div key={rev.id} className="kl-card" style={{ padding: '9px 10px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <span
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: rev.bg,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10px',
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    {rev.initials}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px' }}>
                      <strong>{rev.author}</strong>
                      <span style={{ color: '#7D746D', fontSize: '10px' }}>{rev.time}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '2px', margin: '2px 0' }}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={10} fill={s <= rev.stars ? '#E8A92A' : 'none'} color="#E8A92A" />
                      ))}
                    </div>
                    <p style={{ fontSize: '11px', color: '#3F2412' }}>{rev.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="kl-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700 }}>Beri bintang</span>
              <div style={{ display: 'flex', gap: '4px' }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-label={`${s} bintang`}
                    onClick={() => setReviewStars(s)}
                    style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' }}
                  >
                    <Star size={18} fill={s <= reviewStars ? '#E8A92A' : 'none'} color="#E8A92A" />
                  </button>
                ))}
              </div>
            </div>
            <textarea
              className="kl-textarea"
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Tulis ulasan..."
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
              <button type="button" className="kl-btn kl-btn-primary kl-btn-sm" onClick={submitReview}>
                Kirim
              </button>
            </div>
          </div>
        </div>
      );
    }

    // 10: Jadwal Lapak
    if (screenId === '10') {
      return (
        <div className="kl-scroll">
          <div className="kl-topbar">
            <div className="kl-topbar-left">
              <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('08')}>
                <ChevronLeft size={18} />
              </button>
              <h2 className="kl-title-md">Jadwal {activeVendor.name}</h2>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginBottom: '12px' }}>
            {schedule.map((row) => (
              <div
                key={row.day}
                className="kl-card"
                style={{
                  background: row.active ? '#8A5530' : row.off ? '#EFEAE5' : '#FFFFFF',
                  borderColor: row.active ? '#8A5530' : '#E5DDD5',
                  color: row.active ? '#FFFFFF' : '#2A180B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '9px',
                      background: row.active ? '#FFFFFF' : row.off ? '#E2DBD4' : '#F7EEE6',
                      color: row.active ? '#8A5530' : '#5C534D',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '11px',
                    }}
                  >
                    {row.day}
                  </span>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '12.5px' }}>{row.hours}</div>
                    <div style={{ fontSize: '10.5px', color: row.active ? '#FDE8B0' : '#5C534D' }}>
                      {row.area} {row.active ? '· hari ini' : ''}
                    </div>
                  </div>
                </div>
                {!row.off && <ChevronRight size={15} color={row.active ? '#FFFFFF' : '#7D746D'} />}
              </div>
            ))}
          </div>

          <button type="button" className="kl-note-box kl-card-click" onClick={() => go('15')}>
            <AlertTriangle size={16} color="#78510C" style={{ flexShrink: 0, marginTop: '1px' }} />
            <span>
              Jadwal bisa berubah. Gunakan <strong>Check-in</strong> untuk memastikan lokasi terbaru.
            </span>
          </button>
        </div>
      );
    }

    // 11: Rute ke Lapak (Fixed star spacing!)
    if (screenId === '11') {
      return (
        <div className="kl-scroll">
          <div className="kl-topbar" style={{ marginBottom: '6px' }}>
            <div className="kl-topbar-left">
              <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('08')}>
                <ChevronLeft size={18} />
              </button>
              <h2 className="kl-title-md">Rute</h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '13.5px' }}>{activeVendor.name}</strong>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', fontSize: '11.5px', color: '#5C534D' }}>
                <Star size={12} fill="#E8A92A" color="#E8A92A" /> {activeVendor.rating} ({activeVendor.reviewsLabel})
              </span>
            </div>
            <button type="button" className="kl-btn kl-btn-outline kl-btn-sm" onClick={() => go('08')}>
              Menu
            </button>
          </div>

          <MadiunMapCanvas
            height={285}
            showRoute
            pins={[
              { id: 'more', name: activeVendor.name, status: 'terpilih', x: 74, y: 31 },
              { id: 'aruna', name: 'Aruna Coffee', status: 'buka', x: 84, y: 58 },
            ]}
            selectedPinId="more"
          />

          <div className="kl-card" style={{ marginTop: '10px', padding: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px', marginBottom: '10px' }}>
              <div>
                <div style={{ fontSize: '21px', fontWeight: 900, color: '#8A5530', lineHeight: 1.1 }}>{activeVendor.distance}</div>
                <div style={{ fontSize: '11px', color: '#5C534D', marginTop: '3px' }}>{activeVendor.walkMinutes}</div>
              </div>
              <span className="kl-pill-status kl-pill-open">● Buka sampai {activeVendor.closeHour}</span>
            </div>

            <button type="button" className="kl-btn kl-btn-caramel" onClick={() => go('15')}>
              <CheckCircle2 size={15} /> Sudah sampai? Check-in
            </button>
          </div>
        </div>
      );
    }

    // 12: Peringkat Area
    if (screenId === '12') {
      const rankedList = [
        ...initialVendors.map((v) => ({ id: v.id, name: v.name, rating: v.rating, reviews: v.rankReviews, rank: v.rank, variant: v.thumbVariant })),
        ...extraRankedVendors.map((v) => ({ ...v, variant: 'latte' })),
      ];

      return (
        <div className="kl-scroll">
          <div className="kl-topbar">
            <h2 className="kl-title-lg" style={{ fontSize: '20px' }}>Peringkat</h2>
            <button type="button" className="kl-icon-btn" aria-label="Favorit & Notifikasi" onClick={() => go('13')}>
              <Heart size={16} color="#8A5530" />
            </button>
          </div>

          <button
            type="button"
            className="kl-card kl-card-click"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', padding: '9px 11px' }}
            onClick={() => go('07')}
          >
            <span style={{ fontSize: '12px', fontWeight: 700 }}>Area: Kota Madiun</span>
            <ChevronRight size={15} color="#7D746D" />
          </button>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {rankedList.map((item) => {
              const isTop = item.rank === 1;
              return (
                <button
                  key={item.id}
                  type="button"
                  className="kl-card kl-card-click"
                  style={{
                    background: isTop ? '#F7EEE6' : '#FFFFFF',
                    borderColor: isTop ? '#8A5530' : '#E5DDD5',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                  }}
                  onClick={() => openVendorDetail(item.id)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
                    <span
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        background: isTop ? '#E8A92A' : '#EFEAE5',
                        color: isTop ? '#FFFFFF' : '#2A180B',
                        fontWeight: 900,
                        fontSize: '11.5px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {item.rank}
                    </span>
                    <CoffeeCupThumb variant={item.variant} size={34} radius={9} />
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '12.5px' }}>{item.name}</div>
                      <div style={{ fontSize: '10.5px', color: '#5C534D' }}>
                        {item.rating} · {item.reviews}
                      </div>
                    </div>
                  </div>
                  {isTop ? <Trophy size={16} color="#E8A92A" /> : <ChevronRight size={15} color="#7D746D" />}
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // 13: Favorit & Notifikasi
    if (screenId === '13') {
      const favoriteVendors = initialVendors.filter((v) => favoriteIds.includes(v.id));
      return (
        <div className="kl-scroll">
          <div className="kl-topbar">
            <h2 className="kl-title-lg" style={{ fontSize: '20px' }}>Favorit &amp; Notifikasi</h2>
          </div>

          <div className="kl-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px' }}>
            <span style={{ fontWeight: 700, fontSize: '12.5px' }}>Notifikasi penjual favorit</span>
            <button
              type="button"
              role="switch"
              aria-checked={notifEnabled}
              aria-label="Toggle notifikasi penjual favorit"
              className="kl-switch"
              style={{ background: notifEnabled ? '#8A5530' : '#B3AAA2' }}
              onClick={() => {
                setNotifEnabled((p) => !p);
                notify(!notifEnabled ? 'Notifikasi penjual favorit diaktifkan.' : 'Notifikasi penjual favorit dimatikan.');
              }}
            >
              <span className="kl-switch-knob" style={{ transform: notifEnabled ? 'translateX(18px)' : 'translateX(0)' }} />
            </button>
          </div>

          <div className="kl-section-row">
            <span className="kl-section-title">Terbaru</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
            <button
              type="button"
              className="kl-card kl-card-click"
              style={{ display: 'flex', alignItems: 'center', gap: '9px' }}
              onClick={() => openVendorDetail('more')}
            >
              <span style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#F7EEE6', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Bell size={15} color="#8A5530" />
              </span>
              <div>
                <div style={{ fontWeight: 700, fontSize: '11.5px' }}>More Coffee buka 300 m dari kamu.</div>
                <div style={{ fontSize: '10px', color: '#7D746D' }}>Baru saja · Alun-alun</div>
              </div>
            </button>

            <button
              type="button"
              className="kl-card kl-card-click"
              style={{ display: 'flex', alignItems: 'center', gap: '9px' }}
              onClick={() => openVendorDetail('aruna')}
            >
              <span style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#FFF6DD', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Tag size={15} color="#78510C" />
              </span>
              <div>
                <div style={{ fontWeight: 700, fontSize: '11.5px' }}>Menu baru: Es Kopi Aren dari Aruna Coffee.</div>
                <div style={{ fontSize: '10px', color: '#7D746D' }}>10 menit lalu</div>
              </div>
            </button>
          </div>

          <div className="kl-section-row">
            <span className="kl-section-title">Daftar favorit ({favoriteVendors.length})</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
            {favoriteVendors.length === 0 ? (
              <div className="kl-card" style={{ textAlign: 'center', fontSize: '11.5px', color: '#7D746D' }}>
                Belum ada lapak favorit. Ketuk ikon hati pada halaman Detail Lapak.
              </div>
            ) : (
              favoriteVendors.map((v) => (
                <div
                  key={v.id}
                  className="kl-card"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}
                >
                  <button
                    type="button"
                    onClick={() => openVendorDetail(v.id)}
                    style={{ background: 'none', border: 'none', padding: 0, display: 'flex', alignItems: 'center', gap: '9px', textAlign: 'left', cursor: 'pointer', flex: 1 }}
                  >
                    <CoffeeCupThumb variant={v.thumbVariant} size={34} radius={9} />
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '12.5px', color: '#2A180B' }}>{v.name}</div>
                      <div style={{ fontSize: '10px', color: '#5C534D' }}>
                        {v.rating} · {v.area} · {v.scheduleNote}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    aria-label={`Hapus ${v.name} dari favorit`}
                    onClick={() => toggleFavorite(v.id)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
                  >
                    <Heart size={16} fill="#E8A92A" color="#E8A92A" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      );
    }

    // 14: Profil Pembeli
    if (screenId === '14') {
      const reviewStat = 12 + (reviews.length - initialReviews.length);
      const checkInStat = 9 + (checkInCount - 10);
      return (
        <div className="kl-scroll">
          <h2 className="kl-title-lg" style={{ fontSize: '20px', marginBottom: '10px' }}>Profil</h2>

          <div style={{ textAlign: 'center', marginBottom: '12px' }}>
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
              {(buyerName.trim()[0] || 'S').toUpperCase()}
            </div>
            <div style={{ fontWeight: 900, fontSize: '16px', marginTop: '6px' }}>{buyerName}</div>
            <div style={{ fontSize: '11.5px', color: '#5C534D' }}>{buyerEmail}</div>
            <button
              type="button"
              className="kl-btn kl-btn-outline kl-btn-sm"
              style={{ marginTop: '8px' }}
              onClick={() => go('22')}
            >
              Edit profil
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '7px', marginBottom: '12px' }}>
            {[
              { val: reviewStat, label: 'Ulasan', target: '23' },
              { val: checkInStat, label: 'Check-in', target: '24' },
              { val: favoriteIds.length, label: 'Favorit', target: '13' },
            ].map((s) => (
              <button
                key={s.label}
                type="button"
                className="kl-card-click"
                onClick={() => go(s.target)}
                style={{ background: '#F3ECE4', border: 'none', borderRadius: '12px', padding: '9px 6px', textAlign: 'center' }}
              >
                <div style={{ fontWeight: 900, fontSize: '18px', color: '#58341B' }}>{s.val}</div>
                <div style={{ fontSize: '10.5px', color: '#5C534D' }}>{s.label}</div>
              </button>
            ))}
          </div>

          <div className="kl-card" style={{ padding: 0, overflow: 'hidden', marginBottom: '12px' }}>
            {[
              { icon: Heart, label: 'Favorit saya', action: () => go('13') },
              { icon: MessageSquare, label: 'Riwayat ulasan', action: () => go('23') },
              { icon: CheckCircle2, label: 'Riwayat check-in', action: () => go('24') },
              { icon: Bell, label: 'Pengaturan notifikasi', action: () => go('13') },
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
                    padding: '10px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    color: '#2A180B',
                    fontSize: '12px',
                    fontWeight: 600,
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px' }}>
                    <Icon size={15} color="#8A5530" /> {row.label}
                  </span>
                  <ChevronRight size={14} color="#7D746D" />
                </button>
              );
            })}
          </div>

          <button type="button" className="kl-btn kl-btn-danger" onClick={() => go('02', 'Keluar ke layar Login Pembeli.')}>
            <LogOut size={15} /> Keluar
          </button>
        </div>
      );
    }

    // 15: Konfirmasi Lokasi (Check-in) — Fixed crisp 2px white-stroked avatars!
    if (screenId === '15') {
      const handleCheckIn = (stillThere) => {
        setCheckInCount((c) => c + 1);
        setCheckIns((prev) => [
          {
            id: `c-${Date.now()}`,
            initials: 'SN',
            bg: '#E3F2E8',
            name: 'Sandya',
            note: stillThere ? 'Terkonfirmasi masih berjualan di titik ini' : 'Dilaporkan berpindah area sekitar',
            time: 'Baru saja',
          },
          ...prev,
        ]);
        go(
          '08',
          stillThere
            ? `Check-in tercatat! Lokasi ${activeVendor.name} terkonfirmasi aktif.`
            : `Laporan pindah dikirim untuk membantu pembeli lain.`,
        );
      };

      return (
        <div className="kl-scroll">
          <div className="kl-topbar">
            <div className="kl-topbar-left">
              <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('08')}>
                <ChevronLeft size={18} />
              </button>
              <h2 className="kl-title-md">Konfirmasi Lokasi</h2>
            </div>
          </div>

          <MadiunMapCanvas
            height={118}
            showUserDot={false}
            pins={[{ id: activeVendor.id, name: activeVendor.name, status: 'terpilih', x: 50, y: 42 }]}
            selectedPinId={activeVendor.id}
          />

          <div style={{ textAlign: 'center', fontWeight: 900, fontSize: '14.5px', margin: '12px 0 9px' }}>
            {activeVendor.name} masih di sini?
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '14px' }}>
            <button type="button" className="kl-btn kl-btn-primary" style={{ height: '38px' }} onClick={() => handleCheckIn(true)}>
              Ya, masih
            </button>
            <button type="button" className="kl-btn kl-btn-outline" style={{ height: '38px' }} onClick={() => handleCheckIn(false)}>
              Sudah pindah
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '10px' }}>
            <div className="kl-avatar-stack">
              <span className="kl-avatar-circle" style={{ background: '#EBD6C2', zIndex: 1 }}>RP</span>
              <span className="kl-avatar-circle" style={{ background: '#FDE8B0', zIndex: 2 }}>AD</span>
              <span className="kl-avatar-circle" style={{ background: '#EFEAE5', zIndex: 3 }}>BS</span>
            </div>
            <strong style={{ fontSize: '13px' }}>{checkInCount} check-in hari ini</strong>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
            {checkIns.slice(0, 4).map((ci) => (
              <div
                key={ci.id}
                className="kl-card"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', padding: '8px 10px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                  <span className="kl-avatar-circle" style={{ background: ci.bg, borderColor: '#FAF7F4', flexShrink: 0 }}>
                    {ci.initials}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: '12px' }}>{ci.name}</div>
                    <div style={{ fontSize: '10.5px', color: '#5C534D', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {ci.note}
                    </div>
                  </div>
                </div>
                <span style={{ fontSize: '10px', color: '#7D746D', flexShrink: 0 }}>{ci.time}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // 16: Beranda Penjual
    if (screenId === '16') {
      const statusOptions = [
        { val: 'Buka', bg: '#2E7D4F', text: '#FFFFFF' },
        { val: 'Tutup', bg: '#D64533', text: '#FFFFFF' },
        { val: 'Pindah', bg: '#E8A92A', text: '#2A180B' },
      ];

      return (
        <div className="kl-scroll">
          <div className="kl-topbar">
            <h2 className="kl-title-lg" style={{ fontSize: '20px' }}>Halo, Aruna Coffee</h2>
            <button
              type="button"
              className="kl-icon-btn"
              aria-label="Notifikasi penjual"
              onClick={() => go('19')}
            >
              <Bell size={16} />
              <span className="kl-notif-dot" />
            </button>
          </div>

          <div className="kl-card" style={{ padding: '12px', marginBottom: '12px' }}>
            <div style={{ fontSize: '10.5px', fontWeight: 800, color: '#8A5530', letterSpacing: '0.05em', marginBottom: '8px' }}>
              STATUS HARI INI
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '7px', marginBottom: '8px' }}>
              {statusOptions.map((opt) => {
                const isSelected = sellerStatus === opt.val;
                return (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => {
                      setSellerStatus(opt.val);
                      if (opt.val === 'Pindah') {
                        go('25', 'Pilih titik lokasi pindah lapak!');
                      } else {
                        notify(`Status lapak diubah menjadi ${opt.val.toUpperCase()}.`);
                      }
                    }}
                    style={{
                      height: '34px',
                      borderRadius: '999px',
                      border: `1.2px solid ${isSelected ? opt.bg : '#DDD6CF'}`,
                      background: isSelected ? opt.bg : '#FFFFFF',
                      color: isSelected ? opt.text : '#2A180B',
                      fontWeight: 800,
                      fontSize: '12px',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {opt.val}
                  </button>
                );
              })}
            </div>
            <p style={{ fontSize: '11px', color: '#5C534D' }}>{statusHelperText}</p>
          </div>

          <div className="kl-section-row" style={{ marginTop: '4px' }}>
            <span className="kl-section-title">Lokasi: {sellerArea}</span>
            <button
              type="button"
              className="kl-link-sm"
              onClick={() => go('25')}
            >
              Ubah
            </button>
          </div>

          <MadiunMapCanvas
            height={102}
            showUserDot={false}
            pins={[
              {
                id: 'aruna',
                name: stallName,
                status: sellerStatus === 'Tutup' ? 'tutup' : 'terpilih',
                x: 50,
                y: 44,
              },
            ]}
            selectedPinId="aruna"
            expandMode="expand"
            onToggleExpand={() => go('25')}
          />

          <div className="kl-card" style={{ marginTop: '12px', padding: '12px' }}>
            <div style={{ fontWeight: 800, fontSize: '12.5px', marginBottom: '7px' }}>Catatan untuk pelanggan</div>
            <textarea
              className="kl-textarea"
              style={{ background: '#FFF6DD', borderColor: '#FDE8B0', color: '#503608' }}
              value={sellerNote}
              onChange={(e) => setSellerNote(e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
              <button
                type="button"
                className="kl-btn kl-btn-primary kl-btn-sm"
                onClick={() => go('20', 'Catatan untuk pelanggan diperbarui & tampil di Detail Lapak!')}
              >
                Kirim
              </button>
            </div>
          </div>
        </div>
      );
    }

    // 17: Tambah Menu
    if (screenId === '17') {
      const toggleFlavor = (fl) => {
        setNewMenuFlavors((prev) =>
          prev.includes(fl) ? prev.filter((item) => item !== fl) : [...prev, fl],
        );
      };

      const saveMenu = () => {
        const cleanName = newMenuName.trim();
        if (!cleanName) {
          notify('Masukkan nama menu terlebih dahulu.');
          return;
        }
        setMenus((prev) => [
          ...prev,
          {
            id: `m-${Date.now()}`,
            name: cleanName,
            flavors: newMenuFlavors.length ? newMenuFlavors : ['manis'],
            price: newMenuPrice.trim() || 'Rp12rb',
            isNew: true,
            variant: 'caramel',
          },
        ]);
        go('16', `Menu "${cleanName}" tersimpan dengan badge BARU otomatis!`);
      };

      return (
        <div className="kl-scroll">
          <div className="kl-topbar">
            <div className="kl-topbar-left">
              <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('16')}>
                <ChevronLeft size={18} />
              </button>
              <h2 className="kl-title-md">Tambah menu</h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => notify('Pratinjau foto minuman siap diunggah (JPG/PNG maks. 5 MB).')}
            style={{
              width: '100%',
              background: '#F7EEE6',
              border: '1.5px dashed #D9B391',
              borderRadius: '14px',
              padding: '18px 12px',
              textAlign: 'center',
              cursor: 'pointer',
              marginBottom: '12px',
            }}
          >
            <Camera size={24} color="#8A5530" style={{ margin: '0 auto 5px' }} />
            <div style={{ fontWeight: 800, fontSize: '12.5px', color: '#8A5530' }}>Ambil / pilih foto</div>
            <div style={{ fontSize: '10.5px', color: '#5C534D' }}>Maks. 5 MB · JPG atau PNG</div>
          </button>

          <div className="kl-field-group">
            <label className="kl-label" htmlFor="kl-menu-name">Nama menu</label>
            <div className="kl-input-box">
              <input
                id="kl-menu-name"
                type="text"
                value={newMenuName}
                onChange={(e) => setNewMenuName(e.target.value)}
              />
            </div>
          </div>

          <div className="kl-field-group">
            <label className="kl-label" htmlFor="kl-menu-price">Harga</label>
            <div className="kl-input-box">
              <input
                id="kl-menu-price"
                type="text"
                value={newMenuPrice}
                onChange={(e) => setNewMenuPrice(e.target.value)}
              />
            </div>
          </div>

          <div className="kl-field-group">
            <span className="kl-label">Rasa</span>
            <div className="kl-chip-row">
              {['manis', 'pahit', 'creamy', 'segar'].map((fl) => (
                <button
                  key={fl}
                  type="button"
                  className={`kl-chip ${newMenuFlavors.includes(fl) ? 'active' : ''}`}
                  onClick={() => toggleFlavor(fl)}
                >
                  {fl}
                </button>
              ))}
            </div>
          </div>

          <div className="kl-note-box" style={{ margin: '12px 0' }}>
            <Tag size={14} color="#78510C" style={{ flexShrink: 0, marginTop: '1px' }} />
            <span>Badge “Baru” muncul otomatis pada menu baru.</span>
          </div>

          <button
            type="button"
            className="kl-link-sm"
            style={{ fontSize: '11.5px', color: '#5C534D', marginBottom: '10px', display: 'inline-block' }}
            onClick={() => go('31')}
          >
            Menu aktif: <strong style={{ color: '#2A180B', textDecoration: 'underline' }}>{menus.length}</strong> · Kelola katalog →
          </button>

          <button type="button" className="kl-btn kl-btn-primary" onClick={saveMenu}>
            Simpan menu
          </button>
        </div>
      );
    }

    // 18: Atur Jadwal (Clean 10px spacing on Minggu · Libur!)
    if (screenId === '18') {
      const toggleDayOff = (idx) => {
        setSchedule((prev) =>
          prev.map((row, i) =>
            i === idx
              ? {
                  ...row,
                  off: !row.off,
                  hours: !row.off ? 'Libur' : '16.00–21.00',
                  area: !row.off ? '-' : 'Alun-alun',
                }
              : row,
          ),
        );
      };

      return (
        <div className="kl-scroll">
          <div className="kl-topbar">
            <div className="kl-topbar-left">
              <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('16')}>
                <ChevronLeft size={18} />
              </button>
              <h2 className="kl-title-md">Atur jadwal</h2>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginBottom: '12px' }}>
            {schedule.map((row, idx) => (
              <div
                key={row.day}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '58px 1fr 1fr',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span style={{ fontWeight: 700, fontSize: '11.5px', color: '#2A180B' }}>{row.fullDay}</span>
                <button
                  type="button"
                  onClick={() => toggleDayOff(idx)}
                  style={{
                    height: '32px',
                    borderRadius: '10px',
                    border: '1px solid #DDD6CF',
                    background: row.off ? '#EFEAE5' : '#FFFFFF',
                    color: '#2A180B',
                    fontSize: '11px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    padding: '0 8px',
                    textAlign: 'left',
                  }}
                >
                  {row.hours}
                </button>
                <div
                  style={{
                    height: '32px',
                    borderRadius: '10px',
                    border: '1px solid #DDD6CF',
                    background: row.off ? '#EFEAE5' : '#FFFFFF',
                    color: '#2A180B',
                    fontSize: '11px',
                    padding: '0 8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{row.area}</span>
                  <ChevronRight size={12} color="#7D746D" style={{ transform: 'rotate(90deg)', flexShrink: 0 }} />
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: '#F3ECE4', borderRadius: '12px', padding: '9px 11px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#5C534D', marginBottom: '12px' }}>
            <Clock size={14} color="#8A5530" style={{ flexShrink: 0 }} />
            <span>Pelanggan melihat jadwal ini di profil lapakmu.</span>
          </div>

          <button
            type="button"
            className="kl-btn kl-btn-primary"
            onClick={() => go('16', 'Jadwal mingguan tersimpan & langsung sinkron ke profil pembeli!')}
          >
            Simpan jadwal
          </button>
        </div>
      );
    }

    // 19: Komunitas Penjual (Clean card text wrapping!)
    if (screenId === '19') {
      const sendCommunityPost = () => {
        const clean = communityDraft.trim();
        if (!clean) {
          notify('Tulis info singkat untuk sesama penjual terlebih dahulu.');
          return;
        }
        setCommunityPosts((prev) => [
          {
            id: `p-${Date.now()}`,
            initials: 'AC',
            bg: '#E3F2E8',
            author: 'Aruna Coffee',
            time: 'Baru saja',
            text: clean,
          },
          ...prev,
        ]);
        setCommunityDraft('');
        notify('Info komunitas berhasil dibagikan ke sesama penjual!');
      };

      return (
        <div className="kl-scroll">
          <div className="kl-topbar">
            <div className="kl-topbar-left">
              <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('16')}>
                <ChevronLeft size={18} />
              </button>
              <h2 className="kl-title-md">Komunitas</h2>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '16px' }}>
            {communityPosts.map((post) => (
              <div
                key={post.id}
                className="kl-card kl-card-click"
                role="button"
                tabIndex={0}
                style={{ padding: '10px 12px' }}
                onClick={() => go('29')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    go('29');
                  }
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '9px' }}>
                  <span
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: post.bg,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '10.5px',
                      flexShrink: 0,
                    }}
                  >
                    {post.initials}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                      <strong style={{ fontSize: '12px' }}>{post.author}</strong>
                      <span style={{ fontSize: '10px', color: '#7D746D' }}>{post.time}</span>
                    </div>
                    <p style={{ fontSize: '11.5px', color: '#3F2412', marginTop: '3px', wordBreak: 'break-word' }}>
                      {post.text}
                    </p>
                    <button
                      type="button"
                      className="kl-link-sm"
                      style={{ marginTop: '5px', fontSize: '11px' }}
                      onClick={(e) => {
                        e.stopPropagation();
                        go('29');
                      }}
                    >
                      Balas
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="kl-input-box kl-search-pill" style={{ flex: 1 }}>
              <input
                type="text"
                value={communityDraft}
                onChange={(e) => setCommunityDraft(e.target.value)}
                placeholder="Bagikan info..."
              />
              <Camera size={15} color="#8A5530" style={{ flexShrink: 0 }} />
            </div>
            <button
              type="button"
              aria-label="Kirim pesan komunitas"
              onClick={sendCommunityPost}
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
              <Send size={15} />
            </button>
          </div>
        </div>
      );
    }

    // 21-32: Extended IA & HMW Screens
    if (Number(screenId) >= 21) {
      return renderExtraScreen(screenId, {
        go,
        notify,
        openVendorDetail,
        activeVendor,
        vendorsCatalog: allVendorsCatalog,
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
      });
    }

    // 20: Profil Penjual
    return (
      <div className="kl-scroll">
        <div className="kl-topbar">
          <div className="kl-topbar-left">
            <button type="button" className="kl-icon-btn" aria-label="Kembali" onClick={() => go('16')}>
              <ChevronLeft size={18} />
            </button>
            <h2 className="kl-title-md">Profil Lapak</h2>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
          <CoffeeCupThumb variant="caramel" size={56} radius={28} />
          <div>
            <div style={{ fontWeight: 900, fontSize: '16px' }}>{stallName}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11.5px', margin: '2px 0 4px' }}>
              <Star size={12} fill="#E8A92A" color="#E8A92A" /> <strong>4,8</strong>
            </div>
            <span className={`kl-pill-status ${sellerBadgeClass}`}>● {sellerStatus}</span>
          </div>
        </div>

        <button
          type="button"
          className="kl-btn kl-btn-outline"
          style={{ height: '35px', marginBottom: '12px', fontSize: '12px' }}
          onClick={() => go('26')}
        >
          Edit profil lapak
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '7px', marginBottom: '12px' }}>
          <button
            type="button"
            className="kl-card-click"
            onClick={() => go('09')}
            style={{ background: '#F3ECE4', border: 'none', borderRadius: '12px', padding: '9px 6px', textAlign: 'center' }}
          >
            <div style={{ fontWeight: 900, fontSize: '17px', color: '#58341B' }}>210</div>
            <div style={{ fontSize: '10.5px', color: '#5C534D' }}>Ulasan</div>
          </button>
          <button
            type="button"
            className="kl-card-click"
            onClick={() => go('32')}
            style={{ background: '#FFF6DD', border: 'none', borderRadius: '12px', padding: '9px 6px', textAlign: 'center' }}
          >
            <div style={{ fontWeight: 900, fontSize: '17px', color: '#78510C' }}>#2</div>
            <div style={{ fontSize: '10.5px', color: '#78510C' }}>Peringkat</div>
          </button>
          <button
            type="button"
            className="kl-card-click"
            onClick={() => go('31')}
            style={{ background: '#F3ECE4', border: 'none', borderRadius: '12px', padding: '9px 6px', textAlign: 'center' }}
          >
            <div style={{ fontWeight: 900, fontSize: '17px', color: '#58341B' }}>{menus.length}</div>
            <div style={{ fontSize: '10.5px', color: '#5C534D' }}>Menu</div>
          </button>
        </div>

        <div className="kl-card" style={{ padding: 0, overflow: 'hidden', marginBottom: '12px' }}>
          {[
            { icon: Camera, label: 'Foto & info lapak', action: () => go('26') },
            { icon: Store, label: 'Kelola menu', action: () => go('31') },
            { icon: Calendar, label: 'Jadwal mingguan', action: () => go('18') },
            { icon: Trophy, label: 'Peringkat di area saya', action: () => go('32') },
            { icon: MessageSquare, label: 'Komunitas penjual', action: () => go('19') },
            { icon: Settings, label: 'Pengaturan', action: () => go('30') },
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
                  padding: '9px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  color: '#2A180B',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '9px' }}>
                  <Icon size={14} color="#8A5530" /> {row.label}
                </span>
                <ChevronRight size={14} color="#7D746D" />
              </button>
            );
          })}
        </div>

        <button type="button" className="kl-btn kl-btn-danger" onClick={() => go('03', 'Keluar ke layar Login Penjual.')}>
          <LogOut size={15} /> Keluar
        </button>
      </div>
    );
  };

  const showPembeliNav = PEMBELI_NAV_IDS.has(screenId);
  const showPenjualNav = PENJUAL_NAV_IDS.has(screenId);
  const pembeliActiveTab =
    screenId === '12'
      ? '12'
      : screenId === '13'
        ? '13'
        : screenId === '14' || screenId === '22' || screenId === '23' || screenId === '24'
          ? '14'
          : '06';
  const penjualActiveTab =
    screenId === '17' || screenId === '31'
      ? '17'
      : screenId === '18'
        ? '18'
        : screenId === '19' || screenId === '29'
          ? '19'
          : screenId === '20' || screenId === '26' || screenId === '30' || screenId === '32' || screenId === '33'
            ? '20'
            : '16';

  return (
    <div className="kl-app" style={previewOnly ? { pointerEvents: 'none', userSelect: 'none' } : undefined}>
      <PhoneStatusBar />
      {renderScreen()}
      {showPembeliNav && <PembeliBottomNav activeTab={pembeliActiveTab} onNavigate={(t) => go(t)} />}
      {showPenjualNav && <PenjualBottomNav activeTab={penjualActiveTab} onNavigate={(t) => go(t)} />}
    </div>
  );
}
