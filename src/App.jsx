import { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollProgress />
        {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
        <Navbar onOpenReview={() => {}} />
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
        <Footer onOpenReview={() => {}} />
        <BackToTop />
      </BrowserRouter>
    </LanguageProvider>
  );
}
