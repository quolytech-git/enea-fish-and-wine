import { useState } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, Phone, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO } from '../data/translations';
import { media } from '../data/media';
import Reveal from '../components/Reveal';

const TIME_SLOTS = ['12:30', '14:00', '18:30', '19:30', '20:30', '21:15'];

export default function ReservationPage({ onNotify }) {
  const { t } = useLanguage();
  const today = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    guestIdx: 1,
    seatingIdx: 0,
    date: today,
    time: '20:30',
    occasion: '',
    dietary: '',
  });
  const [submittedRef, setSubmittedRef] = useState(null);

  const selectedGuests = t.reservation.guestOptions[form.guestIdx] || t.reservation.guestOptions[1];
  const selectedSeating = t.reservation.seatingOptions[form.seatingIdx] || t.reservation.seatingOptions[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    const refCode = `ENEA-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
    onNotify?.(`${t.reservation.successTitle} (${refCode})`);
  };

  return (
    <section style={{ padding: '132px 24px 110px', backgroundColor: 'var(--bg-void)' }}>
      <div className="container-main">
        <div className="home-chef-split" style={{ gap: '48px' }}>
          {/* Left Column: Info & Atmosphere */}
          <Reveal style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="pill-badge">
              <span className="sage-dot sage-dot--pulse" />
              <span>{t.reservation.eyebrow}</span>
            </div>

            <h1 className="h1-display" style={{ fontSize: 'clamp(40px, 5vw, 64px)' }}>
              {t.reservation.titlePre}{' '}
              <span className="serif-italic">{t.reservation.titleItalic}</span>
            </h1>

            <p className="body-lg">{t.reservation.subtitle}</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px' }}>
              {[
                { Icon: Clock, text: t.reservation.badgeHours },
                { Icon: Phone, text: BUSINESS_INFO.phone, href: BUSINESS_INFO.phoneHref },
                { Icon: MapPin, text: BUSINESS_INFO.address, href: BUSINESS_INFO.googleMapsUrl },
                { Icon: Users, text: t.reservation.badgeGroups },
              ].map(({ Icon, text, href }) => (
                <div
                  key={text}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    borderRadius: '16px',
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '14px',
                  }}
                >
                  <Icon size={16} color="#8fa876" style={{ flexShrink: 0 }} />
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      style={{ color: '#f3efe6' }}
                    >
                      {text}
                    </a>
                  ) : (
                    <span style={{ color: 'rgba(243, 239, 230, 0.78)' }}>{text}</span>
                  )}
                </div>
              ))}
            </div>

            <div
              style={{
                borderRadius: '24px',
                overflow: 'hidden',
                border: '1px solid var(--border-subtle)',
                height: '250px',
                marginTop: '8px',
              }}
            >
              <img
                src={media.diningRoom}
                alt="Evening table at Enea's Fish & Wine"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </Reveal>

          {/* Right Column: Reservation Form */}
          <Reveal delay={0.1}>
            <div className="card-surface" style={{ padding: '36px', borderRadius: '28px' }}>
              <h2 className="h3-display" style={{ marginBottom: '24px' }}>
                {t.reservation.formTitle}
              </h2>

              {submittedRef ? (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '18px',
                    padding: '28px',
                    borderRadius: '22px',
                    backgroundColor: 'rgba(143, 168, 118, 0.1)',
                    border: '1px solid rgba(143, 168, 118, 0.35)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#8fa876' }}>
                    <CheckCircle2 size={24} />
                    <span style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                      {t.reservation.reference}: {submittedRef}
                    </span>
                  </div>

                  <h3 className="h3-display" style={{ fontSize: '26px' }}>
                    {t.reservation.successTitle}
                  </h3>
                  <p className="body-md">{t.reservation.successDesc}</p>

                  <div
                    style={{
                      backgroundColor: 'rgba(7, 8, 7, 0.45)',
                      borderRadius: '16px',
                      padding: '16px',
                      fontSize: '14px',
                      display: 'grid',
                      gap: '6px',
                      color: 'rgba(243, 239, 230, 0.85)',
                    }}
                  >
                    <div><strong>{form.name}</strong> · {selectedGuests}</div>
                    <div>{form.date} · {form.time} ({selectedSeating})</div>
                    <div>{form.phone} · {form.email}</div>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '6px' }}>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="btn btn-primary btn-sm"
                    >
                      {t.reservation.bookAnother}
                    </button>
                    <a href={BUSINESS_INFO.phoneHref} className="btn btn-secondary btn-sm">
                      <Phone size={14} />
                      <span>{BUSINESS_INFO.phone}</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <div>
                    <label className="field-label" htmlFor="res-name">
                      {t.reservation.fullName}
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder={t.reservation.fullNamePh}
                      className="field-input"
                    />
                  </div>

                  <div className="grid-2" style={{ gap: '14px' }}>
                    <div>
                      <label className="field-label" htmlFor="res-email">
                        {t.reservation.email}
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder={t.reservation.emailPh}
                        className="field-input"
                      />
                    </div>
                    <div>
                      <label className="field-label" htmlFor="res-phone">
                        {t.reservation.phone}
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder={t.reservation.phonePh}
                        className="field-input"
                      />
                    </div>
                  </div>

                  <div className="grid-2" style={{ gap: '14px' }}>
                    <div>
                      <label className="field-label" htmlFor="res-guests">
                        {t.reservation.guests}
                      </label>
                      <select
                        id="res-guests"
                        value={form.guestIdx}
                        onChange={(e) => setForm({ ...form, guestIdx: Number(e.target.value) })}
                        className="field-select"
                      >
                        {t.reservation.guestOptions.map((opt, idx) => (
                          <option key={opt} value={idx}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="field-label" htmlFor="res-date">
                        {t.reservation.date}
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        required
                        min={today}
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="field-input"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="field-label">{t.reservation.time}</span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {TIME_SLOTS.map((slot) => {
                        const active = form.time === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setForm({ ...form, time: slot })}
                            style={{
                              padding: '8px 14px',
                              borderRadius: '100px',
                              fontSize: '13px',
                              fontWeight: 500,
                              cursor: 'pointer',
                              border: `1px solid ${active ? '#8fa876' : 'rgba(243, 239, 230, 0.14)'}`,
                              backgroundColor: active ? '#8fa876' : 'rgba(243, 239, 230, 0.04)',
                              color: active ? '#0b0c0a' : '#f3efe6',
                            }}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="field-label">{t.reservation.seating}</span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {t.reservation.seatingOptions.map((seat, idx) => {
                        const active = form.seatingIdx === idx;
                        return (
                          <button
                            key={seat}
                            type="button"
                            onClick={() => setForm({ ...form, seatingIdx: idx })}
                            style={{
                              padding: '8px 13px',
                              borderRadius: '100px',
                              fontSize: '12px',
                              fontWeight: 500,
                              cursor: 'pointer',
                              border: `1px solid ${active ? '#8fa876' : 'rgba(243, 239, 230, 0.14)'}`,
                              backgroundColor: active
                                ? 'rgba(143, 168, 118, 0.22)'
                                : 'rgba(243, 239, 230, 0.04)',
                              color: active ? '#f3efe6' : 'rgba(243, 239, 230, 0.72)',
                            }}
                          >
                            {seat}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="field-label" htmlFor="res-occasion">
                      {t.reservation.occasion}
                    </label>
                    <input
                      id="res-occasion"
                      type="text"
                      value={form.occasion}
                      onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                      placeholder={t.reservation.occasionPh}
                      className="field-input"
                    />
                  </div>

                  <div>
                    <label className="field-label" htmlFor="res-dietary">
                      {t.reservation.dietary}
                    </label>
                    <textarea
                      id="res-dietary"
                      rows={3}
                      value={form.dietary}
                      onChange={(e) => setForm({ ...form, dietary: e.target.value })}
                      placeholder={t.reservation.dietaryPh}
                      className="field-textarea"
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '4px' }}>
                    <Calendar size={16} />
                    <span>{t.reservation.submitBtn}</span>
                  </button>

                  <p className="body-sm" style={{ textAlign: 'center', fontSize: '12px' }}>
                    {t.reservation.note}
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
