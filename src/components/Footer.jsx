import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { footerInfo } = portfolioData;

  return (
    <footer className="mt-4 pt-5 double-rule-top text-center">
      <p className="font-serif text-sm sm:text-base tracking-wide text-ink">{footerInfo.copyright}</p>
      <p className="mt-1 font-serif italic text-xs text-charcoal">{footerInfo.colophon}</p>
    </footer>
  );
}
