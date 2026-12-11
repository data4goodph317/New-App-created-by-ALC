import { ANALYSIS_FINDINGS, CPI_BENCHMARKS } from '../data/cpi2025';

const BENCHMARK_BARS = [
  { label: 'Philippines (2025)', score: 32, highlight: true, note: 'Rank 120' },
  { label: 'Philippines (Prior)', score: 33, highlight: false, note: 'Rank 114' },
  { label: 'Global Average', score: 42, highlight: false, note: '182 states' },
  { label: 'Asia-Pacific Average', score: 45, highlight: false, note: 'TI region' },
  { label: 'Malaysia', score: 52, highlight: false, note: '+20 pts' },
  { label: 'Singapore', score: 84, highlight: false, note: '+52 pts' },
];

export function PhilippinesVisualEssay() {
  return (
    <section
      id="essay"
      className="py-12 sm:py-16 border-b border-stone-200 dark:border-stone-800"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
          <div>
            <span className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
              01 · Analytical Brief
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100 text-balance">
              Context Behind the 32 Score
            </h2>
          </div>
          <p className="text-sm text-stone-600 dark:text-stone-400 max-w-md">
            Five core findings from Transparency International’s 2025 Corruption
            Perceptions Index for the Philippines.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            <p className="text-base sm:text-lg text-stone-800 dark:text-stone-200 leading-relaxed max-w-2xl first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#0B4F96] dark:first-letter:text-[#6FB1F2]">
              The Philippines enters 2026 facing renewed scrutiny over public
              procurement and governance. With a score of{' '}
              <span className="font-mono font-semibold tabular-nums">
                {CPI_BENCHMARKS.philippines2025Score}
              </span>{' '}
              and a global rank of{' '}
              <span className="font-mono font-semibold tabular-nums">
                {CPI_BENCHMARKS.philippines2025GlobalRank}th
              </span>
              , the country slipped one point and six places from the prior
              index, widening the distance separating Manila from regional
              investment benchmarks.
            </p>

            <div className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
              {ANALYSIS_FINDINGS.map((item) => (
                <article key={item.index} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-stone-900 dark:text-stone-100">
                      <span className="font-mono text-sm font-medium text-stone-400 dark:text-stone-500 mr-2.5 tabular-nums">
                        {item.index}.
                      </span>
                      {item.headline}
                    </h3>
                    <span className="font-mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                      {item.metricTag}
                    </span>
                  </div>
                  <p className="mt-2 text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed max-w-2xl">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>

            <blockquote className="py-6 border-b border-stone-200 dark:border-stone-800">
              <p className="font-serif italic text-xl sm:text-2xl text-stone-800 dark:text-stone-200 leading-relaxed max-w-2xl">
                “The CPI itself only measures perceptions of public-sector
                corruption among experts and business people; it does not prove
                or measure individual cases.”
              </p>
              <footer className="mt-3 text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
                Methodological Scope · Transparency International &amp; BusinessWorld
              </footer>
            </blockquote>
          </div>

          <aside className="lg:col-span-5 space-y-8">

            <div className="p-5 sm:p-6 bg-[#F2EFE9] dark:bg-stone-900/70 border border-stone-200 dark:border-stone-800 rounded-sm">
              <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-stone-300/70 dark:border-stone-700">
                <h3 className="font-serif text-lg font-semibold text-stone-900 dark:text-stone-100">
                  Benchmark Distance
                </h3>
                <span className="font-mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">
                  0–100 Scale
                </span>
              </div>

              <div className="mt-4 space-y-3.5">
                {BENCHMARK_BARS.map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className={
                          bar.highlight
                            ? 'font-semibold text-[#0B4F96] dark:text-[#6FB1F2]'
                            : 'font-medium text-stone-700 dark:text-stone-300'
                        }
                      >
                        {bar.label}
                      </span>
                      <span className="font-mono tabular-nums text-stone-600 dark:text-stone-400">
                        <strong className="text-stone-900 dark:text-stone-100 font-semibold">
                          {bar.score}
                        </strong>{' '}
                        · {bar.note}
                      </span>
                    </div>
                    <div className="h-2 w-full bg-stone-200 dark:bg-stone-800 rounded-xs overflow-hidden">
                      <div
                        className={
                          bar.highlight
                            ? 'h-full bg-[#0B4F96] dark:bg-[#6FB1F2]'
                            : 'h-full bg-stone-500/70 dark:bg-stone-400/70'
                        }
                        style={{ width: `${bar.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </aside>
        </div>
      </div>
    </section>
  );
}
