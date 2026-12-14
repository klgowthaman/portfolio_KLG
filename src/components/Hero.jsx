import { useEffect, useRef, useState } from 'react';

const HERO_TEXT = 'Gowthaman KL';
const MAGNET_RADIUS = 210;
const MAX_PULL = 18;

function getGradientColor(index, total) {
  const t = total <= 1 ? 0 : index / (total - 1);
  // Static dark-to-light brown gradient: #26170E -> #7A4B2A
  const r = Math.round(38 + (122 - 38) * t);
  const g = Math.round(23 + (75 - 23) * t);
  const b = Math.round(14 + (42 - 14) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

export default function Hero() {
  const heroRef = useRef(null);
  const letterRefs = useRef([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [offsets, setOffsets] = useState(() =>
    HERO_TEXT.split('').map(() => ({ x: 0, y: 0, scale: 1, rotate: 0 }))
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;

    const updateProgress = () => {
      const el = heroRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      setScrollProgress(raw);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateProgress();
      });
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const pointerRafRef = useRef(0);

  const handlePointerMove = (e) => {
    if (reducedMotion || e.pointerType === 'touch') return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (pointerRafRef.current) return;
    pointerRafRef.current = window.requestAnimationFrame(() => {
      pointerRafRef.current = 0;
      const next = HERO_TEXT.split('').map((char, idx) => {
        if (char === ' ') return { x: 0, y: 0, scale: 1, rotate: 0 };
        const node = letterRefs.current[idx];
        if (!node) return { x: 0, y: 0, scale: 1, rotate: 0 };

        const rect = node.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = clientX - cx;
        const dy = clientY - cy;
        const dist = Math.hypot(dx, dy);

        if (dist >= MAGNET_RADIUS || dist === 0) {
          return { x: 0, y: 0, scale: 1, rotate: 0 };
        }

        const strength = Math.pow(1 - dist / MAGNET_RADIUS, 1.5);
        const pullX = (dx / dist) * MAX_PULL * strength;
        const pullY = (dy / dist) * MAX_PULL * strength;
        const scaleAmt = 1 + 0.12 * strength;
        const rotateDeg = (dx / MAGNET_RADIUS) * 9 * strength;

        return {
          x: Number(pullX.toFixed(2)),
          y: Number(pullY.toFixed(2)),
          scale: Number(scaleAmt.toFixed(3)),
          rotate: Number(rotateDeg.toFixed(2)),
        };
      });
      setOffsets(next);
    });
  };

  const handlePointerLeave = () => {
    if (pointerRafRef.current) {
      window.cancelAnimationFrame(pointerRafRef.current);
      pointerRafRef.current = 0;
    }
    setOffsets(HERO_TEXT.split('').map(() => ({ x: 0, y: 0, scale: 1, rotate: 0 })));
  };

  const progress = reducedMotion ? 0 : scrollProgress;
  // Smooth zoom-through expand & blur dissolve on scroll
  const eased = 1 - Math.pow(1 - progress, 2.4);
  const scale = 1 + eased * 0.65;
  const blurPx = Math.pow(progress, 1.25) * 14;
  const opacity = Math.max(0, 1 - Math.pow(progress / 0.85, 1.35));

  return (
    <section
      className="hero"
      id="hero"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="hero-sticky">
        <div className="container">
          <div className="hero-inner">
            <div
              className="hero-content"
              style={
                reducedMotion
                  ? undefined
                  : {
                      transform: `scale(${scale.toFixed(4)})`,
                      filter: `blur(${blurPx.toFixed(2)}px)`,
                      opacity: Number(opacity.toFixed(3)),
                    }
              }
            >
              <h1 className="hero-name" aria-label={HERO_TEXT}>
                <span aria-hidden="true">
                  {HERO_TEXT.split('').map((char, idx) =>
                    char === ' ' ? (
                      <span key={idx} className="hero-letter-space">
                        {' '}
                      </span>
                    ) : (
                      <span
                        key={idx}
                        className="hero-letter"
                        style={{ animationDelay: `${idx * 110}ms` }}
                      >
                        <span
                          className="hero-letter-float"
                          style={{ animationDelay: `${idx * 160}ms` }}
                        >
                          <span
                            ref={(el) => {
                              letterRefs.current[idx] = el;
                            }}
                            className="hero-letter-magnet"
                            style={{
                              color: getGradientColor(idx, HERO_TEXT.length),
                              transform: reducedMotion
                                ? undefined
                                : `translate3d(${offsets[idx].x}px, ${offsets[idx].y}px, 0) scale(${offsets[idx].scale}) rotate(${offsets[idx].rotate}deg)`,
                            }}
                          >
                            {char}
                          </span>
                        </span>
                      </span>
                    )
                  )}
                </span>
              </h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
