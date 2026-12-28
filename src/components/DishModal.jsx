import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Wine, Sparkles, X, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function DishModal({ dish, onClose }) {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!dish) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dish, onClose]);

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9975,
            backgroundColor: 'rgba(7, 8, 7, 0.84)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '580px',
              backgroundColor: '#161914',
              border: '1px solid rgba(243, 239, 230, 0.14)',
              borderRadius: '28px',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 32px 84px rgba(0, 0, 0, 0.72)',
            }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={t.menu.modalClose}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                zIndex: 3,
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: 'rgba(7, 8, 7, 0.65)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(243, 239, 230, 0.18)',
                color: '#f3efe6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={17} />
            </button>

            <div style={{ position: 'relative', height: '260px', overflow: 'hidden' }}>
              <img
                src={dish.image}
                alt={lang === 'sq' ? dish.nameSq : dish.nameEn}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(7,8,7,0.08) 25%, #161914 100%)',
                }}
              />
              {(dish.badgeEn || dish.badgeSq) && (
                <div className="pill-badge" style={{ position: 'absolute', top: '16px', left: '16px' }}>
                  <span className="sage-dot" />
                  <span>{lang === 'sq' ? dish.badgeSq : dish.badgeEn}</span>
                </div>
              )}
            </div>

            <div style={{ padding: '24px 28px 28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '16px' }}>
                <h3 className="h3-display" style={{ fontSize: '28px' }}>
                  {lang === 'sq' ? dish.nameSq : dish.nameEn}
                </h3>
                <div style={{ textAlign: 'right' }}>
                  <span className="price-serif" style={{ fontSize: '28px' }}>
                    {dish.price}
                  </span>
                  {(dish.unitEn || dish.unitSq) && (
                    <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)' }}>
                      {lang === 'sq' ? dish.unitSq : dish.unitEn}
                    </span>
                  )}
                </div>
              </div>

              <p className="body-md">{lang === 'sq' ? dish.descSq : dish.descEn}</p>

              {(dish.notesEn || dish.notesSq) && (
                <div
                  style={{
                    backgroundColor: 'rgba(243, 239, 230, 0.03)',
                    border: '1px solid rgba(243, 239, 230, 0.08)',
                    borderRadius: '18px',
                    padding: '14px 16px',
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '12px',
                      fontWeight: 500,
                      color: '#8fa876',
                      marginBottom: '6px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                    }}
                  >
                    <Sparkles size={13} />
                    <span>{t.menu.modalCatchNote}</span>
                  </div>
                  <p className="body-sm">{lang === 'sq' ? dish.notesSq : dish.notesEn}</p>
                </div>
              )}

              {(dish.pairingEn || dish.pairingSq) && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    padding: '12px 16px',
                    borderRadius: '16px',
                    backgroundColor: 'rgba(143, 168, 118, 0.08)',
                    border: '1px solid rgba(143, 168, 118, 0.22)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Wine size={18} color="#8fa876" />
                    <div>
                      <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>
                        {t.menu.modalPairing}
                      </div>
                      <div style={{ fontSize: '14px', fontWeight: 500, color: '#f3efe6' }}>
                        {lang === 'sq' ? dish.pairingSq : dish.pairingEn}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '4px' }}>
                <Link
                  to="/reservation"
                  onClick={onClose}
                  className="btn btn-primary btn-lg"
                  style={{ flex: 1 }}
                >
                  <Calendar size={16} />
                  <span>{t.menu.modalReserveDish}</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
