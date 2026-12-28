import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  Fish,
  Flame,
  Wine,
  Star,
  ArrowUpRight,
  ExternalLink,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO } from '../data/translations';
import { media } from '../data/media';
import { menuItems } from '../data/menuData';
import { reviewsData } from '../data/reviewsData';
import { journalArticles } from '../data/journalData';
import Reveal from '../components/Reveal';
import DishModal from '../components/DishModal';
import SmartImage from '../components/SmartImage';
import GoogleBadgeIcon from '../components/GoogleBadgeIcon';
import './HomePage.css';

export default function HomePage({ onOpenReview, customReviews = [] }) {
  const { lang, t } = useLanguage();
  const [selectedDish, setSelectedDish] = useState(null);

  const signatureDishes = menuItems.filter((item) => item.featured).slice(0, 4);
  const chefSelections = menuItems.filter((item) => item.chefSelection).slice(0, 4);
  const topReviews = [...customReviews, ...reviewsData].slice(0, 3);
  const latestJournal = journalArticles.slice(0, 3);
  const highlightIcons = [Fish, Flame, Wine];

  const atmosphereCards = [
    { image: media.fishCounter, label: t.home.atmosphereCaptions[0] },
    { image: media.diningRoom, label: t.home.atmosphereCaptions[1] },
    { image: media.chefPlating, label: t.home.atmosphereCaptions[2] },
  ];

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="home-hero-wrap">
        <div className="home-hero-panel">
          <motion.img
            src={media.heroTable}
            alt="Enea's Fish & Wine candlelit seafood table"
            className="home-hero-bg"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            initial={{ scale: 1.09 }}
            animate={{ scale: 1.02 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="home-hero-overlay" />

          <motion.div
            className="home-hero-content"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="pill-badge">
              <span className="sage-dot sage-dot--pulse" />
              <span>{t.home.badge}</span>
            </div>

            <h1 className="h1-display">
              {t.home.heroHeadlinePre}{' '}
              <span className="serif-italic">{t.home.heroHeadlineItalic}</span>
            </h1>

            <p className="body-lg" style={{ maxWidth: '610px', color: 'rgba(243, 239, 230, 0.78)' }}>
              {t.home.heroSub}
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                flexWrap: 'wrap',
                marginTop: '6px',
              }}
            >
              <Link to="/reservation" className="btn btn-primary btn-lg">
                {t.home.ctaBook}
              </Link>
              <Link to="/menu" className="btn btn-secondary btn-lg">
                {t.home.ctaMenu}
              </Link>
              <button
                type="button"
                onClick={onOpenReview}
                className="btn btn-lg"
                style={{
                  gap: '8px',
                  background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                  color: '#0b0c0a',
                  fontWeight: 600,
                  boxShadow: '0 10px 28px rgba(251, 191, 36, 0.25)',
                }}
              >
                <GoogleBadgeIcon size={16} />
                <Star size={15} fill="#0b0c0a" color="#0b0c0a" />
                <span>{t.home.ctaRateUs}</span>
              </button>
            </div>
          </motion.div>

          <div className="home-hero-footer">
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="home-hero-footer-item"
              style={{ transition: 'color 0.2s' }}
            >
              <MapPin size={15} color="#8fa876" />
              <span>{BUSINESS_INFO.addressShort}</span>
            </a>
            <div className="home-hero-footer-item">
              <Clock size={15} color="#8fa876" />
              <span>{lang === 'sq' ? BUSINESS_INFO.hoursShortSq : BUSINESS_INFO.hoursShortEn}</span>
            </div>
          </div>
        </div>

        {/* Kinetic Catch & Cellar Marquee */}
        <div className="home-marquee-bar marquee-wrapper" aria-hidden="true">
          <div className="marquee-track">
            {[...t.home.marqueeItems, ...t.home.marqueeItems].map((item, idx) => (
              <div key={idx} className="home-marquee-item">
                <span className="sage-dot" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. A COASTAL STORY + 3 HIGHLIGHTS */}
      <section className="section-void">
        <div className="container-main">
          <Reveal style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto' }}>
            <div className="eyebrow">{t.home.storyEyebrow}</div>
            <h2 className="h2-display" style={{ marginTop: '14px' }}>
              {t.home.storyTitle}
            </h2>
            <p className="body-md" style={{ marginTop: '16px' }}>
              {t.home.storyDesc}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="home-image-band">
              <SmartImage
                src={media.fishCounter}
                alt="Fresh morning Adriatic seafood ice display at Enea's Fish & Wine"
                priority
              />
            </div>
          </Reveal>

          <div className="grid-3">
            {t.home.highlights.map((card, i) => {
              const Icon = highlightIcons[i] || Fish;
              return (
                <Reveal key={card.title} delay={0.08 * (i + 1)}>
                  <div className="card-surface home-feature-card">
                    <div className="icon-box">
                      <Icon size={22} strokeWidth={1.7} />
                    </div>
                    <h4 className="h4-card">{card.title}</h4>
                    <p className="body-sm">{card.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE FAVORITES (2x2 DISH CARDS) */}
      <section className="section-surface">
        <div className="container-main">
          <Reveal style={{ textAlign: 'center', maxWidth: '660px', margin: '0 auto 52px' }}>
            <div className="eyebrow">{t.home.favEyebrow}</div>
            <h2 className="h2-display" style={{ marginTop: '14px' }}>
              {t.home.favTitle}
            </h2>
            <p className="body-md" style={{ marginTop: '16px' }}>
              {t.home.favDesc}
            </p>
          </Reveal>

          <div className="grid-2">
            {signatureDishes.map((dish, idx) => (
              <Reveal key={dish.id} delay={0.08 * idx}>
                <article
                  className="card-surface home-dish-card"
                  onClick={() => setSelectedDish(dish)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedDish(dish)}
                >
                  <div className="home-dish-thumb">
                    <SmartImage
                      src={dish.image}
                      alt={lang === 'sq' ? dish.nameSq : dish.nameEn}
                    />
                    {(dish.badgeEn || dish.badgeSq) && (
                      <div
                        className="pill-badge"
                        style={{
                          position: 'absolute',
                          top: '14px',
                          left: '14px',
                          backgroundColor: 'rgba(7, 8, 7, 0.65)',
                        }}
                      >
                        <span className="sage-dot" />
                        <span>{lang === 'sq' ? dish.badgeSq : dish.badgeEn}</span>
                      </div>
                    )}
                  </div>
                  <div className="home-dish-body">
                    <div className="home-dish-title-row">
                      <h4 className="h4-card">{lang === 'sq' ? dish.nameSq : dish.nameEn}</h4>
                      <span className="price-serif">{dish.price}</span>
                    </div>
                    <p className="body-sm">{lang === 'sq' ? dish.descSq : dish.descEn}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal style={{ textAlign: 'center', marginTop: '44px' }}>
            <Link to="/menu" className="btn btn-primary btn-lg">
              {t.home.exploreMenuBtn}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 4. OUR PHILOSOPHY FULL-BLEED PANEL */}
      <section className="section-compact" style={{ backgroundColor: 'var(--bg-void)' }}>
        <Reveal y={50}>
          <div className="home-feature-panel">
            <img
              src={media.wineCellar}
              alt="Enea's Fish & Wine candlelit wine cellar"
              className="home-feature-panel-bg"
              loading="lazy"
              decoding="async"
            />
            <div className="home-feature-panel-overlay" />

            <div style={{ position: 'relative', zIndex: 2, maxWidth: '760px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
              <div className="eyebrow eyebrow--accent">{t.home.philosophyEyebrow}</div>
              <h2 className="h2-display">
                {t.home.philosophyTitlePre}{' '}
                <span className="serif-italic">{t.home.philosophyTitleItalic}</span>
              </h2>
              <p className="body-lg" style={{ maxWidth: '580px' }}>
                {t.home.philosophyDesc}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '10px',
                  marginTop: '8px',
                }}
              >
                {t.home.philosophyPillars.map((pillar) => (
                  <span key={pillar} className="pill-badge">
                    <span className="sage-dot" />
                    <span>{pillar}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5. THE KITCHEN'S SELECTION (SPLIT + DOTTED LEADERS) */}
      <section className="section-void">
        <div className="container-main">
          <div className="home-chef-split">
            <Reveal>
              <div className="eyebrow">{t.home.chefEyebrow}</div>
              <h2 className="h2-display" style={{ marginTop: '14px' }}>
                {t.home.chefTitle}
              </h2>
              <p className="body-md" style={{ marginTop: '16px', marginBottom: '24px' }}>
                {t.home.chefDesc}
              </p>
              <Link to="/about" className="btn btn-secondary btn-lg">
                {t.home.meetChefBtn}
              </Link>

              <div className="home-chef-photo">
                <SmartImage src={media.chefPlating} alt="Chef plating wild Adriatic fillets" />
              </div>
            </Reveal>

            <div className="home-menu-rows">
              {chefSelections.map((dish, idx) => (
                <Reveal key={dish.id} delay={0.08 * idx} y={24}>
                  <div
                    className="home-menu-row"
                    onClick={() => setSelectedDish(dish)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && setSelectedDish(dish)}
                  >
                    <div className="home-menu-row-thumb">
                      <SmartImage
                        src={dish.image}
                        alt={lang === 'sq' ? dish.nameSq : dish.nameEn}
                      />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                        <h4 className="h4-card" style={{ fontSize: '18px' }}>
                          {lang === 'sq' ? dish.nameSq : dish.nameEn}
                        </h4>
                        <span className="leader-dots" />
                        <span className="price-serif">{dish.price}</span>
                      </div>
                      <p className="body-sm">{lang === 'sq' ? dish.descSq : dish.descEn}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR ATMOSPHERE (3-UP GALLERY + SPLIT EDITORIAL TEXT) */}
      <section className="section-surface">
        <div className="container-main">
          <Reveal style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div className="eyebrow">{t.home.atmosphereEyebrow}</div>
            <Link to="/gallery" className="btn btn-secondary btn-sm">
              <span>{t.nav.gallery}</span>
              <ArrowUpRight size={14} />
            </Link>
          </Reveal>

          <div className="grid-3">
            {atmosphereCards.map((card, idx) => (
              <Reveal key={card.label} delay={0.08 * idx}>
                <Link to="/gallery" className="home-gallery-card">
                  <SmartImage src={card.image} alt={card.label} />
                  <div className="home-gallery-shade" />
                  <div className="home-gallery-caption">
                    <span className="sage-dot" />
                    <span>{card.label}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="divider-hairline" style={{ margin: '56px 0 42px' }} />

          <div className="home-atmosphere-split">
            <Reveal>
              <h2 className="h2-display">
                {t.home.atmosphereTitlePre}{' '}
                <span className="serif-accent">{t.home.atmosphereTitleItalic}</span>{' '}
                {t.home.atmosphereTitlePost}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="body-lg">{t.home.atmosphereDesc}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. GOOGLE GUEST REVIEWS SPOTLIGHT */}
      <section className="section-void">
        <div className="container-main">
          <Reveal>
            <div
              style={{
                borderRadius: '32px',
                background:
                  'radial-gradient(circle at 50% 0%, rgba(251,191,36,0.14) 0%, rgba(143,168,118,0.08) 45%, #0f110e 90%)',
                border: '1px solid rgba(251, 191, 36, 0.3)',
                boxShadow: '0 24px 70px rgba(0, 0, 0, 0.5), 0 0 50px rgba(251, 191, 36, 0.08)',
                padding: '44px 32px',
                textAlign: 'center',
                marginBottom: '32px',
              }}
            >
              <div
                className="pill-badge"
                style={{
                  margin: '0 auto',
                  borderColor: 'rgba(251, 191, 36, 0.38)',
                  backgroundColor: 'rgba(251, 191, 36, 0.1)',
                }}
              >
                <GoogleBadgeIcon size={15} />
                <span style={{ color: '#fbbf24', fontWeight: 600 }}>{t.home.reviewsEyebrow}</span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                  marginTop: '18px',
                  flexWrap: 'wrap',
                }}
              >
                <span className="serif-italic" style={{ fontSize: '52px', lineHeight: 1, color: '#fbbf24' }}>
                  4.9
                </span>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={17} fill="#fbbf24" color="#fbbf24" />
                    ))}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                    {t.home.reviewSpotlightLabel} · {BUSINESS_INFO.googleReviewsCount + customReviews.length}+ reviews
                  </div>
                </div>
              </div>

              <h2 className="h2-display" style={{ marginTop: '14px', maxWidth: '700px', marginLeft: 'auto', marginRight: 'auto' }}>
                {t.home.reviewsTitle}
              </h2>
              <p className="body-md" style={{ marginTop: '12px', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>
                {t.home.reviewsSub}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                  flexWrap: 'wrap',
                  marginTop: '26px',
                }}
              >
                <button
                  type="button"
                  onClick={onOpenReview}
                  className="btn btn-lg"
                  style={{
                    background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                    color: '#0b0c0a',
                    fontWeight: 600,
                    boxShadow: '0 12px 30px rgba(251, 191, 36, 0.25)',
                  }}
                >
                  <Star size={15} fill="#0b0c0a" color="#0b0c0a" />
                  <span>{t.home.writeReviewBtn}</span>
                </button>
                <Link to="/reviews" className="btn btn-primary btn-lg">
                  <span>{t.home.allReviewsPageBtn}</span>
                  <ArrowUpRight size={15} />
                </Link>
                <a
                  href={BUSINESS_INFO.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-lg"
                >
                  <GoogleBadgeIcon size={15} />
                  <span>{t.home.viewGoogleReviewsBtn}</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </Reveal>

          <div className="grid-3">
            {topReviews.map((rev, idx) => (
              <Reveal key={rev.id} delay={0.08 * idx}>
                <div
                  className="card-surface home-review-card"
                  style={{
                    borderColor: rev.isCustom ? 'rgba(251, 191, 36, 0.4)' : 'rgba(243, 239, 230, 0.1)',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        {Array.from({ length: rev.rating }).map((_, s) => (
                          <Star key={s} size={15} fill="#fbbf24" color="#fbbf24" />
                        ))}
                      </div>
                      <GoogleBadgeIcon size={15} />
                    </div>
                    <p className="body-md" style={{ color: '#f3efe6' }}>
                      “{lang === 'sq' ? rev.quoteSq : rev.quoteEn}”
                    </p>
                  </div>

                  <div>
                    <div style={{ fontSize: '15px', fontWeight: 500, color: '#f3efe6' }}>
                      {rev.name}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {rev.source} · {lang === 'sq' ? rev.dateSq : rev.dateEn}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. THE COASTAL JOURNAL PREVIEW */}
      <section className="section-surface">
        <div className="container-main">
          <Reveal
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '24px',
              marginBottom: '48px',
            }}
          >
            <div style={{ maxWidth: '580px' }}>
              <div className="eyebrow">{t.home.journalEyebrow}</div>
              <h2 className="h2-display" style={{ marginTop: '14px' }}>
                {t.home.journalTitle}
              </h2>
              <p className="body-md" style={{ marginTop: '14px' }}>
                {t.home.journalDesc}
              </p>
            </div>
            <Link to="/journal" className="btn btn-secondary btn-lg">
              {t.home.readJournalBtn}
            </Link>
          </Reveal>

          <div className="grid-3">
            {latestJournal.map((article, idx) => (
              <Reveal key={article.slug} delay={0.08 * idx}>
                <Link to={`/journal/${article.slug}`} className="card-surface home-article-card">
                  <div className="home-article-thumb">
                    <SmartImage
                      src={article.image}
                      alt={lang === 'sq' ? article.titleSq : article.titleEn}
                    />
                  </div>
                  <div className="home-article-body">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px' }}>
                      <span style={{ color: '#8fa876', fontWeight: 500 }}>
                        {lang === 'sq' ? article.categorySq : article.categoryEn}
                      </span>
                      <span
                        style={{
                          width: '4px',
                          height: '4px',
                          borderRadius: '50%',
                          backgroundColor: 'rgba(243,239,230,0.35)',
                        }}
                      />
                      <span style={{ color: 'var(--text-muted)' }}>
                        {lang === 'sq' ? article.dateSq : article.dateEn}
                      </span>
                    </div>
                    <h4 className="h4-card">
                      {lang === 'sq' ? article.titleSq : article.titleEn}
                    </h4>
                    <p
                      className="body-sm"
                      style={{
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {lang === 'sq' ? article.excerptSq : article.excerptEn}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. RESERVATION CTA PANEL */}
      <section className="section-cta-wrap">
        <Reveal y={50}>
          <div className="home-feature-panel" style={{ padding: '120px 40px' }}>
            <img
              src={media.diningRoom}
              alt="Candlelit dining room at Enea's Fish & Wine"
              className="home-feature-panel-bg"
              loading="lazy"
              decoding="async"
            />
            <div className="home-feature-panel-overlay" />

            <div style={{ position: 'relative', zIndex: 2, maxWidth: '680px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
              <div className="eyebrow eyebrow--accent">{t.home.ctaEyebrow}</div>
              <h2 className="h2-display">
                {t.home.ctaTitlePre}{' '}
                <span className="serif-italic">{t.home.ctaTitleItalic}</span>
              </h2>
              <p className="body-lg" style={{ maxWidth: '520px' }}>
                {t.home.ctaDesc}
              </p>
              <Link to="/reservation" className="btn btn-primary btn-lg" style={{ marginTop: '6px' }}>
                {t.home.ctaButton}
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </>
  );
}
