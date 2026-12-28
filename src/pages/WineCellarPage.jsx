import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Wine, Sparkles, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { media } from '../data/media';
import { getWines } from '../data/wineData';
import Reveal from '../components/Reveal';

export default function WineCellarPage() {
  const { lang, t } = useLanguage();
  const [dishFilter, setDishFilter] = useState('all');
  const [originFilter, setOriginFilter] = useState('all');

  const wines = useMemo(() => getWines(), []);

  const filteredWines = useMemo(() => {
    return wines.filter((w) => {
      const dishOk = dishFilter === 'all' || w.dishTypes.includes(dishFilter);
      const originOk = originFilter === 'all' || w.origin === originFilter;
      return dishOk && originOk;
    });
  }, [wines, dishFilter, originFilter]);

  return (
    <>
      <section style={{ padding: '124px 24px 48px', backgroundColor: 'var(--bg-void)' }}>
        <div className="container-main">
          <div className="home-feature-panel" style={{ padding: '110px 32px' }}>
            <img src={media.wineCellar} alt="Enea's Fish & Wine Cellar" className="home-feature-panel-bg" />
            <div className="home-feature-panel-overlay" />
            <div style={{ position: 'relative', zIndex: 2, maxWidth: '720px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
              <div className="pill-badge">
                <span className="sage-dot sage-dot--pulse" />
                <span>{t.wine.eyebrow}</span>
              </div>
              <h1 className="h1-display">
                {t.wine.titlePre}{' '}
                <span className="serif-italic">{t.wine.titleItalic}</span>
              </h1>
              <p className="body-lg">{t.wine.subtitle}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Pairing Matcher */}
      <section className="section-surface" style={{ paddingTop: '72px', paddingBottom: '72px' }}>
        <div className="container-main">
          <Reveal style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 36px' }}>
            <div className="eyebrow eyebrow--accent">{t.wine.matcherEyebrow}</div>
            <h2 className="h2-display" style={{ marginTop: '12px' }}>
              {t.wine.matcherTitle}
            </h2>
            <p className="body-md" style={{ marginTop: '12px' }}>
              {t.wine.matcherSubtitle}
            </p>
          </Reveal>

          {/* Dish Matcher Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', marginBottom: '20px' }}>
            {Object.entries(t.wine.dishTypes).map(([key, label]) => {
              const active = dishFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDishFilter(key)}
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

          {/* Origin Filter */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '44px', flexWrap: 'wrap' }}>
            {[
              ['all', t.wine.originFilterAll],
              ['albanian', t.wine.originAlbanian],
              ['italian', t.wine.originItalian],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setOriginFilter(key)}
                className={`btn btn-sm ${originFilter === key ? 'btn-primary' : 'btn-ghost'}`}
                style={{ fontSize: '12px', padding: '8px 15px' }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Bottles Grid */}
          <div className="grid-3">
            {filteredWines.map((wine, idx) => (
              <Reveal key={wine.id} delay={0.06 * idx}>
                <article className="card-surface" style={{ padding: '14px', display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <div style={{ height: '210px', borderRadius: '18px', overflow: 'hidden', position: 'relative' }}>
                    <img src={wine.image} alt={wine.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div className="pill-badge" style={{ position: 'absolute', top: '12px', left: '12px', backgroundColor: 'rgba(7,8,7,0.72)' }}>
                      <MapPin size={12} color="#8fa876" />
                      <span>{lang === 'sq' ? wine.regionSq : wine.regionEn}</span>
                    </div>
                  </div>

                  <div style={{ padding: '18px 10px 10px', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: '#8fa876' }}>
                      <span>{lang === 'sq' ? wine.typeSq : wine.typeEn}</span>
                      <span>{wine.vintage}</span>
                    </div>

                    <h3 className="h4-card">{wine.name}</h3>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{wine.winery}</div>
                    <p className="body-sm" style={{ flex: 1 }}>{lang === 'sq' ? wine.tastingSq : wine.tastingEn}</p>

                    <div
                      style={{
                        padding: '10px 12px',
                        borderRadius: '14px',
                        backgroundColor: 'rgba(143, 168, 118, 0.08)',
                        border: '1px solid rgba(143, 168, 118, 0.2)',
                        fontSize: '12px',
                      }}
                    >
                      <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '2px' }}>
                        <Sparkles size={11} color="#8fa876" />
                        <span>{t.wine.pairingLabel}:</span>
                      </div>
                      <strong style={{ color: '#f3efe6', fontWeight: 500 }}>
                        {lang === 'sq' ? wine.pairsWithSq : wine.pairsWithEn}
                      </strong>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingTop: '12px',
                        marginTop: '4px',
                        borderTop: '1px solid var(--border-subtle)',
                      }}
                    >
                      <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                        {t.wine.glassLabel}: <strong className="serif-accent" style={{ fontSize: '20px' }}>{wine.glassPrice}</strong>
                      </span>
                      <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                        {t.wine.bottleLabel}: <strong className="serif-accent" style={{ fontSize: '22px' }}>{wine.bottlePrice}</strong>
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-cta-wrap">
        <Reveal>
          <div className="home-feature-panel" style={{ padding: '96px 32px' }}>
            <img src={media.winePour} alt="Reserve a wine tasting table" className="home-feature-panel-bg" />
            <div className="home-feature-panel-overlay" />
            <div style={{ position: 'relative', zIndex: 2, maxWidth: '580px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <Wine size={28} color="#8fa876" />
              <h2 className="h2-display">{t.wine.ctaTitle}</h2>
              <p className="body-md">{t.wine.ctaDesc}</p>
              <Link to="/reservation" className="btn btn-primary btn-lg" style={{ marginTop: '6px' }}>
                {t.nav.bookTable}
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
