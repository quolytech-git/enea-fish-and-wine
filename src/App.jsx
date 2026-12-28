import { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import GoogleReviewModal from './components/GoogleReviewModal';
import GoogleReviewReminder from './components/GoogleReviewReminder';
import AmbientToast from './components/AmbientToast';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollProgress />
        {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
        <Navbar onOpenReview={() => setReviewOpen(true)} />
        <main
          style={{
            backgroundColor: '#070807',
            color: '#f3efe6',
            minHeight: '60vh',
            paddingTop: '110px',
            paddingLeft: '40px',
            paddingRight: '40px',
          }}
        >
          <h1>Enea&apos;s Fish &amp; Wine</h1>
          <p>Fresh Mediterranean Seafood &amp; Wine Cellar · Tirana</p>
        </main>
        <Footer onOpenReview={() => setReviewOpen(true)} />
        <GoogleReviewModal
          isOpen={reviewOpen}
          onClose={() => setReviewOpen(false)}
          onNotify={showToast}
        />
        <GoogleReviewReminder ready={loaded} onOpenModal={() => setReviewOpen(true)} />
        <BackToTop />
        <AmbientToast message={toast} />
      </BrowserRouter>
    </LanguageProvider>
  );
}
