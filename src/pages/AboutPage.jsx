import { Link } from 'react-router-dom';
import { Anchor, Compass, Fish, Heart, Sparkles, Wine } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { media } from '../data/media';
import Reveal from '../components/Reveal';
import SmartImage from '../components/SmartImage';

export default function AboutPage() {
  const { lang, t } = useLanguage();
  const pillarIcons = [Fish, Compass, Wine, Heart];
  const ingIcons = [Fish, Sparkles, Anchor, Sparkles, Compass, Wine];

  const mosaic = [
    { image: media.diningRoom, label: lang === 'sq' ? 'Salla e Darkës' : 'The Dining Room' },
    { image: media.fishCounter, label: lang === 'sq' ? 'Banaku me Akull' : 'Morning Ice Counter' },
    { image: media.grilledPrawns, label: lang === 'sq' ? 'Karkaleca në Skarë' : 'Ember-Grilled Prawns' },
    { image: media.wineCellar, label: lang === 'sq' ? 'Kantina e Verës' : 'The Wine Cellar' },
    { image: media.chefPlating, label: lang === 'sq' ? 'Kuzhina e Hapur' : 'Open Kitchen Craft' },
  ];

  return (
    <>
      {/* Hero */}
      <section style={{ padding: '132px 24px 64px', backgroundColor: 'var(--bg-void)', textAlign: 'center' }}>
        <div className="container-main">
          <Reveal style={{ maxWidth: '780px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
            <div className="pill-badge">
              <span className="sage-dot sage-dot--pulse" />
              <span>{t.about.eyebrow}</span>
            </div>
            <h1 className="h1-display">
              {t.about.titlePre}{' '}
              <span className="serif-italic">{t.about.titleItalic}</span>
            </h1>
            <p className="body-lg" style={{ maxWidth: '620px' }}>
              {t.about.subtitle}
            </p>
            <Link to="/menu" className="btn btn-primary btn-lg" style={{ marginTop: '6px' }}>
              {t.about.exploreBtn}
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="home-image-band" style={{ marginTop: '52px', marginBottom: 0 }}>
              <SmartImage src={media.fishCounter} alt="Morning seafood display at Enea's" priority />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Origin Narrative */}
      <section className="section-surface">
        <div className="container-main">
          <div className="grid-2" style={{ gap: '48px', alignItems: 'center' }}>
            <Reveal>
              <div className="eyebrow eyebrow--accent">{t.about.originEyebrow}</div>
              <h2 className="h2-display" style={{ marginTop: '14px' }}>
                {t.about.originTitlePre}{' '}
                <span className="serif-italic">{t.about.originTitleItalic}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p className="body-lg" style={{ color: '#f3efe6' }}>
                {t.about.originLead}
              </p>
              <p className="body-md">{t.about.originBody}</p>
            </Reveal>
          </div>

          <div className="divider-hairline" style={{ margin: '72px 0 64px' }} />

          <Reveal style={{ textAlign: 'center', maxWidth: '660px', margin: '0 auto 44px' }}>
            <div className="eyebrow">{t.about.philosophyEyebrow}</div>
            <h2 className="h2-display" style={{ marginTop: '12px' }}>
              {t.about.philosophyTitle}
            </h2>
          </Reveal>

          <div className="grid-4">
            {t.about.pillars.map((p, idx) => {
              const Icon = pillarIcons[idx] || Fish;
              return (
                <Reveal key={p.title} delay={0.07 * idx}>
                  <div className="card-surface" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '14px', height: '100%' }}>
                    <div className="icon-box">
                      <Icon size={21} />
                    </div>
                    <h4 className="h4-card">{p.title}</h4>
                    <p className="body-sm">{p.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet Chef Enea */}
      <section className="section-void">
        <div className="container-main">
          <div className="home-chef-split" style={{ alignItems: 'center' }}>
            <Reveal>
              <div
                style={{
                  borderRadius: '28px',
                  overflow: 'hidden',
                  border: '1px solid var(--border-subtle)',
                  height: '440px',
                }}
              >
                <SmartImage
                  src={media.chefPlating}
                  alt={t.about.chefName}
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '16px' }}>
              <div className="eyebrow eyebrow--accent">{t.about.chefEyebrow}</div>
              <h2 className="h2-display">
                {t.about.chefTitlePre}{' '}
                <span className="serif-italic">{t.about.chefTitleItalic}</span>
              </h2>
              <div style={{ marginTop: '4px' }}>
                <div style={{ fontSize: '20px', fontWeight: 500, color: '#f3efe6' }}>
                  {t.about.chefName}
                </div>
                <div style={{ fontSize: '13px', color: '#8fa876', marginTop: '2px' }}>
                  {t.about.chefRole}
                </div>
              </div>
              <p className="body-lg">{t.about.chefBio}</p>
              <Link to="/reservation" className="btn btn-primary btn-lg" style={{ marginTop: '8px' }}>
                {t.nav.bookTable}
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Coastal Ingredients */}
      <section className="section-surface">
        <div className="container-main">
          <Reveal style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 48px' }}>
            <div className="eyebrow">{t.about.ingredientsEyebrow}</div>
            <h2 className="h2-display" style={{ marginTop: '12px' }}>
              {t.about.ingredientsTitle}
            </h2>
          </Reveal>

          <div className="grid-3">
            {t.about.ingredients.map((item, idx) => {
              const Icon = ingIcons[idx] || Fish;
              return (
                <Reveal key={item.title} delay={0.06 * idx}>
                  <div className="card-surface" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '12px', height: '100%' }}>
                    <div className="icon-box">
                      <Icon size={20} />
                    </div>
                    <h4 className="h4-card">{item.title}</h4>
                    <p className="body-sm">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Numbered 01-05 Differentiators */}
      <section className="section-void">
        <div className="container-main">
          <div className="home-chef-split">
            <Reveal>
              <div className="eyebrow eyebrow--accent">{t.about.diffEyebrow}</div>
              <h2 className="h2-display" style={{ marginTop: '12px' }}>
                {t.about.diffTitlePre}{' '}
                <span className="serif-italic">{t.about.diffTitleItalic}</span>
              </h2>
            </Reveal>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {t.about.diffs.map((d, idx) => (
                <Reveal key={d.num} delay={0.06 * idx}>
                  <div
                    className="card-surface"
                    style={{
                      padding: '24px 26px',
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: '22px',
                    }}
                  >
                    <span className="serif-accent" style={{ fontSize: '34px', lineHeight: 1 }}>
                      {d.num}
                    </span>
                    <div>
                      <h4 className="h4-card">{d.title}</h4>
                      <p className="body-sm" style={{ marginTop: '6px' }}>
                        {d.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mini Gallery & CTA */}
      <section className="section-surface" style={{ paddingBottom: '72px' }}>
        <div className="container-main">
          <Reveal style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
            <div>
              <div className="eyebrow">{t.about.galleryEyebrow}</div>
              <h2 className="h3-display" style={{ marginTop: '8px' }}>
                {t.about.galleryTitle}
              </h2>
            </div>
            <Link to="/gallery" className="btn btn-secondary btn-sm">
              {t.nav.gallery}
            </Link>
          </Reveal>

          <div className="grid-3">
            {mosaic.slice(0, 3).map((m, idx) => (
              <Reveal key={m.label} delay={0.07 * idx}>
                <Link to="/gallery" className="home-gallery-card" style={{ height: '320px' }}>
                  <SmartImage src={m.image} alt={m.label} />
                  <div className="home-gallery-shade" />
                  <div className="home-gallery-caption">
                    <span className="sage-dot" />
                    <span>{m.label}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-cta-wrap">
        <Reveal>
          <div className="home-feature-panel" style={{ padding: '110px 32px' }}>
            <img src={media.diningRoom} alt="Enea's dining evening" className="home-feature-panel-bg" />
            <div className="home-feature-panel-overlay" />
            <div style={{ position: 'relative', zIndex: 2, maxWidth: '640px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <h2 className="h2-display">
                {t.about.joinTitlePre}{' '}
                <span className="serif-italic">{t.about.joinTitleItalic}</span>
              </h2>
              <p className="body-lg">{t.about.joinDesc}</p>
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
