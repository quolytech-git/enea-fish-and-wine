import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Copy, ExternalLink, Mail, MapPin, Phone, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO } from '../data/translations';
import { media } from '../data/media';
import Reveal from '../components/Reveal';

export default function ContactPage({ onOpenReview, onNotify }) {
  const { lang, t } = useLanguage();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subjectIdx: 0,
    message: '',
    agree: true,
  });
  const [sent, setSent] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.address);
      onNotify?.(t.contact.copiedAddress);
    } catch {
      onNotify?.(BUSINESS_INFO.address);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.agree) return;
    setSent(true);
    onNotify?.(t.contact.sentTitle);
  };

  const infoCards = [
    {
      Icon: MapPin,
      title: t.contact.cards.visitTitle,
      primary: BUSINESS_INFO.address,
      sub: t.contact.cards.visitSub,
      href: BUSINESS_INFO.googleMapsUrl,
    },
    {
      Icon: Mail,
      title: t.contact.cards.emailTitle,
      primary: BUSINESS_INFO.email,
      sub: t.contact.cards.emailSub,
      href: `mailto:${BUSINESS_INFO.email}`,
    },
    {
      Icon: Phone,
      title: t.contact.cards.callTitle,
      primary: BUSINESS_INFO.phone,
      sub: t.contact.cards.callSub,
      href: BUSINESS_INFO.phoneHref,
    },
    {
      Icon: Clock,
      title: t.contact.cards.hoursTitle,
      primary: lang === 'sq' ? BUSINESS_INFO.hoursMonSunSq : BUSINESS_INFO.hoursMonSunEn,
      sub: t.contact.cards.hoursSub,
    },
  ];

  return (
    <>
      <section style={{ padding: '132px 24px 72px', backgroundColor: 'var(--bg-void)' }}>
        <div className="container-main">
          <Reveal style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 56px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div className="pill-badge">
              <span className="sage-dot sage-dot--pulse" />
              <span>{t.contact.eyebrow}</span>
            </div>
            <h1 className="h1-display">
              {t.contact.titlePre}{' '}
              <span className="serif-italic">{t.contact.titleItalic}</span>
            </h1>
            <p className="body-lg" style={{ maxWidth: '600px' }}>
              {t.contact.subtitle}
            </p>
          </Reveal>

          <div className="grid-4">
            {infoCards.map(({ Icon, title, primary, sub, href }, idx) => (
              <Reveal key={title} delay={0.07 * idx}>
                <div className="card-surface" style={{ padding: '26px', display: 'flex', flexDirection: 'column', gap: '14px', height: '100%' }}>
                  <div className="icon-box">
                    <Icon size={20} />
                  </div>
                  <div className="eyebrow" style={{ fontSize: '11px', color: '#8fa876' }}>
                    {title}
                  </div>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      style={{ fontSize: '16px', fontWeight: 500, color: '#f3efe6', wordBreak: 'break-word' }}
                    >
                      {primary}
                    </a>
                  ) : (
                    <div style={{ fontSize: '16px', fontWeight: 500, color: '#f3efe6' }}>{primary}</div>
                  )}
                  <p className="body-sm">{sub}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Tirana Map Card */}
      <section className="section-surface">
        <div className="container-main">
          <div className="grid-2" style={{ gap: '40px', alignItems: 'start' }}>
            <Reveal>
              <div className="card-surface" style={{ padding: '34px', borderRadius: '28px' }}>
                <div className="eyebrow eyebrow--accent">{t.contact.formEyebrow}</div>
                <h2 className="h2-display" style={{ marginTop: '12px' }}>
                  {t.contact.formTitlePre}{' '}
                  <span className="serif-italic">{t.contact.formTitleItalic}</span>
                </h2>
                <p className="body-md" style={{ marginTop: '10px', marginBottom: '26px' }}>
                  {t.contact.formSub}
                </p>

                {sent ? (
                  <div
                    style={{
                      padding: '28px',
                      borderRadius: '20px',
                      backgroundColor: 'rgba(143, 168, 118, 0.12)',
                      border: '1px solid rgba(143, 168, 118, 0.35)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                    }}
                  >
                    <CheckCircle2 size={28} color="#8fa876" />
                    <h3 className="h3-display" style={{ fontSize: '24px' }}>
                      {t.contact.sentTitle}
                    </h3>
                    <p className="body-md">{t.contact.sentDesc}</p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="btn btn-secondary btn-sm"
                      style={{ width: 'fit-content', marginTop: '6px' }}
                    >
                      OK
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                      <label className="field-label" htmlFor="c-name">
                        {t.reservation.fullName}
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder={t.reservation.fullNamePh}
                        className="field-input"
                      />
                    </div>

                    <div className="grid-2" style={{ gap: '12px' }}>
                      <div>
                        <label className="field-label" htmlFor="c-email">
                          {t.reservation.email}
                        </label>
                        <input
                          id="c-email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder={t.reservation.emailPh}
                          className="field-input"
                        />
                      </div>
                      <div>
                        <label className="field-label" htmlFor="c-phone">
                          {t.reservation.phone}
                        </label>
                        <input
                          id="c-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder={t.reservation.phonePh}
                          className="field-input"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="field-label" htmlFor="c-subject">
                        {t.contact.subject}
                      </label>
                      <select
                        id="c-subject"
                        value={form.subjectIdx}
                        onChange={(e) => setForm({ ...form, subjectIdx: Number(e.target.value) })}
                        className="field-select"
                      >
                        {t.contact.subjects.map((sub, idx) => (
                          <option key={sub} value={idx}>
                            {sub}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="field-label" htmlFor="c-msg">
                        {t.contact.message}
                      </label>
                      <textarea
                        id="c-msg"
                        rows={4}
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder={t.contact.messagePh}
                        className="field-textarea"
                      />
                    </div>

                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={form.agree}
                        onChange={(e) => setForm({ ...form, agree: e.target.checked })}
                        style={{ accentColor: '#8fa876', width: '16px', height: '16px' }}
                      />
                      <span>
                        {t.contact.agreePrivacy}{' '}
                        <Link to="/privacy-policy" style={{ color: '#8fa876', textDecoration: 'underline' }}>
                          ({t.footer.privacy})
                        </Link>
                      </span>
                    </label>

                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                      {t.contact.sendBtn}
                    </button>
                  </form>
                )}
              </div>
            </Reveal>

            {/* Right: Find Us & Google Reviews Card */}
            <Reveal delay={0.1} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="card-surface" style={{ padding: '28px', borderRadius: '28px' }}>
                <div className="eyebrow">{t.contact.mapEyebrow}</div>
                <h3 className="h3-display" style={{ marginTop: '10px' }}>
                  {t.contact.mapTitle}
                </h3>
                <p className="body-sm" style={{ marginTop: '8px', marginBottom: '18px' }}>
                  {t.contact.mapSub}
                </p>

                <div
                  style={{
                    borderRadius: '20px',
                    overflow: 'hidden',
                    border: '1px solid var(--border-subtle)',
                    height: '290px',
                    position: 'relative',
                    backgroundColor: '#070807',
                  }}
                >
                  <iframe
                    title="Enea's Fish and Wine Tirana Map"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=19.835%2C41.340%2C19.875%2C41.365&layer=mapnik&marker=41.3512%2C19.8555"
                    style={{
                      width: '100%',
                      height: '100%',
                      border: 'none',
                      filter: 'invert(92%) hue-rotate(155deg) contrast(0.92) saturate(0.8)',
                    }}
                    loading="lazy"
                  />
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '18px' }}>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <span>{t.contact.openMapsBtn}</span>
                    <ExternalLink size={14} />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="btn btn-secondary btn-sm"
                  >
                    <Copy size={14} />
                    <span>{t.contact.copyAddressBtn}</span>
                  </button>
                </div>
              </div>

              {/* Dedicated Google Review Quick Card */}
              <div
                className="rounded-panel"
                style={{ padding: '28px', position: 'relative' }}
              >
                <img
                  src={media.winePour}
                  alt="Leave a Google review for Enea's Fish & Wine"
                  className="home-feature-panel-bg"
                  loading="lazy"
                  decoding="async"
                />
                <div className="home-feature-panel-overlay" />
                <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={15} fill="#8fa876" color="#8fa876" />
                    ))}
                    <span style={{ fontSize: '13px', color: '#f3efe6', marginLeft: '6px', fontWeight: 500 }}>
                      4.9 / 5 · Google
                    </span>
                  </div>
                  <h3 className="h4-card" style={{ fontSize: '22px' }}>
                    {t.reviewWidget.reminderTitle}
                  </h3>
                  <p className="body-sm">{t.reviewWidget.reminderBody}</p>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '4px' }}>
                    <button type="button" onClick={onOpenReview} className="btn btn-sage btn-sm">
                      <Star size={14} fill="#0b0c0a" color="#0b0c0a" />
                      <span>{t.home.writeReviewBtn}</span>
                    </button>
                    <a
                      href={BUSINESS_INFO.googleReviewsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <span>{t.home.viewGoogleReviewsBtn}</span>
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
