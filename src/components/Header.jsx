import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Header({ onShowToast, isClone = false }) {
  const { masthead } = portfolioData;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  async function handleResumeClick() {
    try {
      const response = await fetch(masthead.resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';

      if (response.ok && contentType.includes('pdf')) {
        const link = document.createElement('a');
        link.href = masthead.resumeUrl;
        link.download = masthead.resumeFileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }
    } catch {
      // Fall back to press notice when PDF is not present yet
    }

    onShowToast(
      'Resume PDF slot ready. Drop Sayanth_NK_Resume.pdf into public/resume/ to enable direct download.'
    );
  }

  return (
    <header id={isClone ? undefined : 'top'} className="pt-7 sm:pt-10">
      {/* Top Masthead Gothic Title */}
      <div className="text-center pb-4 sm:pb-5">
        <a
          href="#top"
          className="inline-block font-gothic text-5xl sm:text-7xl md:text-[5.2rem] leading-none tracking-normal text-ink hover:opacity-85 transition-opacity"
        >
          {masthead.title}
        </a>
      </div>

      {/* Classic Edition Strip (Double Horizontal Rule) */}
      <div className="double-rule-y py-2 sm:py-2.5 px-1 flex flex-wrap items-center justify-between gap-y-1 text-xs sm:text-sm md:text-[15px] font-serif tracking-wide text-ink">
        <span className="font-medium">{masthead.editionLeft}</span>
        <span className="text-center font-medium sm:mx-auto">{masthead.editionCenter}</span>
        <span className="font-medium">{masthead.editionRight}</span>
      </div>

      {/* Horizontal Navigation Strip */}
      <nav
        aria-label={isClone ? undefined : 'Primary Navigation'}
        className={`${isClone ? '' : 'sticky top-0 '}z-30 bg-paper/95 backdrop-blur-[2px] border-b border-ink py-2.5 sm:py-3`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center gap-2 font-serif text-sm uppercase tracking-widest border border-ink px-2.5 py-1 hover:bg-ink hover:text-paper transition-colors"
          >
            <span>{mobileMenuOpen ? 'Close' : 'Index'}</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>

          {/* Desktop Centered Navigation Links */}
          <div className="hidden md:flex items-center justify-center flex-1 gap-4 lg:gap-6 font-serif text-[15px] uppercase tracking-[0.14em]">
            {masthead.navigation.map((item, idx) => (
              <span key={item.href} className="inline-flex items-center gap-4 lg:gap-6">
                <a href={item.href} className="hover:underline underline-offset-4 decoration-1 transition-all">
                  {item.label}
                </a>
                {idx < masthead.navigation.length - 1 && (
                  <span className="text-charcoal select-none">&middot;</span>
                )}
              </span>
            ))}
          </div>

          {/* Print-Style Resume Button */}
          <button
            type="button"
            onClick={handleResumeClick}
            className="inline-flex items-center gap-1.5 border border-ink px-3 py-1 font-serif text-xs sm:text-sm uppercase tracking-[0.14em] bg-transparent text-ink hover:bg-ink hover:text-paper transition-colors"
          >
            <span>Resume</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-ink/40 grid grid-cols-2 gap-2 font-serif text-sm uppercase tracking-widest">
            {masthead.navigation.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-1.5 px-2 border border-ink/30 text-center hover:bg-ink hover:text-paper transition-colors ${
                  idx === masthead.navigation.length - 1 && masthead.navigation.length % 2 === 1
                    ? 'col-span-2'
                    : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
