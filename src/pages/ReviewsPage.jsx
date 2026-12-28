import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, MessageSquarePlus, Sparkles, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO } from '../data/translations';
import { RATING_BREAKDOWN, reviewsData } from '../data/reviewsData';
import { media } from '../data/media';
import Reveal from '../components/Reveal';
import GoogleBadgeIcon from '../components/GoogleBadgeIcon';

export default function ReviewsPage({ customReviews = [], onOpenReview }) {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState('all');

  const allReviews = useMemo(() => {
    return [...customReviews, ...reviewsData];
  }, [customReviews]);

  const visibleReviews = useMemo(() => {
    if (filter === 'all') return allReviews;
    return allReviews.filter((r) => r.tag === filter);
  }, [allReviews, filter]);

  const totalCount = BUSINESS_INFO.googleReviewsCount + customReviews.length;

  return (
    <>
      {/* Hero + Pop Google Rating Card */}
      <section style={{ padding: '132px 24px 64px', backgroundColor: 'var(--bg-void)' }}>
        <div className="container-main">
          <Reveal
            style={{
              textAlign: 'center',
              maxWidth: '760px',
              margin: '0 auto 48px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            <div
              className="pill-badge"
              style={{
                borderColor: 'rgba(251, 191, 36, 0.35)',
                backgroundColor: 'rgba(251, 191, 36, 0.08)',
              }}
            >
              <GoogleBadgeIcon size={15} />
              <span>{t.reviewsPage.eyebrow}</span>
            </div>

            <h1 className="h1-display">
              {t.reviewsPage.titlePre}{' '}
              <span className="serif-accent" style={{ color: '#fbbf24' }}>
                {t.reviewsPage.titleItalic}
              </span>
            </h1>

            <p className="body-lg" style={{ maxWidth: '600px' }}>
              {t.reviewsPage.subtitle}
            </p>
          </Reveal>

          {/* Pop Rating Breakdown Spotlight Box */}
          <Reveal delay={0.08}>
            <div
              style={{
                borderRadius: '32px',
                background:
                  'radial-gradient(circle at 12% 20%, rgba(251,191,36,0.14) 0%, rgba(143,168,118,0.10) 42%, #161914 82%)',
                border: '1px solid rgba(251, 191, 36, 0.3)',
                boxShadow: '0 28px 80px rgba(0, 0, 0, 0.55), 0 0 60px rgba(251, 191, 36, 0.08)',
                padding: '40px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '40px',
                alignItems: 'center',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div
                    style={{
                      width: '54px',
                      height: '54px',
                      borderRadius: '18px',
                      backgroundColor: '#f3efe6',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 10px 26px rgba(0,0,0,0.35)',
                    }}
                  >
                    <GoogleBadgeIcon size={28} />
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: '#f3efe6' }}>
                      {BUSINESS_INFO.name}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                      {BUSINESS_INFO.addressShort}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', flexWrap: 'wrap' }}>
                  <span
                    className="serif-italic"
                    style={{ fontSize: '74px', lineHeight: 0.95, color: '#fbbf24' }}
                  >
                    {BUSINESS_INFO.googleRating}
                  </span>
                  <div>
                    <div style={{ display: 'flex', gap: '5px', marginBottom: '6px' }}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={20} fill="#fbbf24" color="#fbbf24" />
                      ))}
                    </div>
                    <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                      {t.reviewsPage.scoreOutOf} · <strong style={{ color: '#f3efe6' }}>{totalCount}+</strong>{' '}
                      Google reviews
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
                  <button
                    type="button"
                    onClick={onOpenReview}
                    className="btn btn-lg"
                    style={{
                      background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                      color: '#0b0c0a',
                      fontWeight: 600,
                      boxShadow: '0 12px 30px rgba(251, 191, 36, 0.28)',
                    }}
                  >
                    <MessageSquarePlus size={16} />
                    <span>{t.reviewsPage.writeOnWallBtn}</span>
                  </button>

                  <a
                    href={BUSINESS_INFO.googleReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-lg"
                  >
                    <GoogleBadgeIcon size={15} />
                    <span>{t.reviewsPage.openGoogleBtn}</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>

              {/* Animated Rating Bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {RATING_BREAKDOWN.map((row, idx) => (
                  <div
                    key={row.stars}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '44px 1fr 44px',
                      alignItems: 'center',
                      gap: '12px',
                      fontSize: '13px',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#f3efe6', fontWeight: 500 }}>
                      {row.stars}
                      <Star size={12} fill="#fbbf24" color="#fbbf24" />
                    </span>
                    <div
                      style={{
                        height: '8px',
                        borderRadius: '100px',
                        backgroundColor: 'rgba(243, 239, 230, 0.08)',
                        overflow: 'hidden',
                      }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${row.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85, delay: 0.1 * idx, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                          height: '100%',
                          borderRadius: '100px',
                          background: 'linear-gradient(90deg, #8fa876 0%, #fbbf24 100%)',
                        }}
                      />
                    </div>
                    <span style={{ textAlign: 'right', color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>
                      {row.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Filter & Reviews Grid */}
      <section className="section-surface" style={{ paddingTop: '64px' }}>
        <div className="container-main">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '36px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {Object.entries(t.reviewsPage.filters).map(([key, label]) => {
                const active = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    style={{
                      padding: '9px 16px',
                      borderRadius: '100px',
                      fontSize: '13px',
                      fontWeight: 500,
                      cursor: 'pointer',
                      border: `1px solid ${active ? '#fbbf24' : 'rgba(243, 239, 230, 0.14)'}`,
                      backgroundColor: active ? '#fbbf24' : 'rgba(243, 239, 230, 0.04)',
                      color: active ? '#0b0c0a' : '#f3efe6',
                      transition: 'all 0.22s ease',
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <button type="button" onClick={onOpenReview} className="btn btn-sage btn-sm">
              <Sparkles size={14} />
              <span>{t.home.writeReviewBtn}</span>
            </button>
          </div>

          <div className="grid-3">
            {visibleReviews.map((rev, idx) => (
              <Reveal key={rev.id} delay={0.05 * (idx % 6)}>
                <article
                  className="card-surface home-review-card"
                  style={{
                    height: '100%',
                    borderColor: rev.isCustom ? 'rgba(251, 191, 36, 0.42)' : undefined,
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        {Array.from({ length: rev.rating }).map((_, s) => (
                          <Star key={s} size={15} fill="#fbbf24" color="#fbbf24" />
                        ))}
                      </div>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '11px',
                          padding: '4px 10px',
                          borderRadius: '100px',
                          backgroundColor: 'rgba(243, 239, 230, 0.05)',
                          border: '1px solid rgba(243, 239, 230, 0.1)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <GoogleBadgeIcon size={12} />
                        <span>
                          {rev.isCustom
                            ? t.reviewsPage.guestbookTag
                            : lang === 'sq'
                            ? rev.tagLabelSq
                            : rev.tagLabelEn}
                        </span>
                      </span>
                    </div>

                    <p className="body-md" style={{ color: '#f3efe6' }}>
                      “{lang === 'sq' ? rev.quoteSq || rev.quoteEn : rev.quoteEn}”
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingTop: '8px' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(143, 168, 118, 0.18)',
                        border: '1px solid rgba(143, 168, 118, 0.35)',
                        color: '#8fa876',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 600,
                        fontSize: '14px',
                        flexShrink: 0,
                      }}
                    >
                      {rev.name.slice(0, 1).toUpperCase()}
                    </div>
                    <div>
                      <div style={{ fontSize: '15px', fontWeight: 500, color: '#f3efe6' }}>
                        {rev.name}
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {rev.source} · {lang === 'sq' ? rev.dateSq : rev.dateEn}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Panel */}
      <section className="section-cta-wrap">
        <Reveal>
          <div className="home-feature-panel" style={{ padding: '104px 32px' }}>
            <img
              src={media.heroTable}
              alt="Book your seafood table"
              className="home-feature-panel-bg"
              loading="lazy"
              decoding="async"
            />
            <div className="home-feature-panel-overlay" />
            <div style={{ position: 'relative', zIndex: 2, maxWidth: '620px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
              <div className="eyebrow eyebrow--accent">{t.home.ctaEyebrow}</div>
              <h2 className="h2-display">
                {t.home.ctaTitlePre}{' '}
                <span className="serif-italic">{t.home.ctaTitleItalic}</span>
              </h2>
              <p className="body-md">{t.home.ctaDesc}</p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '6px' }}>
                <Link to="/reservation" className="btn btn-primary btn-lg">
                  {t.home.ctaButton}
                </Link>
                <button type="button" onClick={onOpenReview} className="btn btn-secondary btn-lg">
                  <Star size={15} fill="#fbbf24" color="#fbbf24" />
                  <span>{t.home.writeReviewBtn}</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
