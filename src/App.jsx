import { useEffect, useState } from 'react';
import InteractiveBackground from './components/InteractiveBackground';
import Navbar from './components/Navbar';
import OpeningIntro from './components/OpeningIntro';
import HeroSection from './components/HeroSection';
import OverviewSection from './components/OverviewSection';
import EmpathizeSection from './components/EmpathizeSection';
import DefineSection from './components/DefineSection';
import IdeateSection from './components/IdeateSection';
import PrototypeSection from './components/PrototypeSection';
import TestSection from './components/TestSection';
import CreatorFooterSection from './components/CreatorFooterSection';
import LightboxModal from './components/LightboxModal';

const THEME_META_COLORS = {
  kopi: '#170D07',
  light: '#FAF8F5',
  dark: '#0F0906',
};

function getInitialTheme() {
  if (typeof document !== 'undefined') {
    const t = document.documentElement.dataset.theme;
    if (t === 'light' || t === 'dark' || t === 'kopi') return t;
  }
  return 'kopi';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [introDone, setIntroDone] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const [activeProtoScreen, setActiveProtoScreen] = useState('00');
  const [lightboxItems, setLightboxItems] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('kopilink-theme', theme);
    } catch {
      // ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', THEME_META_COLORS[theme] || THEME_META_COLORS.kopi);
    }
  }, [theme]);

  const openLightbox = (items, initialIndex = 0) => {
    setLightboxItems(items);
    setLightboxIndex(initialIndex);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const bgVariant = theme === 'dark' ? 'dark' : theme === 'light' ? 'light' : 'kopi-light';

  return (
    <div>
      {!introDone && <OpeningIntro theme={theme} onComplete={() => setIntroDone(true)} />}
      <div className="ambient-aurora-bg" aria-hidden="true">
        <span className="aurora-orb orb-1" />
        <span className="aurora-orb orb-2" />
        <span className="aurora-orb orb-3" />
      </div>
      <InteractiveBackground variant={bgVariant} fixed />
      <Navbar theme={theme} onChangeTheme={setTheme} />
      <main className={`site-main ${introDone ? 'intro-ready' : 'intro-pending'}`}>
        <HeroSection theme={theme} onSelectScreen={setActiveProtoScreen} />
        <OverviewSection theme={theme} />
        <EmpathizeSection />
        <DefineSection />
        <IdeateSection onOpenLightbox={openLightbox} />
        <PrototypeSection
          theme={theme}
          activeScreenId={activeProtoScreen}
          onSelectScreen={setActiveProtoScreen}
          onOpenLightbox={openLightbox}
        />
        <TestSection />
        <CreatorFooterSection />
      </main>
      <LightboxModal
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
