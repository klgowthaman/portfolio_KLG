import { useState, useEffect, useRef } from 'react';
import { FiX, FiUser, FiMail, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';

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

export default function SpriteCompanion({ contactOpen, setContactOpen }) {
  const popupRef = useRef(null);
  const companionRef = useRef(null);
  const [frame, setFrame] = useState(0);
  const [minimized, setMinimized] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ submitting: false, submitted: false, error: null });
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

  useEffect(() => {
    if (!contactOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setContactOpen(false);
      }
    };
    const onPointerDown = (e) => {
      const target = e.target;
      if (
        popupRef.current?.contains(target) ||
        companionRef.current?.contains(target) ||
        target.closest?.('.nav-contact-btn')
      ) {
        return;
      }
      setContactOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [contactOpen, setContactOpen]);

  const activeFrame = minimized || reducedMotion ? 0 : frame;
  const isMinimized = minimized && !contactOpen;

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ submitting: false, submitted: true, error: null });

    const subject = encodeURIComponent(`Portfolio Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n\n` +
      `Message:\n${formData.message}`
    );

    window.location.href = `mailto:klgowthaman86@gmail.com?subject=${subject}&body=${body}`;
    setFormData({ name: '', email: '', message: '' });

    window.setTimeout(() => {
      setStatus((prev) => ({ ...prev, submitted: false }));
    }, 5000);
  };

  if (isMinimized) {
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
    <>
      {contactOpen && (
        <div
          ref={popupRef}
          className="sprite-contact-popup"
          role="dialog"
          aria-modal="false"
          aria-label="Contact Gowthaman KL"
        >
          <div className="sprite-popup-header">
            <div>
              <h3>Get In Touch</h3>
            </div>
            <button
              type="button"
              className="sprite-popup-close"
              onClick={() => setContactOpen(false)}
              aria-label="Close contact popup"
            >
              <FiX size={16} />
            </button>
          </div>

          <form className="sprite-popup-form" onSubmit={handleSubmit}>
            <div className="sprite-popup-row">
              <div className="form-group">
                <label htmlFor="popup-name">Name</label>
                <input
                  type="text"
                  id="popup-name"
                  name="name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="popup-email">Email</label>
                <input
                  type="email"
                  id="popup-email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="popup-message">Message</label>
              <textarea
                id="popup-message"
                name="message"
                placeholder="What's on your mind?"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn-primary sprite-popup-submit"
              disabled={status.submitting}
            >
              <FiSend /> {status.submitting ? 'Sending...' : status.submitted ? 'Sent!' : 'Send Message'}
            </button>

            {status.submitted && (
              <p className="sprite-popup-feedback success">
                Thank you! Your message has been sent successfully.
              </p>
            )}
            {status.error && (
              <p className="sprite-popup-feedback error">{status.error}</p>
            )}
          </form>

          <div className="sprite-popup-links">
            <a href="mailto:klgowthaman86@gmail.com" className="sprite-popup-pill">
              <FiMail /> klgowthaman86@gmail.com
            </a>
            <a
              href="https://github.com/klgowthaman"
              className="sprite-popup-pill"
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub /> GitHub
            </a>
            <a
              href="https://linkedin.com/in/gowthaman-kl"
              className="sprite-popup-pill"
              target="_blank"
              rel="noreferrer"
            >
              <FiLinkedin /> LinkedIn
            </a>
          </div>
        </div>
      )}

      <aside
        ref={companionRef}
        className="sprite-companion"
        aria-label="Interactive character companion"
      >
        {!contactOpen && (
          <button
            type="button"
            className="sprite-speech-bubble"
            onClick={() => setContactOpen(true)}
          >
            Let&apos;s build something!
          </button>
        )}

        <button
          type="button"
          className="sprite-close-btn"
          onClick={() => {
            setContactOpen(false);
            setMinimized(true);
          }}
          aria-label="Minimize character"
          title="Minimize"
        >
          <FiX size={12} />
        </button>

        <button
          type="button"
          className="sprite-figure-link"
          onClick={() => setContactOpen((prev) => !prev)}
          aria-expanded={contactOpen}
          aria-label={contactOpen ? 'Close contact popup' : 'Open contact popup'}
        >
          <div
            className="sprite-figure"
            style={{ backgroundPosition: `${activeFrame * 20}% 0%` }}
            role="img"
            aria-label="Animated pixel character of Gowthaman KL"
          />
        </button>
      </aside>
    </>
  );
}
