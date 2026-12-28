import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, Minimize2, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import GoogleBadgeIcon from './GoogleBadgeIcon';

const MINIMIZED_KEY = 'enea_review_widget_minimized';

export default function GoogleReviewReminder({ ready, onOpenModal }) {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const [showPill, setShowPill] = useState(false);

  useEffect(() => {
    if (!ready) return;
    setShowPill(true);

    let wasMinimized = false;
    try {
      wasMinimized = sessionStorage.getItem(MINIMIZED_KEY) === 'true';
    } catch {
      wasMinimized = false;
    }
    if (wasMinimized) return;

    const timer = setTimeout(() => {
      setExpanded(true);
    }, 4500);

    const onScroll = () => {
      if (window.scrollY > 240) {
        setExpanded(true);
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [ready]);

  const handleMinimize = () => {
    try {
      sessionStorage.setItem(MINIMIZED_KEY, 'true');
    } catch {
      // ignore
    }
    setExpanded(false);
  };

  if (!showPill) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 48,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '10px',
      }}
    >
      <AnimatePresence mode="wait">
        {expanded ? (
          <motion.aside
            key="review-expanded"
            aria-label="Google review reminder"
            initial={{ opacity: 0, y: 28, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.92 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: 'min(calc(100vw - 32px), 348px)',
              background:
                'radial-gradient(circle at 90% 10%, rgba(251,191,36,0.16) 0%, rgba(22,25,20,0.97) 58%)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(251, 191, 36, 0.45)',
              borderRadius: '24px',
              padding: '18px 20px',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.7), 0 0 36px rgba(251, 191, 36, 0.14)',
              position: 'relative',
            }}
          >
            <button
              type="button"
              onClick={handleMinimize}
              aria-label={t.reviewWidget.reminderLater}
              title={t.reviewWidget.reminderLater}
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                border: '1px solid rgba(243, 239, 230, 0.12)',
                backgroundColor: 'rgba(243, 239, 230, 0.06)',
                color: 'rgba(243, 239, 230, 0.75)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Minimize2 size={13} />
            </button>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingRight: '26px' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#fbbf24', fontWeight: 600 }}>
                <GoogleBadgeIcon size={15} />
                <span>{t.reviewWidget.reminderBadge}</span>
              </div>

              <div style={{ display: 'flex', gap: '3px' }}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} size={15} fill="#fbbf24" color="#fbbf24" />
                ))}
              </div>

              <h4 style={{ fontSize: '16px', fontWeight: 600, color: '#f3efe6', lineHeight: 1.25 }}>
                {t.reviewWidget.reminderTitle}
              </h4>

              <p style={{ fontSize: '13px', color: 'rgba(243, 239, 230, 0.68)', lineHeight: 1.5 }}>
                {t.reviewWidget.reminderBody}
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '14px' }}>
              <button
                type="button"
                onClick={() => {
                  handleMinimize();
                  onOpenModal();
                }}
                className="btn btn-sm"
                style={{
                  flex: 1,
                  padding: '10px 14px',
                  fontSize: '13px',
                  fontWeight: 600,
                  background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                  color: '#0b0c0a',
                }}
              >
                <Star size={14} fill="#0b0c0a" color="#0b0c0a" />
                <span>{t.reviewWidget.reminderCta}</span>
              </button>

              <Link
                to="/reviews"
                onClick={handleMinimize}
                className="btn btn-secondary btn-sm"
                style={{ padding: '10px 12px', fontSize: '12px' }}
              >
                <span>{t.nav.reviews}</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </motion.aside>
        ) : (
          <motion.button
            key="review-pill"
            type="button"
            aria-label={t.reviewWidget.reminderPillLabel}
            onClick={() => setExpanded(true)}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              borderRadius: '100px',
              backgroundColor: 'rgba(22, 25, 20, 0.94)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(251, 191, 36, 0.5)',
              color: '#f3efe6',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 14px 34px rgba(0, 0, 0, 0.55), 0 0 24px rgba(251, 191, 36, 0.2)',
            }}
          >
            <GoogleBadgeIcon size={16} />
            <Star size={14} fill="#fbbf24" color="#fbbf24" />
            <span>{t.reviewWidget.reminderPillLabel}</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
