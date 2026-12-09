import { useState, useEffect } from 'react';
import { FiX, FiUser } from 'react-icons/fi';

const IDLE_SEQUENCE = [
  { frame: 0, ms: 550 },
  { frame: 1, ms: 220 },
  { frame: 2, ms: 320 },
  { frame: 1, ms: 220 },
  { frame: 0, ms: 600 },
  { frame: 4, ms: 240 },
  { frame: 5, ms: 420 },
  { frame: 0, ms: 500 },
  { frame: 3, ms: 160 },
  { frame: 0, ms: 320 },
];

export default function SpriteCompanion() {
  const [frame, setFrame] = useState(0);
  const [minimized, setMinimized] = useState(false);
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
    if (minimized || reducedMotion) {
      return;
    }

    let step = 0;
    let timerId;

    const tick = () => {
      const current = IDLE_SEQUENCE[step];
      setFrame(current.frame);
      step = (step + 1) % IDLE_SEQUENCE.length;
      timerId = window.setTimeout(tick, current.ms);
    };

    timerId = window.setTimeout(tick, IDLE_SEQUENCE[0].ms);
    return () => window.clearTimeout(timerId);
  }, [minimized, reducedMotion]);

  const activeFrame = minimized || reducedMotion ? 0 : frame;

  if (minimized) {
    return (
      <button
        type="button"
        className="sprite-restore-btn"
        onClick={() => setMinimized(false)}
        aria-label="Show animated character"
        title="Show character"
      >
        <FiUser size={16} />
      </button>
    );
  }

  return (
    <aside className="sprite-companion" aria-label="Interactive character companion">
      <a href="#contact" className="sprite-speech-bubble">
        Let&apos;s build something!
      </a>

      <button
        type="button"
        className="sprite-close-btn"
        onClick={() => setMinimized(true)}
        aria-label="Minimize character"
        title="Minimize"
      >
        <FiX size={12} />
      </button>

      <a
        href="#contact"
        className="sprite-figure-link"
        aria-label="Let's build something! Jump to contact section"
      >
        <div
          className="sprite-figure"
          style={{ backgroundPosition: `${activeFrame * 20}% 0%` }}
          role="img"
          aria-label="Animated pixel character of Gowthaman KL"
        />
      </a>
    </aside>
  );
}
