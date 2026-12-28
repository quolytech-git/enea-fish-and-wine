import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Wine, Info, Star, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { media } from '../data/media';
import { menuItems } from '../data/menuData';
import Reveal from '../components/Reveal';
import DishModal from '../components/DishModal';

const CATEGORY_ORDER = ['market', 'starters', 'pasta', 'grill', 'wine', 'desserts'];

export default function MenuPage({ onOpenReview }) {
  const { lang, t } = useLanguage();
  const [activeCat, setActiveCat] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedDish, setSelectedDish] = useState(null);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return menuItems.filter((item) => {
      const catMatch = activeCat === 'all' || item.category === activeCat;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        item.nameEn,
        item.nameSq,
        item.descEn,
        item.descSq,
        item.pairingEn,
        item.pairingSq,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCat, search]);

  const groupedSections = useMemo(() => {
    const cats = activeCat === 'all' ? CATEGORY_ORDER : [activeCat];
    return cats
      .map((cat) => ({
        key: cat,
        label: t.menu.categories[cat],
        items: filteredItems.filter((i) => i.category === cat),
      }))
      .filter((sec) => sec.items.length > 0);
  }, [activeCat, filteredItems, t]);

  return (
    <>
      {/* Menu Hero */}
      <section
        style={{
          padding: '132px 24px 64px',
          backgroundColor: 'var(--bg-void)',
          textAlign: 'center',
        }}
      >
        <div className="container-main">
          <Reveal style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
            <div className="pill-badge">
              <span className="sage-dot sage-dot--pulse" />
              <span>{t.menu.eyebrow}</span>
            </div>
            <h1 className="h1-display">
              {t.menu.titlePre}{' '}
              <span className="serif-italic">{t.menu.titleItalic}</span>
            </h1>
            <p className="body-lg" style={{ maxWidth: '600px' }}>
              {t.menu.subtitle}
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '6px' }}>
              <Link to="/reservation" className="btn btn-primary btn-lg">
                {t.menu.reserveBtn}
              </Link>
              <Link to="/wine-cellar" className="btn btn-secondary btn-lg">
                <Wine size={16} color="#8fa876" />
                <span>{t.menu.wineBtn}</span>
              </Link>
            </div>
          </Reveal>

          {/* Market Feature Highlight Banner */}
          <Reveal delay={0.1} style={{ marginTop: '48px' }}>
            <div
              className="rounded-panel"
              style={{
                padding: '56px 32px',
                textAlign: 'center',
                position: 'relative',
              }}
            >
              <img
                src={media.fishCounter}
                alt="Fresh morning seafood display"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(7,8,7,0.62) 0%, rgba(7,8,7,0.86) 100%)',
                }}
              />
              <div style={{ position: 'relative', zIndex: 2, maxWidth: '620px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
                <h2 className="h3-display">{t.menu.bannerTitle}</h2>
                <p className="body-md">{t.menu.bannerSub}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginTop: '6px' }}>
                  {t.menu.tags.map((tag) => (
                    <span key={tag} className="pill-badge">
                      <span className="sage-dot" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Sticky Category Tabs + Live Search */}
      <section
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
          padding: '22px 24px',
        }}
      >
        <div
          className="container-main"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {['all', ...CATEGORY_ORDER].map((catKey) => {
              const active = activeCat === catKey;
              return (
                <button
                  key={catKey}
                  type="button"
                  onClick={() => setActiveCat(catKey)}
                  style={{
                    padding: '9px 15px',
                    borderRadius: '100px',
                    fontSize: '13px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    border: `1px solid ${active ? '#8fa876' : 'rgba(243, 239, 230, 0.1)'}`,
                    backgroundColor: active ? '#8fa876' : 'rgba(243, 239, 230, 0.04)',
                    color: active ? '#0b0c0a' : 'rgba(243, 239, 230, 0.72)',
                    transition: 'all 0.22s ease',
                  }}
                >
                  {t.menu.categories[catKey]}
                </button>
              );
            })}
          </div>

          <div style={{ position: 'relative', minWidth: '250px', flex: '0 1 300px' }}>
            <Search
              size={15}
              color="rgba(243, 239, 230, 0.45)"
              style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.menu.searchPlaceholder}
              className="field-input"
              style={{ paddingLeft: '40px', paddingTop: '10px', paddingBottom: '10px', fontSize: '14px', borderRadius: '100px' }}
            />
          </div>
        </div>
      </section>

      {/* Numbered Menu Sections (01 - 06) */}
      <section className="section-void" style={{ paddingTop: '72px' }}>
        <div className="container-main" style={{ display: 'flex', flexDirection: 'column', gap: '72px' }}>
          {groupedSections.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 20px' }}>
              <p className="body-lg">
                {lang === 'sq' ? 'Nuk u gjet asnjë pjatë për këtë kërkim.' : 'No dishes matched your search.'}
              </p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ marginTop: '14px' }}
                onClick={() => {
                  setActiveCat('all');
                  setSearch('');
                }}
              >
                {t.menu.allFilter}
              </button>
            </div>
          ) : (
            groupedSections.map((section) => {
              const [numPrefix, catTitle] = section.label.split(' · ');
              return (
                <div key={section.key}>
                  <Reveal
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      marginBottom: '28px',
                      paddingBottom: '16px',
                      borderBottom: '1px solid var(--divider)',
                    }}
                  >
                    <span
                      className="serif-accent"
                      style={{ fontSize: '36px', lineHeight: 1 }}
                    >
                      {numPrefix}
                    </span>
                    <h2 className="h3-display">{catTitle || section.label}</h2>
                  </Reveal>

                  <div className="grid-2">
                    {section.items.map((item, idx) => (
                      <Reveal key={item.id} delay={0.05 * idx}>
                        <div
                          className="card-surface"
                          onClick={() => setSelectedDish(item)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => e.key === 'Enter' && setSelectedDish(item)}
                          style={{
                            padding: '18px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '18px',
                            cursor: 'pointer',
                            height: '100%',
                          }}
                        >
                          <div
                            style={{
                              width: '88px',
                              height: '88px',
                              borderRadius: '16px',
                              overflow: 'hidden',
                              flexShrink: 0,
                              border: '1px solid var(--border-subtle)',
                            }}
                          >
                            <img
                              src={item.image}
                              alt={lang === 'sq' ? item.nameSq : item.nameEn}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                          </div>

                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                              <h4 className="h4-card" style={{ fontSize: '18px' }}>
                                {lang === 'sq' ? item.nameSq : item.nameEn}
                              </h4>
                              <span className="leader-dots" />
                              <span className="price-serif">{item.price}</span>
                            </div>

                            <p className="body-sm" style={{ marginBottom: '8px' }}>
                              {lang === 'sq' ? item.descSq : item.descEn}
                            </p>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                              {(item.badgeEn || item.badgeSq) && (
                                <span
                                  style={{
                                    fontSize: '11px',
                                    color: '#8fa876',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '4px',
                                    fontWeight: 500,
                                  }}
                                >
                                  <Sparkles size={11} />
                                  {lang === 'sq' ? item.badgeSq : item.badgeEn}
                                </span>
                              )}
                              {(item.pairingEn || item.pairingSq) && (
                                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                                  🍷 {lang === 'sq' ? item.pairingSq : item.pairingEn}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              );
            })
          )}

          {/* Allergy & Google Review Note Bar */}
          <Reveal>
            <div
              className="card-surface"
              style={{
                padding: '24px 28px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '18px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', maxWidth: '680px' }}>
                <Info size={18} color="#8fa876" style={{ flexShrink: 0, marginTop: '3px' }} />
                <p className="body-sm">{t.menu.disclaimer}</p>
              </div>
              <button type="button" onClick={onOpenReview} className="btn btn-sage btn-sm">
                <Star size={14} fill="#0b0c0a" color="#0b0c0a" />
                <span>{t.home.writeReviewBtn}</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bottom Reservation CTA */}
      <section className="section-cta-wrap">
        <Reveal>
          <div className="home-feature-panel" style={{ padding: '100px 32px' }}>
            <img src={media.heroTable} alt="Book a seafood table" className="home-feature-panel-bg" />
            <div className="home-feature-panel-overlay" />
            <div style={{ position: 'relative', zIndex: 2, maxWidth: '640px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
              <div className="eyebrow eyebrow--accent">{t.menu.ctaEyebrow}</div>
              <h2 className="h2-display">{t.menu.ctaTitle}</h2>
              <Link to="/reservation" className="btn btn-primary btn-lg" style={{ marginTop: '6px' }}>
                {t.menu.ctaBtn}
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <DishModal dish={selectedDish} onClose={() => setSelectedDish(null)} />
    </>
  );
}
