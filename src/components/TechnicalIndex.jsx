import { portfolioData } from '../data/portfolioData';

export default function TechnicalIndex() {
  const { technicalIndex } = portfolioData;

  return (
    <section id="skills" className="reveal py-14 border-b-2 border-ink">
      {/* Section Header */}
      <div className="text-center mb-9">
        <p className="font-serif text-xs uppercase tracking-[0.22em] text-charcoal mb-1.5">
          {technicalIndex.sectionLabel}
        </p>
        <h2 className="font-headline font-bold uppercase text-3xl sm:text-4xl md:text-5xl tracking-[0.05em] text-ink">
          {technicalIndex.headline}
        </h2>
        <div className="mt-3 mx-auto w-24 border-t border-ink"></div>
      </div>

      {/* Classic 4-Column Newspaper Directory separated by crisp rules */}
      <div className="border-t border-b border-ink grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-0">
        {technicalIndex.columns.map((col, idx) => {
          const borderClasses =
            idx === 0
              ? 'sm:border-r border-ink sm:border-b lg:border-b-0'
              : idx === 1
                ? 'lg:border-r border-ink sm:border-b lg:border-b-0'
                : idx === 2
                  ? 'sm:border-r border-ink'
                  : '';

          return (
            <div key={col.number} className={`p-5 sm:p-6 ${borderClasses}`}>
              <div className="flex items-baseline justify-between border-b border-ink pb-2 mb-4">
                <h3 className="font-headline font-bold uppercase text-sm tracking-[0.08em]">
                  {col.title}
                </h3>
                <span className="font-serif italic text-xs text-charcoal">{col.number}</span>
              </div>
              <ul className="space-y-2 text-sm font-editorial">
                {col.items.map((item, itemIdx) => {
                  const isLast = itemIdx === col.items.length - 1;
                  return (
                    <li
                      key={item.name}
                      className={`flex items-center justify-between ${
                        isLast ? 'pb-1' : 'border-b border-ink/20 pb-1.5'
                      }`}
                    >
                      <span>{item.name}</span>
                      <span className="font-serif italic text-xs text-charcoal">{item.tag}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
