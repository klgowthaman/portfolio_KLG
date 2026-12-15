import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';

const paragraphs = [
  "I'm Gowthaman KL, an independent software developer passionate about building technology that solves practical problems.",
  'My work goes beyond writing code. I enjoy understanding how things work, identifying problems, exploring possible solutions, and transforming ideas into functional software.',
  "I've worked on different types of projects, including business management systems, enterprise software, booking platforms, and automation solutions. Each project gives me an opportunity to explore new challenges and build something useful.",
  "I believe good software isn't just about features or technology. It's about solving the right problem, simplifying complex processes, and creating solutions that make a real difference.",
];

const TOTAL_WORDS = paragraphs.reduce((sum, p) => sum + p.split(' ').length, 0);
const MAGNIFY_RADIUS = 200;
const MAX_SCALE_BOOST = 0.45;

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });
  const wordRefs = useRef([]);
  const pointerRafRef = useRef(0);
  const [magnify, setMagnify] = useState(() =>
    Array.from({ length: TOTAL_WORDS }, () => ({ scale: 1, y: 0 }))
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

  const applyPointerPosition = (clientX, clientY) => {
    if (reducedMotion) return;

    if (pointerRafRef.current) return;
    pointerRafRef.current = window.requestAnimationFrame(() => {
      pointerRafRef.current = 0;
      const next = wordRefs.current.map((node) => {
        if (!node) return { scale: 1, y: 0 };
        const rect = node.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(clientX - cx, clientY - cy);

        if (dist >= MAGNIFY_RADIUS) {
          return { scale: 1, y: 0 };
        }

        const strength = Math.pow(1 - dist / MAGNIFY_RADIUS, 1.4);
        return {
          scale: Number((1 + MAX_SCALE_BOOST * strength).toFixed(3)),
          y: Number((-8 * strength).toFixed(2)),
        };
      });
      setMagnify(next);
    });
  };

  const handlePointerMove = (e) => {
    applyPointerPosition(e.clientX, e.clientY);
  };

  const handleTouchMove = (e) => {
    const touch = e.touches[0];
    if (touch) {
      applyPointerPosition(touch.clientX, touch.clientY);
    }
  };

  const handlePointerLeave = () => {
    if (pointerRafRef.current) {
      window.cancelAnimationFrame(pointerRafRef.current);
      pointerRafRef.current = 0;
    }
    setMagnify(Array.from({ length: TOTAL_WORDS }, () => ({ scale: 1, y: 0 })));
  };

  let wordCounter = 0;

  return (
    <section className="section" id="about" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container" ref={ref}>
        <div className="about-split">
          <div className={`about-left fade-up${inView ? ' visible' : ''}`}>
            <span className="section-label">About Me</span>
            <h2 className="section-title about-heading">Who Am I?</h2>
            <h3 className="about-lead">
              I turn ideas and real-world problems into software solutions.
            </h3>
          </div>

          <div
            className="about-right"
            onPointerDown={handlePointerMove}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerLeave}
            onPointerCancel={handlePointerLeave}
            onPointerLeave={handlePointerLeave}
            onTouchStart={handleTouchMove}
            onTouchMove={handleTouchMove}
            onTouchEnd={handlePointerLeave}
          >
            <div className="about-paragraphs">
              {paragraphs.map((para, pIdx) => {
                const words = para.split(' ');
                return (
                  <p className="about-text" key={pIdx}>
                    {words.map((word, wIdx) => {
                      const idx = wordCounter++;
                      const m = magnify[idx] || { scale: 1, y: 0 };
                      const isMagnified = !reducedMotion && m.scale > 1.01;
                      return (
                        <span key={wIdx}>
                          <span
                            ref={(el) => {
                              wordRefs.current[idx] = el;
                            }}
                            className={`about-word${inView ? ' revealed' : ''}${isMagnified ? ' is-magnified' : ''}`}
                            style={{
                              transitionDelay: inView ? `${idx * 18}ms, 0ms` : '0ms, 0ms',
                              transform: reducedMotion
                                ? undefined
                                : `translate3d(0, ${m.y}px, 0) scale(${m.scale})`,
                              zIndex: isMagnified ? 2 : 1,
                            }}
                          >
                            <span
                              className="about-word-float"
                              style={{ animationDelay: `${(idx % 6) * 120}ms` }}
                            >
                              {word}
                            </span>
                          </span>
                          {wIdx < words.length - 1 ? ' ' : ''}
                        </span>
                      );
                    })}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
