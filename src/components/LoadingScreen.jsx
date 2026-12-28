import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { criticalHomeImages } from '../data/media';

export default function LoadingScreen({ onComplete }) {
  const { t } = useLanguage();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    let cancelled = false;
    let imagesReady = false;
    let finished = false;

    const preloadPromise = Promise.all(
      criticalHomeImages.map(
        (src) =>
          new Promise((resolve) => {
            const img = new Image();
            img.src = src;
            const done = () => resolve();
            img.onload = () => {
              if (typeof img.decode === 'function') {
                img.decode().then(done).catch(done);
              } else {
                done();
              }
            };
            img.onerror = done;
          })
      )
    );

    const maxWait = new Promise((resolve) => setTimeout(resolve, 2600));
    Promise.race([preloadPromise, maxWait]).then(() => {
      imagesReady = true;
    });

    const minDuration = 1150;
    const stepMs = 30;
    let elapsed = 0;

    const finish = () => {
      if (finished || cancelled) return;
      finished = true;
      setProgress(100);
      setTimeout(() => {
        if (cancelled) return;
        setVisible(false);
        setTimeout(() => {
          onCompleteRef.current?.();
        }, 760);
      }, 150);
    };

    const timer = setInterval(() => {
      elapsed += stepMs;
      const basePct = Math.min(92, Math.round((elapsed / minDuration) * 92));
      setProgress((prev) => Math.max(prev, basePct));

      if (elapsed >= minDuration && (imagesReady || elapsed >= 2600)) {
        clearInterval(timer);
        finish();
      }
    }, stepMs);

    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  const handleSkip = () => {
    setProgress(100);
    setVisible(false);
    setTimeout(() => onCompleteRef.current?.(), 500);
  };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="editorial-loader"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: '#070807',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '28px',
            overflow: 'hidden',
          }}
        >
          {/* Ambient radial glow matching Gastronova sage token */}
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.12, 1], opacity: [0.38, 0.62, 0.38] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              width: '520px',
              height: '520px',
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(143,168,118,0.16) 0%, rgba(27,36,23,0.12) 45%, transparent 72%)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '24px',
              maxWidth: '420px',
              width: '100%',
              textAlign: 'center',
            }}
          >
            {/* Animated Circular Emblem */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                backgroundColor: '#f3efe6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 40px rgba(143, 168, 118, 0.28)',
              }}
            >
              <svg width="34" height="34" viewBox="0 0 36 36" fill="none">
                <motion.path
                  d="M6 19C10.5 12.5 19.5 12.5 25.5 19C19.5 25.5 10.5 25.5 6 19Z"
                  stroke="#0b0c0a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                />
                <motion.path
                  d="M25.5 19L30.5 15V23L25.5 19Z"
                  stroke="#0b0c0a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.3, ease: 'easeInOut' }}
                />
                <motion.circle
                  cx="12.5"
                  cy="18.5"
                  r="1.4"
                  fill="#8fa876"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.65 }}
                />
              </svg>
            </motion.div>

            {/* Masked Brand Reveal */}
            <div style={{ overflow: 'hidden', width: '100%' }}>
              <motion.div
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  style={{
                    fontSize: 'clamp(28px, 8vw, 42px)',
                    lineHeight: 1.08,
                    letterSpacing: '-0.03em',
                    color: '#f3efe6',
                    textAlign: 'center',
                    whiteSpace: 'normal',
                  }}
                >
                  Enea&apos;s{' '}
                  <span className="serif-accent" style={{ fontSize: 'clamp(30px, 8.6vw, 46px)' }}>
                    Fish &amp; Wine
                  </span>
                </div>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="eyebrow"
              style={{
                color: 'rgba(243, 239, 230, 0.56)',
                fontSize: 'clamp(10px, 2.8vw, 12px)',
                lineHeight: 1.5,
                textAlign: 'center',
                maxWidth: '100%',
              }}
            >
              {t.loader.subtitle}
            </motion.p>

            {/* Progress Bar & Counter */}
            <div style={{ width: '100%', maxWidth: '280px', marginTop: '6px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '8px',
                  fontSize: '12px',
                  color: 'rgba(243, 239, 230, 0.52)',
                }}
              >
                <span>{t.loader.status}</span>
                <span style={{ color: '#8fa876', fontVariantNumeric: 'tabular-nums', fontWeight: 600 }}>
                  {progress}%
                </span>
              </div>
              <div
                style={{
                  width: '100%',
                  height: '2px',
                  backgroundColor: 'rgba(243, 239, 230, 0.12)',
                  borderRadius: '100px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${progress}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #8fa876 0%, #f3efe6 100%)',
                    transition: 'width 60ms linear',
                  }}
                />
              </div>
            </div>

            <motion.button
              type="button"
              onClick={handleSkip}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="btn btn-secondary btn-sm"
              style={{ marginTop: '8px', fontSize: '12px', padding: '8px 16px' }}
            >
              {t.loader.skip}
            </motion.button>
          </div>

          {/* QuolyTech Subtle Corner Credit */}
          <div
            style={{
              position: 'absolute',
              bottom: '22px',
              fontSize: '11px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'rgba(243, 239, 230, 0.34)',
            }}
          >
            Designed &amp; Engineered by QuolyTech
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
