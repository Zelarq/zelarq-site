import { portfolioData } from '../data/portfolioData';

export default function FeaturedDispatches() {
  const { featuredDispatches } = portfolioData;

  return (
    <section id="projects" className="reveal py-14 border-b-2 border-ink">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-ink">
        <div>
          <p className="font-serif text-xs uppercase tracking-[0.22em] text-charcoal mb-1.5">
            {featuredDispatches.sectionLabel}
          </p>
          <h2 className="font-headline font-bold uppercase text-3xl sm:text-4xl md:text-5xl tracking-[0.05em] text-ink">
            {featuredDispatches.headline}
          </h2>
        </div>
        <a
          href={featuredDispatches.archiveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-serif text-sm uppercase tracking-[0.14em] border border-ink px-3.5 py-1.5 hover:bg-ink hover:text-paper transition-colors self-start sm:self-auto"
        >
          <span>{featuredDispatches.archiveLabel}</span>
          <span>&nearr;</span>
        </a>
      </div>

      {/* 2-Column Editorial Dispatch Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-ink">
        {featuredDispatches.projects.map((proj) => (
          <article
            key={proj.dispatchNo}
            className="p-6 sm:p-7 border-r border-b border-ink flex flex-col justify-between hover:bg-paperdark/45 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-serif uppercase tracking-[0.16em] text-charcoal pb-2 mb-3 border-b border-ink/35">
                <span>{proj.dispatchNo}</span>
                <span>{proj.category}</span>
              </div>
              <h3 className="font-headline font-bold text-2xl leading-snug mb-2.5 text-ink">
                {proj.title}
              </h3>
              <p className="text-[13.5px] leading-relaxed text-ink/90 justified-copy mb-5">
                {proj.summary}
              </p>
            </div>
            <div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {proj.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 border border-ink/60 font-serif text-xs tracking-wide">
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={proj.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-serif text-xs uppercase tracking-[0.16em] font-semibold underline underline-offset-4 hover:text-charcoal"
              >
                <span>Inspect Source on GitHub</span>
                <span>&nearr;</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
