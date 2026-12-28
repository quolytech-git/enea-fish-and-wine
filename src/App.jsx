import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <LanguageProvider>
      <ScrollProgress />
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      <main
        style={{
          backgroundColor: '#070807',
          color: '#f3efe6',
          minHeight: '100vh',
          padding: '40px',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        <h1>Enea&apos;s Fish &amp; Wine</h1>
        <p>Fresh Mediterranean Seafood &amp; Wine Cellar · Tirana</p>
      </main>
      <BackToTop />
    </LanguageProvider>
  );
}
