import { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import HeroAbout from './components/HeroAbout';
import TechnicalIndex from './components/TechnicalIndex';
import FeaturedDispatches from './components/FeaturedDispatches';
import VisualArchive from './components/VisualArchive';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);
  const seamRef = useRef(null);

  const showToast = useCallback((message) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToastMessage(message);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 4200);
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Seamless infinite loop scrolling: wraps back to top pixel-perfectly at the cloned seam
  useEffect(() => {
    function handleScroll() {
      if (document.body.classList.contains('modal-open')) return;
      const seamEl = seamRef.current;
      if (!seamEl) return;

      const seamTop = seamEl.offsetTop;
      if (seamTop > 0 && window.scrollY >= seamTop) {
        window.scrollTo({ top: window.scrollY - seamTop, behavior: 'instant' });
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  return (
    <>
      <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-10 pb-16">
        <Header onShowToast={showToast} />
        <main>
          <HeroAbout />
          <TechnicalIndex />
          <FeaturedDispatches />
          <VisualArchive />
          <ContactSection />
        </main>
        <Footer />

        {/* Visual spacing before the seamless top-of-edition loop seam */}
        <div className="mt-16" aria-hidden="true" />
        <div ref={seamRef} aria-hidden="true">
          <Header onShowToast={showToast} isClone />
          <HeroAbout isClone />
        </div>
      </div>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-xs bg-paper border-2 border-ink px-4 py-3 shadow-lg"
        >
          <p className="font-serif text-[11px] uppercase tracking-[0.18em] text-charcoal mb-0.5">
            PRESS NOTICE
          </p>
          <p className="font-editorial text-xs text-ink leading-relaxed">{toastMessage}</p>
        </div>
      )}
    </>
  );
}
