import { useState } from 'react';
import InteractiveBackground from './components/InteractiveBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import OverviewSection from './components/OverviewSection';
import EmpathizeSection from './components/EmpathizeSection';
import DefineSection from './components/DefineSection';
import IdeateSection from './components/IdeateSection';
import PrototypeSection from './components/PrototypeSection';
import TestSection from './components/TestSection';
import CreatorFooterSection from './components/CreatorFooterSection';
import LightboxModal from './components/LightboxModal';

export default function App() {
  const [activeProtoScreen, setActiveProtoScreen] = useState('00');
  const [lightboxItems, setLightboxItems] = useState([]);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (items, initialIndex = 0) => {
    setLightboxItems(items);
    setLightboxIndex(initialIndex);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  return (
    <div>
      <InteractiveBackground variant="light" fixed />
      <Navbar />
      <main className="site-main">
        <HeroSection onSelectScreen={setActiveProtoScreen} />
        <OverviewSection />
        <EmpathizeSection />
        <DefineSection />
        <IdeateSection onOpenLightbox={openLightbox} />
        <PrototypeSection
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
