import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { journalArticles } from '../data/journalData';
import Reveal from '../components/Reveal';
import SmartImage from '../components/SmartImage';

export default function JournalPage() {
  const { lang, t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featured = journalArticles.find((a) => a.featured) || journalArticles[0];
  const rest = journalArticles.filter((a) => a.slug !== featured.slug);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <section style={{ padding: '132px 24px 64px', backgroundColor: 'var(--bg-void)' }}>
        <div className="container-main">
          <Reveal style={{ textAlign: 'center', maxWidth: '740px', margin: '0 auto 52px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div className="pill-badge">
              <span className="sage-dot sage-dot--pulse" />
              <span>{t.journal.eyebrow}</span>
            </div>
            <h1 className="h1-display">
              {t.journal.titlePre}{' '}
              <span className="serif-italic">{t.journal.titleItalic}</span>
            </h1>
            <p className="body-lg" style={{ maxWidth: '580px' }}>
              {t.journal.subtitle}
            </p>
          </Reveal>

          {/* Featured Story Split Panel */}
          <Reveal>
            <Link
              to={`/journal/${featured.slug}`}
              className="card-surface"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                gap: '0',
                padding: '14px',
              }}
            >
              <div style={{ minHeight: '320px', borderRadius: '18px', overflow: 'hidden' }}>
                <SmartImage
                  src={featured.image}
                  alt={lang === 'sq' ? featured.titleSq : featured.titleEn}
                  priority
                />
              </div>

              <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px' }}>
                  <span style={{ color: '#8fa876', fontWeight: 600 }}>
                    {lang === 'sq' ? featured.categorySq : featured.categoryEn}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>·</span>
                  <span style={{ color: 'var(--text-muted)' }}>
                    {lang === 'sq' ? featured.dateSq : featured.dateEn}
                  </span>
                </div>

                <h2 className="h3-display">
                  {lang === 'sq' ? featured.titleSq : featured.titleEn}
                </h2>
                <p className="body-md">
                  {lang === 'sq' ? featured.excerptSq : featured.excerptEn}
                </p>

                <div style={{ marginTop: '6px' }}>
                  <span className="btn btn-primary btn-sm">
                    <span>{t.journal.readStory}</span>
                    <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="section-surface">
        <div className="container-main">
          <Reveal style={{ marginBottom: '42px' }}>
            <div className="eyebrow">{t.journal.latestEyebrow}</div>
            <h2 className="h2-display" style={{ marginTop: '12px' }}>
              {t.journal.latestTitle}
            </h2>
          </Reveal>

          <div className="grid-3">
            {rest.map((article, idx) => (
              <Reveal key={article.slug} delay={0.07 * idx}>
                <Link to={`/journal/${article.slug}`} className="card-surface home-article-card" style={{ height: '100%' }}>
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
                      <span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'rgba(243,239,230,0.35)' }} />
                      <span style={{ color: 'var(--text-muted)' }}>
                        {lang === 'sq' ? article.dateSq : article.dateEn}
                      </span>
                    </div>
                    <h3 className="h4-card">
                      {lang === 'sq' ? article.titleSq : article.titleEn}
                    </h3>
                    <p className="body-sm">
                      {lang === 'sq' ? article.excerptSq : article.excerptEn}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section-void">
        <div className="container-narrow">
          <Reveal>
            <div className="card-surface" style={{ padding: '48px 36px', textAlign: 'center' }}>
              <div className="eyebrow eyebrow--accent">{t.journal.newsletterEyebrow}</div>
              <h2 className="h2-display" style={{ marginTop: '12px' }}>
                {t.journal.newsletterTitlePre}{' '}
                <span className="serif-italic">{t.journal.newsletterTitleItalic}</span>
              </h2>
              <p className="body-md" style={{ maxWidth: '500px', margin: '14px auto 26px' }}>
                {t.journal.newsletterSub}
              </p>

              {subscribed ? (
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '14px 22px',
                    borderRadius: '100px',
                    backgroundColor: 'rgba(143, 168, 118, 0.16)',
                    border: '1px solid rgba(143, 168, 118, 0.35)',
                    color: '#f3efe6',
                    fontSize: '14px',
                  }}
                >
                  <CheckCircle2 size={18} color="#8fa876" />
                  <span>{t.journal.newsletterSuccess}</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  style={{
                    display: 'flex',
                    gap: '10px',
                    maxWidth: '460px',
                    margin: '0 auto',
                    flexWrap: 'wrap',
                  }}
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.journal.newsletterPlaceholder}
                    className="field-input"
                    style={{ flex: '1 1 240px', borderRadius: '100px' }}
                  />
                  <button type="submit" className="btn btn-primary btn-lg">
                    {t.journal.newsletterBtn}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
