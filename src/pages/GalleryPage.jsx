import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { galleryItems } from '../data/galleryData';
import Reveal from '../components/Reveal';
import SmartImage from '../components/SmartImage';

export default function GalleryPage() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [activeIndex, setActiveIndex] = useState(null);

  const visibleItems = useMemo(() => {
    if (filter === 'all') return galleryItems;
    return galleryItems.filter((item) => item.category === filter);
  }, [filter]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % visibleItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, visibleItems.length]);

  const activePhoto = activeIndex !== null ? visibleItems[activeIndex] : null;

  return (
    <>
      <section style={{ padding: '132px 24px 56px', backgroundColor: 'var(--bg-void)', textAlign: 'center' }}>
        <div className="container-main">
          <Reveal style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
            <div className="pill-badge">
              <span className="sage-dot sage-dot--pulse" />
              <span>{t.gallery.eyebrow}</span>
            </div>
            <h1 className="h1-display">
              {t.gallery.titlePre}{' '}
              <span className="serif-italic">{t.gallery.titleItalic}</span>
            </h1>
            <p className="body-lg" style={{ maxWidth: '580px' }}>
              {t.gallery.subtitle}
            </p>
          </Reveal>

          {/* Filter Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', marginTop: '38px' }}>
            {Object.entries(t.gallery.filters).map(([key, label]) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setFilter(key);
                    setActiveIndex(null);
                  }}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '100px',
                    fontSize: '13px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    border: `1px solid ${active ? '#8fa876' : 'rgba(243, 239, 230, 0.14)'}`,
                    backgroundColor: active ? '#8fa876' : 'rgba(243, 239, 230, 0.05)',
                    color: active ? '#0b0c0a' : '#f3efe6',
                    transition: 'all 0.22s ease',
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-surface" style={{ paddingTop: '64px', paddingBottom: '110px' }}>
        <div className="container-main">
          <div className="grid-3">
            {visibleItems.map((item, idx) => (
              <Reveal key={item.id} delay={0.05 * (idx % 6)}>
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => e.key === 'Enter' && setActiveIndex(idx)}
                  className="home-gallery-card"
                  style={{ cursor: 'pointer', height: idx % 4 === 0 ? '420px' : '360px' }}
                >
                  <SmartImage
                    src={item.image}
                    alt={lang === 'sq' ? item.titleSq : item.titleEn}
                  />
                  <div className="home-gallery-shade" />

                  <div
                    style={{
                      position: 'absolute',
                      top: '16px',
                      right: '16px',
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(7, 8, 7, 0.58)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(243, 239, 230, 0.16)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#f3efe6',
                    }}
                  >
                    <Expand size={15} />
                  </div>

                  <div className="home-gallery-caption">
                    <span className="sage-dot" />
                    <span>{lang === 'sq' ? item.titleSq : item.titleEn}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9985,
              backgroundColor: 'rgba(7, 8, 7, 0.92)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '920px',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                position: 'relative',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="eyebrow" style={{ color: '#8fa876' }}>
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(visibleItems.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="btn btn-secondary btn-sm"
                  aria-label={t.gallery.lightboxClose}
                >
                  <X size={15} />
                  <span>{t.gallery.lightboxClose}</span>
                </button>
              </div>

              <div
                style={{
                  borderRadius: '24px',
                  overflow: 'hidden',
                  border: '1px solid rgba(243, 239, 230, 0.14)',
                  maxHeight: '70vh',
                  backgroundColor: '#0f110e',
                }}
              >
                <img
                  src={activePhoto.image}
                  alt={lang === 'sq' ? activePhoto.titleSq : activePhoto.titleEn}
                  style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                  <h3 className="h4-card">
                    {lang === 'sq' ? activePhoto.titleSq : activePhoto.titleEn}
                  </h3>
                  <p className="body-sm">
                    {lang === 'sq' ? activePhoto.captionSq : activePhoto.captionEn}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    aria-label={t.gallery.prev}
                    onClick={() =>
                      setActiveIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length)
                    }
                    className="btn btn-secondary btn-sm"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    aria-label={t.gallery.next}
                    onClick={() => setActiveIndex((prev) => (prev + 1) % visibleItems.length)}
                    className="btn btn-secondary btn-sm"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
