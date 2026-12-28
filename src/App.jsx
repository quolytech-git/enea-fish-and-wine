import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import GoogleReviewModal from './components/GoogleReviewModal';
import GoogleReviewReminder from './components/GoogleReviewReminder';
import AmbientToast from './components/AmbientToast';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import WineCellarPage from './pages/WineCellarPage';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import JournalPage from './pages/JournalPage';
import JournalArticlePage from './pages/JournalArticlePage';
import ReservationPage from './pages/ReservationPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';
import ReviewsPage from './pages/ReviewsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

const CUSTOM_REVIEWS_KEY = 'enea_custom_guest_reviews';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [customReviews, setCustomReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_REVIEWS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const handleAddCustomReview = (newReview) => {
    setCustomReviews((prev) => {
      const next = [newReview, ...prev].slice(0, 12);
      try {
        localStorage.setItem(CUSTOM_REVIEWS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage limits
      }
      return next;
    });
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <ScrollProgress />
        {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
        <Navbar onOpenReview={() => setReviewOpen(true)} />
        <main>
          <Routes>
            <Route path="/" element={<HomePage onOpenReview={() => setReviewOpen(true)} customReviews={customReviews} />} />
            <Route path="/menu" element={<MenuPage onOpenReview={() => setReviewOpen(true)} />} />
            <Route path="/wine-cellar" element={<WineCellarPage />} />
            <Route path="/reviews" element={<ReviewsPage customReviews={customReviews} onOpenReview={() => setReviewOpen(true)} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/journal" element={<JournalPage />} />
            <Route path="/journal/:slug" element={<JournalArticlePage />} />
            <Route path="/reservation" element={<ReservationPage onNotify={showToast} />} />
            <Route
              path="/contact"
              element={
                <ContactPage onOpenReview={() => setReviewOpen(true)} onNotify={showToast} />
              }
            />
            <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
            <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
            <Route path="*" element={<HomePage onOpenReview={() => setReviewOpen(true)} />} />
          </Routes>
        </main>
        <Footer onOpenReview={() => setReviewOpen(true)} />
        <GoogleReviewModal
          isOpen={reviewOpen}
          onClose={() => setReviewOpen(false)}
          onNotify={showToast}
          onSaveReview={handleAddCustomReview}
        />
        <GoogleReviewReminder ready={loaded} onOpenModal={() => setReviewOpen(true)} />
        <BackToTop />
        <AmbientToast message={toast} />
      </BrowserRouter>
    </LanguageProvider>
  );
}
