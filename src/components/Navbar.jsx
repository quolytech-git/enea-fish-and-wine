import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_INFO } from '../data/translations';
import BrandMark from './BrandMark';
import GoogleBadgeIcon from './GoogleBadgeIcon';
import './Navbar.css';

export default function Navbar({ onOpenReview }) {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/', label: t.nav.home },
    { to: '/menu', label: t.nav.menu },
    { to: '/wine-cellar', label: t.nav.wine },
    { to: '/reviews', label: t.nav.reviews },
    { to: '/about', label: t.nav.about },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/journal', label: t.nav.journal },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <header className={`enea-nav-shell ${scrolled ? 'enea-nav-shell--scrolled' : ''}`}>
      <div className="enea-nav-inner">
        {/* Brand */}
        <Link to="/" className="enea-brand-link" aria-label={BUSINESS_INFO.name}>
          <BrandMark size={34} />
          <div>
            <span className="enea-brand-wordmark">Enea&apos;s</span>
            <span className="enea-brand-sub">Fish &amp; Wine</span>
          </div>
        </Link>

        {/* Center Floating Pill Nav */}
        <nav className="enea-nav-pill-group" aria-label="Main navigation">
          {navLinks.map((item) => {
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`enea-nav-link ${isActive ? 'enea-nav-link--active' : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '100px',
                      backgroundColor: 'rgba(243, 239, 230, 0.1)',
                      border: '1px solid rgba(243, 239, 230, 0.08)',
                      zIndex: 0,
                    }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Right Actions: Lang Toggle, Google Review Trigger, Book a Table */}
        <div className="enea-nav-actions">
          <div className="enea-lang-switch" role="group" aria-label="Language switcher">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`enea-lang-btn ${lang === 'en' ? 'enea-lang-btn--active' : ''}`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('sq')}
              className={`enea-lang-btn ${lang === 'sq' ? 'enea-lang-btn--active' : ''}`}
            >
              SQ
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenReview}
            className="enea-review-nav-btn"
            title={t.nav.leaveReview}
          >
            <GoogleBadgeIcon size={14} />
            <Star size={13} fill="#fbbf24" color="#fbbf24" />
            <span className="enea-review-nav-label">4.9</span>
          </button>

          <Link to="/reservation" className="btn btn-primary btn-sm">
            {t.nav.bookTable}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="enea-mobile-controls">
          <div className="enea-lang-switch" role="group" aria-label="Mobile language switcher">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`enea-lang-btn ${lang === 'en' ? 'enea-lang-btn--active' : ''}`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('sq')}
              className={`enea-lang-btn ${lang === 'sq' ? 'enea-lang-btn--active' : ''}`}
            >
              SQ
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenReview}
            className="enea-review-nav-btn"
            aria-label={t.nav.leaveReview}
            style={{ padding: '8px 10px' }}
          >
            <GoogleBadgeIcon size={13} />
            <Star size={13} fill="#fbbf24" color="#fbbf24" />
          </button>

          <button
            type="button"
            className="enea-hamburger"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span
              className="enea-hamburger-line"
              style={{
                top: mobileOpen ? '19px' : '15px',
                transform: mobileOpen ? 'rotate(45deg)' : 'none',
              }}
            />
            <span
              className="enea-hamburger-line"
              style={{
                top: mobileOpen ? '19px' : '23px',
                transform: mobileOpen ? 'rotate(-45deg)' : 'none',
              }}
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="enea-mobile-drawer">
              {navLinks.map((item) => {
                const isActive =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`enea-mobile-link ${isActive ? 'enea-mobile-link--active' : ''}`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={16} color={isActive ? '#8fa876' : 'rgba(243,239,230,0.4)'} />
                  </Link>
                );
              })}

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '10px',
                  marginTop: '12px',
                  paddingTop: '14px',
                  borderTop: '1px solid rgba(243, 239, 230, 0.08)',
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenReview();
                  }}
                  className="btn btn-secondary btn-sm"
                  style={{ width: '100%' }}
                >
                  <Star size={14} fill="#8fa876" color="#8fa876" />
                  <span>{t.nav.leaveReview}</span>
                </button>
                <Link to="/reservation" className="btn btn-primary btn-sm" style={{ width: '100%' }}>
                  {t.nav.bookTable}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
