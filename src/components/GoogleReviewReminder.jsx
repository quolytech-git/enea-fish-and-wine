import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, X, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SNOOZE_KEY = 'enea_review_reminder_snooze_until';
const DISMISS_KEY = 'enea_review_reminder_dismissed';

export default function GoogleReviewReminder({ ready, onOpenModal }) {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ready) return;

    try {
      if (localStorage.getItem(DISMISS_KEY) === 'true') return;
      const snoozeUntil = Number(localStorage.getItem(SNOOZE_KEY) || 0);
      if (Date.now() < snoozeUntil) return;
    } catch {
      // continue showing if storage blocked
    }

    const timer = setTimeout(() => {
      setVisible(true);
    }, 9000);

    const onScroll = () => {
      if (window.scrollY > 360) {
        setVisible(true);
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [ready]);

  const handleSnooze = () => {
    try {
      // Snooze for 24 hours
      localStorage.setItem(SNOOZE_KEY, String(Date.now() + 24 * 60 * 60 * 1000));
    } catch {
      // ignore
    }
    setVisible(false);
  };

  const handleDismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, 'true');
    } catch {
      // ignore
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Google review reminder"
          initial={{ opacity: 0, y: 36, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.94 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'fixed',
            bottom: '22px',
            right: '22px',
            zIndex: 48,
            width: 'calc(100vw - 32px)',
            maxWidth: '348px',
            backgroundColor: 'rgba(22, 25, 20, 0.94)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            border: '1px solid rgba(143, 168, 118, 0.32)',
            borderRadius: '22px',
            padding: '18px 20px',
            boxShadow: '0 22px 54px rgba(0, 0, 0, 0.6)',
          }}
        >
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss Google review reminder"
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              border: 'none',
              backgroundColor: 'rgba(243, 239, 230, 0.06)',
              color: 'rgba(243, 239, 230, 0.6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={14} />
          </button>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingRight: '20px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', fontSize: '12px', color: '#8fa876', fontWeight: 500 }}>
              <span className="sage-dot sage-dot--pulse" />
              <span>{t.reviewWidget.reminderBadge}</span>
            </div>

            <div style={{ display: 'flex', gap: '3px' }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} size={14} fill="#8fa876" color="#8fa876" />
              ))}
            </div>

            <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#f3efe6', lineHeight: 1.25 }}>
              {t.reviewWidget.reminderTitle}
            </h4>

            <p style={{ fontSize: '13px', color: 'rgba(243, 239, 230, 0.64)', lineHeight: 1.5 }}>
              {t.reviewWidget.reminderBody}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '14px' }}>
            <button
              type="button"
              onClick={() => {
                setVisible(false);
                onOpenModal();
              }}
              className="btn btn-primary btn-sm"
              style={{ flex: 1, padding: '10px 14px', fontSize: '13px' }}
            >
              <Star size={14} fill="#0b0c0a" color="#0b0c0a" />
              <span>{t.reviewWidget.reminderCta}</span>
            </button>

            <button
              type="button"
              onClick={handleSnooze}
              className="btn btn-secondary btn-sm"
              style={{ padding: '10px 12px', fontSize: '12px' }}
              title={t.reviewWidget.reminderLater}
            >
              <Clock size={13} />
              <span>{t.reviewWidget.reminderLater}</span>
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
