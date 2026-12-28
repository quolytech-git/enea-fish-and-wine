import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, MapPin, Phone, Star, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO } from '../data/translations';
import BrandMark from './BrandMark';
import GoogleBadgeIcon from './GoogleBadgeIcon';
import './Footer.css';

export default function Footer({ onOpenReview }) {
  const { lang, t } = useLanguage();

  return (
    <footer className="enea-footer">
      <div className="enea-footer-inner">
        <div className="enea-footer-cols">
          {/* Brand Column */}
          <div className="enea-footer-brand-col">
            <Link to="/" className="enea-brand-link">
              <BrandMark size={34} />
              <div>
                <span className="enea-brand-wordmark">Enea&apos;s</span>
                <span className="enea-brand-sub">Fish &amp; Wine</span>
              </div>
            </Link>

            <p className="body-sm" style={{ maxWidth: '300px' }}>
              {t.footer.tagline}
            </p>

            <div className="enea-social-row">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps Directions"
                className="enea-social-circle"
              >
                <MapPin size={17} />
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                aria-label="Call Enea's Fish and Wine"
                className="enea-social-circle"
              >
                <Phone size={17} />
              </a>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                aria-label="Email Enea's Fish and Wine"
                className="enea-social-circle"
              >
                <Mail size={17} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="enea-social-circle"
              >
                <Instagram size={17} />
              </a>
            </div>

            <button
              type="button"
              onClick={onOpenReview}
              className="btn btn-secondary btn-sm"
              style={{
                marginTop: '4px',
                padding: '9px 16px',
                fontSize: '13px',
                borderColor: 'rgba(251, 191, 36, 0.4)',
                backgroundColor: 'rgba(251, 191, 36, 0.08)',
              }}
            >
              <GoogleBadgeIcon size={14} />
              <Star size={14} fill="#fbbf24" color="#fbbf24" />
              <span>{t.footer.reviewLink}</span>
            </button>
          </div>

          {/* Explore */}
          <div className="enea-footer-col">
            <div className="enea-footer-heading">{t.footer.explore}</div>
            <Link to="/" className="enea-footer-link">
              {t.nav.home}
            </Link>
            <Link to="/about" className="enea-footer-link">
              {t.nav.about}
            </Link>
            <Link to="/menu" className="enea-footer-link">
              {t.nav.menu}
            </Link>
            <Link to="/reviews" className="enea-footer-link">
              {t.nav.reviews}
            </Link>
            <Link to="/journal" className="enea-footer-link">
              {t.nav.journal}
            </Link>
          </div>

          {/* Plan A Visit */}
          <div className="enea-footer-col">
            <div className="enea-footer-heading">{t.footer.planVisit}</div>
            <Link to="/reservation" className="enea-footer-link">
              {t.nav.bookTable}
            </Link>
            <Link to="/contact" className="enea-footer-link">
              {t.nav.contact}
            </Link>
            <Link to="/wine-cellar" className="enea-footer-link">
              {t.footer.privateEvents}
            </Link>
            <Link to="/gallery" className="enea-footer-link">
              {t.footer.groupBookings}
            </Link>
          </div>

          {/* Find Us & Hours */}
          <div className="enea-footer-col" style={{ flex: '1.2 1 200px' }}>
            <div className="enea-footer-heading">{t.footer.findUs}</div>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="enea-footer-link"
            >
              {BUSINESS_INFO.address}
            </a>
            <span className="body-sm" style={{ fontSize: '13px' }}>
              {lang === 'sq' ? BUSINESS_INFO.landmarkSq : BUSINESS_INFO.landmarkEn}
            </span>
            <a href={BUSINESS_INFO.phoneHref} className="enea-footer-link">
              {BUSINESS_INFO.phone}
            </a>

            <div className="enea-footer-heading" style={{ marginTop: '10px' }}>
              {t.footer.hours}
            </div>
            <span className="body-sm" style={{ fontSize: '13px', color: 'var(--text-primary)' }}>
              {lang === 'sq' ? BUSINESS_INFO.hoursMonSunSq : BUSINESS_INFO.hoursMonSunEn}
            </span>
          </div>
        </div>

        {/* Bottom Legal & QuolyTech Credit */}
        <div className="enea-footer-bottom">
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
            <Link to="/privacy-policy" className="enea-footer-link" style={{ fontSize: '13px' }}>
              {t.footer.privacy}
            </Link>
            <Link to="/terms-and-conditions" className="enea-footer-link" style={{ fontSize: '13px' }}>
              {t.footer.terms}
            </Link>
          </div>

          <a
            href={BUSINESS_INFO.quolytechUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="enea-quolytech-pill"
          >
            <span className="sage-dot sage-dot--pulse" />
            <span>
              {t.footer.madeByPre}{' '}
              <strong style={{ color: '#8fa876', fontWeight: 600 }}>
                {BUSINESS_INFO.quolytechName}
              </strong>
            </span>
            <ArrowUpRight size={13} color="#8fa876" />
          </a>

          <span>{t.footer.copyright}</span>
        </div>

        {/* Giant Clipped Gastronova-Style Wordmark */}
        <div className="enea-big-wordmark-wrap" aria-hidden="true">
          <div className="enea-big-wordmark">Enea&apos;s Fish &amp; Wine</div>
          <div className="enea-wordmark-fade" />
        </div>
      </div>
    </footer>
  );
}
