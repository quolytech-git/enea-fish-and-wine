import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Star, X, Copy, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO } from '../data/translations';

export default function GoogleReviewModal({ isOpen, onClose, onNotify }) {
  const { t } = useLanguage();
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState([]);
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
            backgroundColor: 'rgba(7, 8, 7, 0.82)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            overflowY: 'auto',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '540px',
              backgroundColor: '#161914',
              border: '1px solid rgba(243, 239, 230, 0.14)',
              borderRadius: '28px',
              padding: '32px',
              position: 'relative',
              boxShadow: '0 32px 80px rgba(0, 0, 0, 0.72)',
              overflow: 'hidden',
            }}
          >
            {/* Subtle radial sage accent glow */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '-100px',
                right: '-60px',
                width: '260px',
                height: '260px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(143,168,118,0.18) 0%, transparent 70%)',
                pointerEvents: 'none',
              }}
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'rgba(243, 239, 230, 0.06)',
                border: '1px solid rgba(243, 239, 230, 0.12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#f3efe6',
                cursor: 'pointer',
              }}
            >
              <X size={17} />
            </button>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', position: 'relative' }}>
              <div className="pill-badge">
                <span className="sage-dot sage-dot--pulse" />
                <span>{t.reviewWidget.modalEyebrow}</span>
              </div>

              <div>
                <h3 id="google-review-modal-title" className="h3-display">
                  {t.reviewWidget.modalTitlePre}{' '}
                  <span className="serif-accent">{t.reviewWidget.modalTitleItalic}</span>
                </h3>
                <p className="body-sm" style={{ marginTop: '8px' }}>
                  {t.reviewWidget.modalSub}
                </p>
              </div>

              {/* Interactive Star Rating Bar */}
              <div
                style={{
                  backgroundColor: 'rgba(243, 239, 230, 0.03)',
                  border: '1px solid rgba(243, 239, 230, 0.08)',
                  borderRadius: '20px',
                  padding: '16px 18px',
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
                        whileHover={{ scale: 1.18 }}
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
                          size={26}
                          fill={filled ? '#8fa876' : 'transparent'}
                          color={filled ? '#8fa876' : 'rgba(243, 239, 230, 0.3)'}
                        />
                      </motion.button>
                    );
                  })}
                </div>
                <span
                  style={{
                    fontSize: '13px',
                    fontWeight: 500,
                    color: '#8fa876',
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
                <span className="field-label" style={{ marginBottom: '10px', fontSize: '12px' }}>
                  {t.reviewWidget.quickTagsLabel}
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {t.reviewWidget.quickTags.map((tag) => {
                    const active = selectedTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleTag(tag)}
                        style={{
                          padding: '7px 12px',
                          borderRadius: '100px',
                          fontSize: '12px',
                          fontWeight: 500,
                          cursor: 'pointer',
                          border: `1px solid ${
                            active ? '#8fa876' : 'rgba(243, 239, 230, 0.12)'
                          }`,
                          backgroundColor: active
                            ? 'rgba(143, 168, 118, 0.2)'
                            : 'rgba(243, 239, 230, 0.04)',
                          color: active ? '#f3efe6' : 'rgba(243, 239, 230, 0.7)',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Draft Review Textarea */}
              <div>
                <label className="field-label" htmlFor="review-note-input" style={{ fontSize: '12px' }}>
                  {t.reviewWidget.noteLabel}
                </label>
                <textarea
                  id="review-note-input"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={t.reviewWidget.notePlaceholder}
                  className="field-textarea"
                  style={{ resize: 'vertical', minHeight: '78px' }}
                />
              </div>

              {/* Primary Google Actions */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '4px' }}>
                <button
                  type="button"
                  onClick={handleCopyAndOpen}
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%' }}
                >
                  {buildComposedNote() ? <Copy size={15} /> : <ExternalLink size={15} />}
                  <span>
                    {buildComposedNote()
                      ? t.reviewWidget.copyPostBtn
                      : t.reviewWidget.postGoogleBtn}
                  </span>
                </button>

                <a
                  href={BUSINESS_INFO.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  style={{ width: '100%', padding: '12px 18px' }}
                >
                  <span>{t.reviewWidget.viewAllBtn}</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
