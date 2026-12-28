import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { journalArticles } from '../data/journalData';
import Reveal from '../components/Reveal';
import SmartImage from '../components/SmartImage';

export default function JournalArticlePage() {
  const { slug } = useParams();
  const { lang, t } = useLanguage();

  const article =
    journalArticles.find((a) => a.slug === slug) || journalArticles[0];
  const related = journalArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const sections = lang === 'sq' ? article.sectionsSq : article.sectionsEn;

  return (
    <>
      <section style={{ padding: '128px 24px 80px', backgroundColor: 'var(--bg-void)' }}>
        <div className="container-narrow">
          <Reveal style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <Link
              to="/journal"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '14px',
                color: 'var(--text-secondary)',
                width: 'fit-content',
              }}
            >
              <ArrowLeft size={15} />
              <span>{t.journal.backToJournal}</span>
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', fontSize: '13px' }}>
              <span className="pill-badge" style={{ padding: '5px 12px', fontSize: '12px' }}>
                <span className="sage-dot" />
                <span>{lang === 'sq' ? article.categorySq : article.categoryEn}</span>
              </span>
              <span style={{ color: 'var(--text-muted)' }}>
                {lang === 'sq' ? article.dateSq : article.dateEn}
              </span>
              <span style={{ color: 'var(--text-muted)' }}>·</span>
              <span style={{ color: 'var(--text-muted)' }}>
                {lang === 'sq' ? article.readTimeSq : article.readTimeEn}
              </span>
            </div>

            <h1 className="h2-display">
              {lang === 'sq' ? article.titleSq : article.titleEn}
            </h1>

            <p className="body-lg">
              {lang === 'sq' ? article.excerptSq : article.excerptEn}
            </p>

            <div style={{ fontSize: '13px', color: '#8fa876', fontWeight: 500 }}>
              {article.author}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div
              style={{
                marginTop: '32px',
                height: '420px',
                borderRadius: '28px',
                overflow: 'hidden',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <SmartImage
                src={article.image}
                alt={lang === 'sq' ? article.titleSq : article.titleEn}
                priority
              />
            </div>
          </Reveal>

          <div style={{ marginTop: '48px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {sections.map((sec) => (
              <Reveal key={sec.heading}>
                <h2 className="h3-display" style={{ marginBottom: '12px', fontSize: '28px' }}>
                  {sec.heading}
                </h2>
                <p className="body-lg" style={{ color: 'rgba(243, 239, 230, 0.76)' }}>
                  {sec.body}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="divider-hairline" style={{ margin: '56px 0 36px' }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <Link to="/menu" className="btn btn-primary btn-lg">
              {t.journal.ctaExplore}
            </Link>
            <Link to="/reservation" className="btn btn-secondary btn-lg">
              {t.nav.bookTable}
            </Link>
          </div>
        </div>
      </section>

      <section className="section-surface">
        <div className="container-main">
          <h2 className="h3-display" style={{ marginBottom: '32px' }}>
            {t.journal.relatedTitle}
          </h2>
          <div className="grid-3">
            {related.map((item) => (
              <Link key={item.slug} to={`/journal/${item.slug}`} className="card-surface home-article-card">
                <div className="home-article-thumb">
                  <SmartImage
                    src={item.image}
                    alt={lang === 'sq' ? item.titleSq : item.titleEn}
                  />
                </div>
                <div className="home-article-body">
                  <div style={{ fontSize: '12px', color: '#8fa876' }}>
                    {lang === 'sq' ? item.categorySq : item.categoryEn}
                  </div>
                  <h4 className="h4-card">
                    {lang === 'sq' ? item.titleSq : item.titleEn}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
