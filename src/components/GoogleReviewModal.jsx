import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Star, X, Copy, Sparkles, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO } from '../data/translations';
import GoogleBadgeIcon from './GoogleBadgeIcon';

export default function GoogleReviewModal({ isOpen, onClose, onNotify, onSaveReview }) {
  const { lang, t } = useLanguage();
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState([]);
  const [guestName, setGuestName] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  const buildComposedNote = () => {
    const parts = [];
    if (selectedTags.length > 0) {
      parts.push(selectedTags.join(' · '));
    }
    if (note.trim()) {
      parts.push(note.trim());
    }
    return parts.join(' — ');
  };

  const handleCopyAndOpen = async () => {
    const textToCopy = buildComposedNote();

    if (textToCopy) {
      onSaveReview?.({
        id: `guest-${Date.now()}`,
        name: guestName.trim() || (lang === 'sq' ? 'Mysafir i Verifikuar' : 'Verified Guest'),
        rating,
        source: 'Google Review',
        tag: 'fish-counter',
        isCustom: true,
        dateEn: 'Just now',
        dateSq: 'Tani',
        quoteEn: textToCopy,
        quoteSq: textToCopy,
      });
    }

    if (textToCopy && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(textToCopy);
        onNotify?.(t.reviewWidget.copiedToast);
      } catch {
        // clipboard fallback ignored
      }
    }
    window.open(BUSINESS_INFO.googleWriteReviewUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const activeScore = hoverRating || rating;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="google-review-modal-title"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9980,
            backgroundColor: 'rgba(7, 8, 7, 0.84)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '18px',
            overflowY: 'auto',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '550px',
              background:
                'radial-gradient(circle at 85% 0%, rgba(251,191,36,0.14) 0%, #161914 48%)',
              border: '1px solid rgba(251, 191, 36, 0.34)',
              borderRadius: '28px',
              padding: '30px',
              position: 'relative',
              boxShadow: '0 32px 90px rgba(0, 0, 0, 0.78), 0 0 48px rgba(251, 191, 36, 0.12)',
              overflow: 'hidden',
            }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              style={{
                position: 'absolute',
                top: '18px',
                right: '18px',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'rgba(243, 239, 230, 0.06)',
                border: '1px solid rgba(243, 239, 230, 0.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#f3efe6',
                cursor: 'pointer',
              }}
            >
              <X size={17} />
            </button>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
              <div
                className="pill-badge"
                style={{
                  borderColor: 'rgba(251, 191, 36, 0.34)',
                  backgroundColor: 'rgba(251, 191, 36, 0.08)',
                }}
              >
                <GoogleBadgeIcon size={15} />
                <span>{t.reviewWidget.modalEyebrow}</span>
              </div>

              <div>
                <h3 id="google-review-modal-title" className="h3-display">
                  {t.reviewWidget.modalTitlePre}{' '}
                  <span className="serif-accent" style={{ color: '#fbbf24' }}>
                    {t.reviewWidget.modalTitleItalic}
                  </span>
                </h3>
                <p className="body-sm" style={{ marginTop: '6px' }}>
                  {t.reviewWidget.modalSub}
                </p>
              </div>

              {/* Interactive Gold Star Rating Bar */}
              <div
                style={{
                  backgroundColor: 'rgba(251, 191, 36, 0.06)',
                  border: '1px solid rgba(251, 191, 36, 0.25)',
                  borderRadius: '20px',
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {[1, 2, 3, 4, 5].map((star) => {
                    const filled = star <= activeScore;
                    return (
                      <motion.button
                        key={star}
                        type="button"
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.92 }}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(star)}
                        aria-label={`Rate ${star} stars`}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          padding: '2px',
                          cursor: 'pointer',
                          display: 'flex',
                        }}
                      >
                        <Star
                          size={28}
                          fill={filled ? '#fbbf24' : 'transparent'}
                          color={filled ? '#fbbf24' : 'rgba(243, 239, 230, 0.3)'}
                        />
                      </motion.button>
                    );
                  })}
                </div>
                <span
                  style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#fbbf24',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Sparkles size={14} />
                  {t.reviewWidget.ratingLabels[activeScore - 1]}
                </span>
              </div>

              {/* Quick Highlight Chips */}
              <div>
                <span className="field-label" style={{ marginBottom: '8px', fontSize: '12px' }}>
                  {t.reviewWidget.quickTagsLabel}
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                  {t.reviewWidget.quickTags.map((tag) => {
                    const active = selectedTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleTag(tag)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '100px',
                          fontSize: '12px',
                          fontWeight: 500,
                          cursor: 'pointer',
                          border: `1px solid ${
                            active ? '#fbbf24' : 'rgba(243, 239, 230, 0.12)'
                          }`,
                          backgroundColor: active
                            ? 'rgba(251, 191, 36, 0.18)'
                            : 'rgba(243, 239, 230, 0.04)',
                          color: active ? '#f3efe6' : 'rgba(243, 239, 230, 0.72)',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Guest Name + Review Text */}
              <div>
                <label className="field-label" htmlFor="review-guest-name" style={{ fontSize: '12px', marginBottom: '6px' }}>
                  {t.reviewWidget.guestNameLabel}
                </label>
                <input
                  id="review-guest-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={t.reviewWidget.guestNamePlaceholder}
                  className="field-input"
                  style={{ padding: '10px 14px', fontSize: '14px' }}
                />
              </div>

              <div>
                <label className="field-label" htmlFor="review-note-input" style={{ fontSize: '12px', marginBottom: '6px' }}>
                  {t.reviewWidget.noteLabel}
                </label>
                <textarea
                  id="review-note-input"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={t.reviewWidget.notePlaceholder}
                  className="field-textarea"
                  style={{ resize: 'vertical', minHeight: '68px' }}
                />
              </div>

              {/* Primary Google Pop Actions */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
                <button
                  type="button"
                  onClick={handleCopyAndOpen}
                  className="btn btn-lg"
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                    color: '#0b0c0a',
                    fontWeight: 600,
                    boxShadow: '0 12px 30px rgba(251, 191, 36, 0.25)',
                  }}
                >
                  {buildComposedNote() ? <Copy size={15} /> : <ExternalLink size={15} />}
                  <span>
                    {buildComposedNote()
                      ? t.reviewWidget.copyPostBtn
                      : t.reviewWidget.postGoogleBtn}
                  </span>
                </button>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <a
                    href={BUSINESS_INFO.googleReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                    style={{ width: '100%', padding: '11px 12px', fontSize: '12px' }}
                  >
                    <GoogleBadgeIcon size={13} />
                    <span>{t.reviewWidget.viewAllBtn}</span>
                  </a>

                  <Link
                    to="/reviews"
                    onClick={onClose}
                    className="btn btn-secondary btn-sm"
                    style={{ width: '100%', padding: '11px 12px', fontSize: '12px' }}
                  >
                    <span>{t.home.allReviewsPageBtn}</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
