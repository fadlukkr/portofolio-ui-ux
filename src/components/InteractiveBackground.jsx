import { useEffect, useRef } from 'react';

const PALETTES = {
  dark: {
    auraOuter: 'rgba(232, 169, 42, 0.24)',
    auraMid: 'rgba(196, 112, 42, 0.10)',
    auraInner: 'rgba(253, 232, 176, 0.16)',
    nebulaOuter: 'rgba(196, 112, 42, 0.14)',
    nebulaMid: 'rgba(232, 169, 42, 0.05)',
    particlePrimary: [253, 232, 176], // #FDE8B0
    particleSecondary: [232, 169, 42], // #E8A92A
    threadCursor: [253, 232, 176],
    threadPartner: [232, 169, 42],
    ripple: [253, 232, 176],
    baseAlphaRange: [0.22, 0.65],
    auraRadius: 295,
    nebulaRadius: 340,
    maxThreadAlpha: 0.28,
  },
  light: {
    auraOuter: 'rgba(232, 169, 42, 0.17)',
    auraMid: 'rgba(201, 140, 24, 0.065)',
    auraInner: 'rgba(253, 232, 176, 0.20)',
    nebulaOuter: 'rgba(201, 140, 24, 0.08)',
    nebulaMid: 'rgba(138, 85, 48, 0.03)',
    particlePrimary: [138, 85, 48], // #8A5530
    particleSecondary: [201, 140, 24], // #C98C18
    threadCursor: [138, 85, 48],
    threadPartner: [201, 140, 24],
    ripple: [138, 85, 48],
    baseAlphaRange: [0.18, 0.45],
    auraRadius: 265,
    nebulaRadius: 340,
    maxThreadAlpha: 0.22,
  },
  'kopi-light': {
    auraOuter: 'rgba(232, 169, 42, 0.18)',
    auraMid: 'rgba(138, 85, 48, 0.08)',
    auraInner: 'rgba(253, 232, 176, 0.16)',
    nebulaOuter: 'rgba(138, 85, 48, 0.09)',
    nebulaMid: 'rgba(232, 169, 42, 0.04)',
    particlePrimary: [138, 85, 48], // #8A5530
    particleSecondary: [201, 140, 24], // #C98C18
    threadCursor: [138, 85, 48],
    threadPartner: [201, 140, 24],
    ripple: [138, 85, 48],
    baseAlphaRange: [0.20, 0.48],
    auraRadius: 270,
    nebulaRadius: 340,
    maxThreadAlpha: 0.24,
  },
};

function rgba(rgb, alpha) {
  return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`;
}

function createParticles(width, height, palette) {
  const isNarrow = width < 640;
  const maxCount = isNarrow ? 22 : height > 1400 ? 72 : 54;
  const minCount = isNarrow ? 14 : 26;
  const count = Math.max(minCount, Math.min(maxCount, Math.round((width * height) / 28000)));
  const [minA, maxA] = palette.baseAlphaRange;

  return Array.from({ length: count }, (_, idx) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.28,
    vy: -(0.14 + Math.random() * 0.34),
    radius: 1.15 + Math.random() * 1.45,
    baseAlpha: minA + Math.random() * (maxA - minA),
    rgb: idx % 3 === 0 ? palette.particleSecondary : palette.particlePrimary,
    phase: Math.random() * Math.PI * 2,
  }));
}

export default function InteractiveBackground({ variant = 'light', fixed = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const palette = PALETTES[variant] || PALETTES.light;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    const specks = [];
    const ripples = [];

    const pointer = {
      targetX: 0,
      targetY: 0,
      x: 0,
      y: 0,
      trailX: 0,
      trailY: 0,
      lastSpawnX: null,
      lastSpawnY: null,
      active: false,
      glowAlpha: 0,
    };

    let isVisible = fixed ? true : false;
    let rafId = null;
    let lastTime = performance.now();

    const syncSize = () => {
      const targetEl = fixed ? document.documentElement : canvas.parentElement || canvas;
      const rect = fixed
        ? { width: window.innerWidth, height: window.innerHeight }
        : targetEl.getBoundingClientRect();

      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

      if (nextW === width && nextH === height && nextDpr === dpr) return;

      width = nextW;
      height = nextH;
      dpr = nextDpr;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = createParticles(width, height, palette);
      if (reducedMotion) {
        drawFrame(0, true);
      }
    };

    const mapClientPoint = (clientX, clientY) => {
      if (fixed) {
        return {
          x: clientX,
          y: clientY,
          inside: clientX >= 0 && clientY >= 0 && clientX <= width && clientY <= height,
        };
      }
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const pad = 60;
      const inside = x >= -pad && y >= -pad && x <= rect.width + pad && y <= rect.height + pad;
      return { x, y, inside, strictInside: x >= 0 && y >= 0 && x <= rect.width && y <= rect.height };
    };

    const onPointerMove = (e) => {
      if (reducedMotion || e.pointerType === 'touch') return;
      const mapped = mapClientPoint(e.clientX, e.clientY);
      if (!mapped.inside) {
        pointer.active = false;
        return;
      }

      if (!pointer.active && pointer.glowAlpha < 0.05) {
        pointer.x = mapped.x;
        pointer.y = mapped.y;
        pointer.trailX = mapped.x;
        pointer.trailY = mapped.y;
      }

      pointer.targetX = mapped.x;
      pointer.targetY = mapped.y;
      pointer.active = true;

      if (pointer.lastSpawnX === null) {
        pointer.lastSpawnX = mapped.x;
        pointer.lastSpawnY = mapped.y;
        return;
      }

      const dx = mapped.x - pointer.lastSpawnX;
      const dy = mapped.y - pointer.lastSpawnY;
      if (Math.hypot(dx, dy) > 7) {
        pointer.lastSpawnX = mapped.x;
        pointer.lastSpawnY = mapped.y;
        specks.push({
          x: mapped.x + (Math.random() - 0.5) * 8,
          y: mapped.y + (Math.random() - 0.5) * 8,
          vx: dx * 0.025 + (Math.random() - 0.5) * 0.25,
          vy: -(0.35 + Math.random() * 0.45),
          size: 1.4 + Math.random() * 1.6,
          life: 1,
          rgb: Math.random() > 0.35 ? palette.particlePrimary : palette.particleSecondary,
        });
        if (specks.length > 26) {
          specks.shift();
        }
      }
    };

    const onPointerDown = (e) => {
      if (reducedMotion) return;
      const mapped = mapClientPoint(e.clientX, e.clientY);
      const isInside = fixed ? mapped.inside : mapped.strictInside;
      if (!isInside) return;

      ripples.push({
        x: mapped.x,
        y: mapped.y,
        radius: 10,
        maxRadius: 135,
        alpha: 0.32,
      });
      if (ripples.length > 6) {
        ripples.shift();
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    function drawFrame(now, staticOnly = false) {
      if (!width || !height) return;
      const dt = Math.min((now - lastTime) / 16.667, 2.5);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      if (!staticOnly) {
        const targetAlpha = pointer.active ? 1 : 0;
        pointer.glowAlpha += (targetAlpha - pointer.glowAlpha) * 0.09 * dt;
        pointer.x += (pointer.targetX - pointer.x) * 0.11 * dt;
        pointer.y += (pointer.targetY - pointer.y) * 0.11 * dt;
        pointer.trailX += (pointer.targetX - pointer.trailX) * 0.042 * dt;
        pointer.trailY += (pointer.targetY - pointer.trailY) * 0.042 * dt;
      }

      // 1. Dual Liquid Crema Cursor Aura (Slow Trailing Nebula + Primary Spotlight)
      if (!staticOnly && pointer.glowAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = pointer.glowAlpha;

        const nebulaGrad = ctx.createRadialGradient(
          pointer.trailX,
          pointer.trailY,
          0,
          pointer.trailX,
          pointer.trailY,
          palette.nebulaRadius,
        );
        nebulaGrad.addColorStop(0, palette.nebulaOuter);
        nebulaGrad.addColorStop(0.5, palette.nebulaMid);
        nebulaGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = nebulaGrad;
        ctx.beginPath();
        ctx.arc(pointer.trailX, pointer.trailY, palette.nebulaRadius, 0, Math.PI * 2);
        ctx.fill();

        const outerGrad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          palette.auraRadius,
        );
        outerGrad.addColorStop(0, palette.auraOuter);
        outerGrad.addColorStop(0.45, palette.auraMid);
        outerGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = outerGrad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, palette.auraRadius, 0, Math.PI * 2);
        ctx.fill();

        const innerGrad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 120);
        innerGrad.addColorStop(0, palette.auraInner);
        innerGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = innerGrad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 120, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 2. Update Particles + Cursor Orbital Drift
      const timeSec = now * 0.001;
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!staticOnly) {
          p.x += (p.vx + Math.sin(timeSec * 0.7 + p.phase) * 0.12) * dt;
          p.y += p.vy * dt;

          if (pointer.glowAlpha > 0.02) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0.5 && dist < 175) {
              const force = (1 - dist / 175) * 0.55 * pointer.glowAlpha * dt;
              p.x += (dx / dist) * force * 0.9 - (dy / dist) * force * 0.45;
              p.y += (dy / dist) * force * 0.9 + (dx / dist) * force * 0.45;
            }
          }

          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
        }
      }

      // 3. Constellation Hairline Threads (Partner + Cursor)
      ctx.lineWidth = 0.75;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        let cursorDist = Infinity;
        if (!staticOnly && pointer.glowAlpha > 0.02) {
          cursorDist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (cursorDist < 155) {
            const threadAlpha = (1 - cursorDist / 155) * palette.maxThreadAlpha * pointer.glowAlpha;
            ctx.strokeStyle = rgba(palette.threadCursor, threadAlpha);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 120) {
            const boost = cursorDist < 165 ? 1.5 : 0.7;
            const pairAlpha = Math.min(palette.maxThreadAlpha, (1 - d / 120) * 0.14 * boost);
            ctx.strokeStyle = rgba(palette.threadPartner, pairAlpha);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const proximityBoost = cursorDist < 175 ? (1 - cursorDist / 175) * 0.35 * pointer.glowAlpha : 0;
        const pointAlpha = Math.min(0.9, a.baseAlpha + proximityBoost);
        ctx.fillStyle = rgba(a.rgb, pointAlpha);
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius + proximityBoost * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Delicate Cursor Motion Trail Specks (~0.75s fade)
      for (let i = specks.length - 1; i >= 0; i -= 1) {
        const s = specks[i];
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.life -= (dt * 16.667) / 750;
        if (s.life <= 0) {
          specks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = rgba(s.rgb, s.life * 0.55);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * (0.6 + s.life * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Kopi Link Signature Radar Click Ripples
      ctx.lineWidth = 1.25;
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const r = ripples[i];
        r.radius += 2.6 * dt;
        const progress = r.radius / r.maxRadius;
        r.alpha = Math.max(0, (1 - progress) * 0.32);
        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = rgba(palette.ripple, r.alpha);
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    const step = (now) => {
      rafId = null;
      if (!isVisible || document.hidden || reducedMotion) return;
      drawFrame(now);
      rafId = window.requestAnimationFrame(step);
    };

    const startLoop = () => {
      if (reducedMotion || document.hidden || !isVisible || rafId !== null) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(step);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const onMotionChange = (e) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        stopLoop();
        drawFrame(performance.now(), true);
      } else {
        startLoop();
      }
    };

    syncSize();

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined' && !fixed && canvas.parentElement) {
      resizeObserver = new ResizeObserver(syncSize);
      resizeObserver.observe(canvas.parentElement);
    }
    window.addEventListener('resize', syncSize);

    let intersectionObserver = null;
    if (!fixed && typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible) {
              startLoop();
            } else {
              stopLoop();
            }
          });
        },
        { threshold: 0.01 },
      );
      intersectionObserver.observe(canvas);
    } else {
      isVisible = true;
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibilityChange);
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', onMotionChange);
    }

    if (reducedMotion) {
      drawFrame(performance.now(), true);
    } else {
      startLoop();
    }

    return () => {
      stopLoop();
      if (resizeObserver) resizeObserver.disconnect();
      if (intersectionObserver) intersectionObserver.disconnect();
      window.removeEventListener('resize', syncSize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (motionQuery.removeEventListener) {
        motionQuery.removeEventListener('change', onMotionChange);
      }
    };
  }, [variant, fixed]);

  return (
    <canvas
      ref={canvasRef}
      className={`interactive-bg-canvas ${fixed ? 'fixed' : ''}`.trim()}
      aria-hidden="true"
    />
  );
}
