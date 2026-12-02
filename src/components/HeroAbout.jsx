import { portfolioData } from '../data/portfolioData';

export default function HeroAbout({ isClone = false }) {
  const { heroAbout } = portfolioData;

  return (
    <section id={isClone ? undefined : 'about'} className="pt-8 sm:pt-12 pb-14 border-b-2 border-ink">
      {/* Giant Uppercase Serif Headline */}
      <div className="text-center mb-6 sm:mb-8">
        <h1 className="font-headline font-bold uppercase text-4xl sm:text-6xl md:text-[4.5rem] tracking-[0.06em] leading-none text-ink">
          {heroAbout.headline}
        </h1>
        <p className="mt-2.5 font-serif italic text-sm sm:text-base text-charcoal">
          {heroAbout.subhead}
        </p>
      </div>

      {/* Centerpiece Editorial Photograph (rendered at natural photo proportions) */}
      <figure className="w-fit max-w-3xl mx-auto mb-6 sm:mb-8">
        <div className="border border-ink p-1.5 bg-paperlight/40">
          <div className="overflow-hidden bg-ink/10">
            <img
              src={heroAbout.centerpiece.src}
              alt={heroAbout.centerpiece.alt}
              className="block max-w-full max-h-[75vh] w-auto h-auto mx-auto newsprint-photo"
            />
          </div>
        </div>
        <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs font-serif uppercase tracking-wider text-charcoal">
          <span>{heroAbout.centerpiece.captionLeft}</span>
          <span className="italic normal-case">{heroAbout.centerpiece.captionRight}</span>
        </figcaption>
      </figure>

      {/* Bold Uppercase Pull Quote */}
      <div className="text-center max-w-3xl mx-auto px-2 pb-7 sm:pb-9 border-b border-ink">
        <blockquote className="font-headline font-bold uppercase text-base sm:text-xl md:text-[1.4rem] tracking-[0.04em] leading-snug text-ink">
          {heroAbout.pullQuote}
        </blockquote>
      </div>

      {/* Two-Column Newspaper Editorial Layout */}
      <div className="pt-7 sm:pt-9 grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-8 items-start">
        {/* Left Column: Justified Biographical Narrative */}
        <div className="md:col-span-5 space-y-4 text-[13.5px] sm:text-[14.5px] leading-[1.72] text-ink justified-copy">
          {heroAbout.bioParagraphs.map((para, index) => (
            <p key={index} className={para.hasDropCap ? 'drop-cap' : undefined}>
              {para.handle ? (
                <>
                  {para.textBeforeHandle}
                  <span className="font-semibold">{para.handle}</span>
                  {para.textAfterHandle}
                </>
              ) : (
                para.text
              )}
            </p>
          ))}

          {/* Compact Editorial Quick Links */}
          <div className="pt-3 border-t border-ink/40 flex flex-wrap items-center gap-x-4 gap-y-2 font-serif text-xs uppercase tracking-widest">
            {heroAbout.quickLinks.map((link) => (
              <a key={link.href} href={link.href} className="underline underline-offset-4 hover:text-charcoal">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Right Column: Two Embedded Editorial Side Photos + Companion Column */}
        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
          {/* Sub-column A: Landscape Photo + Companion Philosophy Copy */}
          <div className="sm:col-span-8 flex flex-col justify-between gap-4">
            <figure>
              <div className="border border-ink p-1 bg-paperlight/40">
                <div className="aspect-[16/10] overflow-hidden bg-ink/10">
                  <img
                    src={heroAbout.plateOne.src}
                    alt={heroAbout.plateOne.alt}
                    className="w-full h-full object-cover newsprint-photo"
                  />
                </div>
              </div>
              <figcaption className="mt-1.5 text-[11px] font-serif uppercase tracking-wider text-charcoal">
                {heroAbout.plateOne.caption}
              </figcaption>
            </figure>

            <div className="text-[13.5px] sm:text-[14px] leading-[1.68] text-ink justified-copy">
              <p>{heroAbout.secondaryCopy}</p>
            </div>
          </div>

          {/* Sub-column B: Vertical Offset Clipping Photograph */}
          <div className="sm:col-span-4 flex flex-col justify-between gap-3">
            <div className="hidden sm:block border-b border-ink pb-2">
              <p className="font-serif text-[11px] uppercase tracking-[0.16em] text-charcoal">
                {heroAbout.editionNotesTitle}
              </p>
              <p className="font-serif italic text-xs text-ink mt-1">{heroAbout.editionNotesBody}</p>
            </div>
            <figure className="flex-1 flex flex-col">
              <div className="border border-ink p-1 bg-paperlight/40 flex-1">
                <div className="h-64 sm:h-full min-h-[220px] overflow-hidden bg-ink/10">
                  <img
                    src={heroAbout.plateTwo.src}
                    alt={heroAbout.plateTwo.alt}
                    className="w-full h-full object-cover object-center newsprint-photo"
                  />
                </div>
              </div>
              <figcaption className="mt-1.5 text-[11px] font-serif uppercase tracking-wider text-charcoal">
                {heroAbout.plateTwo.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
