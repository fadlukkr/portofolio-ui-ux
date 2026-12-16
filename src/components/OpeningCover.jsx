import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import InteractiveBackground from './InteractiveBackground';

export default function OpeningCover({ theme = 'kopi' }) {
  const trackRef = useRef(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (motionQuery?.matches) {
      el.style.setProperty('--p', '0');
      return undefined;
    }

    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const rect = el.getBoundingClientRect();
      const runway = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / runway));
      el.style.setProperty('--p', p.toFixed(4));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  const scrollToHero = () => {
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
  };

  const isLightMode = theme === 'light';

  return (
    <section
      id="opening"
      ref={trackRef}
      className="opening-cover-track"
      style={{ '--p': '0' }}
      aria-label="Sampul pembuka portofolio Kopi Link"
    >
      <div className="opening-cover-sticky">
        <div className="opening-cover-panel">
          <InteractiveBackground variant={isLightMode ? 'light' : 'dark'} />
          <div className="opening-cover-glow" aria-hidden="true" />
          <div className="opening-cover-dots" aria-hidden="true" />

          <div className="opening-cover-content">
            <div className="opening-cover-emblem" aria-hidden="true">
              <span className="opening-radar-ring ring-1" />
              <span className="opening-radar-ring ring-2" />
              <span className="opening-radar-ring ring-3" />
              <div className="opening-cover-mark">
                <svg width="58" height="58" viewBox="0 0 64 64" fill="none">
                  <circle
                    cx="32"
                    cy="32"
                    r="30"
                    fill="#8A5530"
                    stroke={isLightMode ? 'rgba(42, 24, 11, 0.22)' : 'rgba(253, 232, 176, 0.42)'}
                    strokeWidth="2"
                  />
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
              </div>
            </div>

            <span className="opening-cover-kicker">UI/UX CASE STUDY · KOTA MADIUN · 2026</span>

            <h1 className="opening-cover-title">
              <span className="opening-word-left">Kopi</span>
              <span className="opening-word-right">link</span>
            </h1>

            <p className="opening-cover-tagline">Temukan, Kunjungi, Nikmati.</p>

            <p className="opening-cover-author">
              Oleh Firdaus Ilham Fadhlurrahman · 254311047 · Kelas 3B
            </p>
          </div>

          <button
            type="button"
            className="opening-scroll-cue"
            onClick={scrollToHero}
            aria-label="Gulir ke atas untuk masuk ke studi kasus"
          >
            <span className="opening-mouse-pill" aria-hidden="true">
              <span className="opening-mouse-dot" />
            </span>
            <span>Gulir ke atas untuk masuk</span>
            <ChevronDown size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
