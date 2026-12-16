import { useCallback, useEffect, useRef, useState } from 'react';

export default function OpeningIntro({ theme = 'kopi', onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const doneRef = useRef(false);
  const timersRef = useRef({ rafId: null, exitTimer: null, doneTimer: null });

  const restoreScroll = () => {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  };

  const finishNow = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    restoreScroll();
    onCompleteRef.current?.();
  }, []);

  const handleSkip = useCallback(() => {
    if (doneRef.current) return;
    const t = timersRef.current;
    if (t.rafId !== null) window.cancelAnimationFrame(t.rafId);
    if (t.exitTimer) window.clearTimeout(t.exitTimer);
    if (t.doneTimer) window.clearTimeout(t.doneTimer);
    setProgress(100);
    setExiting(true);
    restoreScroll();
    t.doneTimer = window.setTimeout(finishNow, 520);
  }, [finishNow]);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reduced) {
      finishNow();
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const startTime = performance.now();
    const duration = 1450;
    const t = timersRef.current;

    const tick = (now) => {
      const elapsed = Math.min(1, Math.max(0, (now - startTime) / duration));
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setProgress(Math.min(100, Math.round(eased * 100)));
      if (elapsed < 1) {
        t.rafId = window.requestAnimationFrame(tick);
      } else {
        t.rafId = null;
      }
    };

    t.rafId = window.requestAnimationFrame(tick);

    t.exitTimer = window.setTimeout(() => {
      setProgress(100);
      setExiting(true);
      document.body.style.overflow = prevOverflow;
    }, 1550);

    t.doneTimer = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      if (!doneRef.current) {
        doneRef.current = true;
        onCompleteRef.current?.();
      }
    }, 2180);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      if (t.rafId !== null) window.cancelAnimationFrame(t.rafId);
      if (t.exitTimer) window.clearTimeout(t.exitTimer);
      if (t.doneTimer) window.clearTimeout(t.doneTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [finishNow, handleSkip]);

  const isLight = theme === 'light';
  const paddedProgress = `${String(progress).padStart(2, '0')}%`;

  return (
    <div
      className={`opening-intro ${isLight ? 'is-light' : ''} ${exiting ? 'is-exiting' : ''}`.trim()}
      role="status"
      aria-label="Memuat portofolio studi kasus UI/UX Kopi Link"
    >
      <div className="opening-ambient-glow" aria-hidden="true" />
      <div className="opening-dot-field" aria-hidden="true" />

      <div className="opening-top">
        <span className="opening-top-label">PORTFOLIO · 2026</span>
        <button
          type="button"
          className="opening-skip-btn"
          onClick={handleSkip}
          aria-label="Lewati animasi pembuka"
        >
          Lewati
        </button>
      </div>

      <div className="opening-center">
        <div className="opening-emblem-wrap" aria-hidden="true">
          <span className="opening-radar-ring ring-1" />
          <span className="opening-radar-ring ring-2" />
          <span className="opening-radar-ring ring-3" />
          <div className="opening-logo-mark">
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
              <circle
                cx="32"
                cy="32"
                r="30"
                fill="#8A5530"
                stroke={isLight ? 'rgba(42, 24, 11, 0.2)' : 'rgba(253, 232, 176, 0.4)'}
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

        <div className="opening-mask">
          <h1 className="opening-wordmark">
            Kopi <span>link</span>
          </h1>
        </div>

        <div className="opening-mask">
          <p className="opening-tagline">Temukan, Kunjungi, Nikmati.</p>
        </div>

        <div className="opening-progress-wrap">
          <div className="opening-progress-track">
            <div className="opening-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="opening-meta-row">
            <span>UI/UX CASE STUDY · KOTA MADIUN</span>
            <span className="opening-counter">{paddedProgress}</span>
          </div>
        </div>
      </div>

      <div className="opening-bottom">
        <span>Firdaus Ilham Fadhlurrahman · 254311047 · Kelas 3B</span>
      </div>
    </div>
  );
}
