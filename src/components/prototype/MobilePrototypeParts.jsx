import { useEffect, useRef, useState } from 'react';
import {
  BatteryFull,
  CalendarDays,
  Heart,
  Home,
  Map as MapIcon,
  Maximize2,
  Minimize2,
  Trophy,
  User,
  Users,
  Wifi,
} from 'lucide-react';

export function ScaledPhonePreview({ children }) {
  const wrapRef = useRef(null);
  const [scale, setScale] = useState(0.74);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;

    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setScale(w / 320);
      }
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="kl-scaled-wrap">
      <div
        className="kl-scaled-canvas"
        style={{ transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

export function PhoneStatusBar() {
  return (
    <div className="kl-statusbar" aria-hidden="true">
      <span>09:41</span>
      <span className="kl-statusbar-icons">
        <span style={{ display: 'inline-flex', alignItems: 'flex-end', gap: '1.5px', height: '9px' }}>
          <span style={{ width: '2px', height: '4px', background: '#2A180B', borderRadius: '1px' }} />
          <span style={{ width: '2px', height: '6px', background: '#2A180B', borderRadius: '1px' }} />
          <span style={{ width: '2px', height: '8px', background: '#2A180B', borderRadius: '1px' }} />
          <span style={{ width: '2px', height: '9px', background: '#2A180B', borderRadius: '1px' }} />
        </span>
        <Wifi size={11} strokeWidth={2.4} />
        <BatteryFull size={13} strokeWidth={2.2} />
      </span>
    </div>
  );
}

export function KopiPinLogo({ size = 56 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#8A5530" stroke="#EBD6C2" strokeWidth="2.5" />
      <path
        d="M32 13C23.7157 13 17 19.6274 17 27.8049C17 37.9268 32 51 32 51C32 51 47 37.9268 47 27.8049C47 19.6274 39.2843 13 32 13Z"
        fill="#FFFFFF"
      />
      <path
        d="M24 25H37V31.2C37 34.1823 34.5823 36.6 31.6 36.6H29.4C26.4177 36.6 24 34.1823 24 31.2V25Z"
        fill="#8A5530"
      />
      <path
        d="M37 26.4H38.6C40.0359 26.4 41.2 27.5641 41.2 29C41.2 30.4359 40.0359 31.6 38.6 31.6H37"
        stroke="#8A5530"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M27.5 19.5V22.5M30.8 18.5V22.5M34.1 19.5V22.5"
        stroke="#8A5530"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CoffeeCupThumb({ variant = 'latte', size = 40, radius = 10 }) {
  const palettes = {
    latte: 'linear-gradient(145deg, #F3DFC8 0%, #D4A982 100%)',
    caramel: 'linear-gradient(145deg, #FDE8B0 0%, #E0A858 100%)',
    espresso: 'linear-gradient(145deg, #EBD6C2 0%, #B8845A 100%)',
  };

  return (
    <div
      style={{
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: `${radius}px`,
        background: palettes[variant] || palettes.latte,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        border: '1px solid rgba(138, 85, 48, 0.14)',
      }}
      aria-hidden="true"
    >
      <svg width={Math.round(size * 0.54)} height={Math.round(size * 0.54)} viewBox="0 0 24 24" fill="none">
        <path
          d="M5 10H15.5V15C15.5 17.76 13.26 20 10.5 20H10C7.24 20 5 17.76 5 15V10Z"
          stroke="#704424"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M15.5 11.5H17C18.38 11.5 19.5 12.62 19.5 14C19.5 15.38 18.38 16.5 17 16.5H15.5" stroke="#704424" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M8 5V7.2M10.5 4V7.2M13 5V7.2" stroke="#704424" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function MapDropPin({ color = '#8A5530', selected = false, size = 26 }) {
  const scale = selected ? 1.15 : 1;
  return (
    <svg
      width={Math.round(size * scale)}
      height={Math.round(size * 1.38 * scale)}
      viewBox="0 0 26 36"
      fill="none"
      style={{
        filter: selected ? 'drop-shadow(0 4px 8px rgba(42,24,11,0.32))' : 'drop-shadow(0 2px 5px rgba(42,24,11,0.2))',
        transition: 'transform 0.15s ease',
      }}
      aria-hidden="true"
    >
      <path
        d="M13 1C6.37 1 1 6.32 1 12.88C1 21.74 13 34.5 13 34.5C13 34.5 25 21.74 25 12.88C25 6.32 19.63 1 13 1Z"
        fill={color}
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
      <path d="M8.7 10.2H16.3V13.8C16.3 15.79 14.69 17.4 12.7 17.4H12.3C10.31 17.4 8.7 15.79 8.7 13.8V10.2Z" fill="#FFFFFF" />
      <path d="M16.3 11.2H17.3C18.07 11.2 18.7 11.83 18.7 12.6C18.7 13.37 18.07 14 17.3 14H16.3" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

const defaultMapPins = [
  { id: 'more', name: 'More Coffee', status: 'terpilih', x: 52, y: 34 },
  { id: 'aruna', name: 'Aruna Coffee', status: 'buka', x: 74, y: 54 },
  { id: 'teman', name: 'Teman Coffee', status: 'buka', x: 24, y: 32 },
  { id: 'saujana', name: 'Kopi Saujana', status: 'tutup', x: 84, y: 24 },
];

export function MadiunMapCanvas({
  height = 128,
  pins = defaultMapPins,
  selectedPinId = 'more',
  onSelectPin,
  showUserDot = true,
  showRoute = false,
  expandMode = null, // 'expand' | 'collapse' | null
  onToggleExpand,
  statusFilter = 'ALL',
}) {
  const pinColor = (pin) => {
    if (pin.id === selectedPinId && pins.length > 1) return '#E8A92A';
    if (pin.status === 'terpilih') return '#E8A92A';
    if (pin.status === 'tutup') return '#7D746D';
    return '#8A5530';
  };

  const visiblePins =
    statusFilter === 'ALL'
      ? pins
      : pins.filter((p) => (statusFilter === 'terpilih' ? p.id === selectedPinId || p.status === 'terpilih' : p.status === statusFilter));

  return (
    <div className="kl-map-box" style={{ height: `${height}px` }}>
      {/* Clean stylized Madiun city map */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 320 200"
        preserveAspectRatio="none"
        style={{ position: 'absolute', inset: 0 }}
        aria-hidden="true"
      >
        <rect width="320" height="200" fill="#EFE9E0" />
        {/* Park area */}
        <rect x="208" y="10" width="102" height="68" rx="14" fill="#DCE6CF" />
        {/* River / water band */}
        <rect x="0" y="168" width="320" height="32" fill="#D5E5ED" />
        {/* Streets */}
        <path d="M58 0 L76 200" stroke="#FFFFFF" strokeWidth="10" />
        <path d="M148 0 L172 200" stroke="#FFFFFF" strokeWidth="7" />
        <path d="M244 0 L226 200" stroke="#FFFFFF" strokeWidth="11" />
        <path d="M0 54 L320 82" stroke="#FFFFFF" strokeWidth="8" />
        <path d="M0 128 L320 112" stroke="#FFFFFF" strokeWidth="9" />
        <path d="M96 92 L288 38" stroke="#FFFFFF" strokeWidth="5" />
        {showRoute && (
          <path
            d="M126 164 L122 122 L236 114 L236 62"
            stroke="#8A5530"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="2 8"
          />
        )}
      </svg>

      {/* Pulsing user position */}
      {showUserDot && (
        <div className="kl-user-pulse" style={{ left: '40%', top: '82%' }} aria-hidden="true">
          <div className="kl-user-pulse-dot" />
        </div>
      )}

      {/* Map pins */}
      {visiblePins.map((pin) => (
        <button
          key={pin.id}
          type="button"
          onClick={() => onSelectPin && onSelectPin(pin.id)}
          title={pin.name}
          aria-label={`Pilih pin ${pin.name}`}
          style={{
            position: 'absolute',
            left: `${pin.x}%`,
            top: `${pin.y}%`,
            transform: 'translate(-50%, -88%)',
            background: 'none',
            border: 'none',
            padding: 0,
            cursor: onSelectPin ? 'pointer' : 'default',
            zIndex: pin.id === selectedPinId ? 4 : 2,
          }}
        >
          <MapDropPin
            color={pinColor(pin)}
            selected={pin.id === selectedPinId}
            size={pins.length === 1 ? 30 : 23}
          />
        </button>
      ))}

      {/* Expand / Collapse corner control */}
      {expandMode && onToggleExpand && (
        <button
          type="button"
          onClick={onToggleExpand}
          aria-label={expandMode === 'expand' ? 'Buka Peta Penuh' : 'Kembali ke Beranda'}
          style={{
            position: 'absolute',
            right: '10px',
            bottom: '10px',
            width: '34px',
            height: '34px',
            borderRadius: '10px',
            background: '#FFFFFF',
            border: '1px solid #DDD6CF',
            color: '#2A180B',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(42,24,11,0.14)',
            zIndex: 5,
          }}
        >
          {expandMode === 'expand' ? <Maximize2 size={15} /> : <Minimize2 size={15} />}
        </button>
      )}
    </div>
  );
}

export function PembeliBottomNav({ activeTab, onNavigate }) {
  const tabs = [
    { id: '06', label: 'Beranda', icon: Home },
    { id: '13', label: 'Favorit', icon: Heart },
    { id: '12', label: 'Peringkat', icon: Trophy },
    { id: '14', label: 'Profil', icon: User },
  ];

  return (
    <div className="kl-bottom-nav-wrap">
      <div className="kl-bottom-nav kl-nav-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              className={`kl-nav-item ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onNavigate(tab.id)}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PenjualBottomNav({ activeTab, onNavigate }) {
  const tabs = [
    { id: '16', label: 'Beranda', icon: Home },
    { id: '17', label: 'Menu', icon: MapIcon },
    { id: '18', label: 'Jadwal', icon: CalendarDays },
    { id: '19', label: 'Komunitas', icon: Users },
    { id: '20', label: 'Profil', icon: User },
  ];

  return (
    <div className="kl-bottom-nav-wrap">
      <div className="kl-bottom-nav kl-nav-5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              className={`kl-nav-item ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onNavigate(tab.id)}
            >
              <Icon size={15} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
