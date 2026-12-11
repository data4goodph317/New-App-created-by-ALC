import { useMemo, useState } from 'react';
import { ASIA_CPI_DATA, CPI_BENCHMARKS, CountryCPI } from '../data/cpi2025';

function formatDelta(score: number): string {
  const diff = score - CPI_BENCHMARKS.philippines2025Score;
  if (diff === 0) return 'Baseline (0)';
  return diff > 0 ? `+${diff} pts ahead` : `${diff} pts behind`;
}

function getTierBarColor(tier: CountryCPI['tier'], isPh: boolean): string {
  if (isPh) return 'bg-[#0B4F96] dark:bg-[#6FB1F2]';
  switch (tier) {
    case 'Clean':
      return 'bg-[#1A7A52] dark:bg-emerald-500';
    case 'Moderate':
      return 'bg-[#6A942E] dark:bg-lime-500';
    case 'Elevated Risk':
      return 'bg-[#C7851B] dark:bg-amber-500';
    case 'Severe':
      return 'bg-[#B93E32] dark:bg-rose-500';
  }
}

export function AseanGapExplorer() {
  const aseanCountries = useMemo(
    () =>
      ASIA_CPI_DATA.filter((d) => d.subregion === 'Southeast Asia').sort(
        (a, b) => b.score - a.score
      ),
    []
  );

  const [selectedName, setSelectedName] = useState<string>('Philippines');

  const selected =
    aseanCountries.find((c) => c.name === selectedName) ??
    aseanCountries.find((c) => c.isPhilippines) ??
    aseanCountries[0];

  const deltaFromPh = selected.score - CPI_BENCHMARKS.philippines2025Score;
  const deltaFromGlobal = selected.score - CPI_BENCHMARKS.globalAverage;
  const deltaFromRegion = selected.score - CPI_BENCHMARKS.asiaPacificAverage;

  return (
    <section
      id="asean"
      className="py-12 sm:py-16 border-b border-stone-200 dark:border-stone-800 bg-[#F2EFE9]/60 dark:bg-stone-900/40"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
          <div>
            <span className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
              02 · Southeast Asian Peer Comparison
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100 text-balance">
              Ninth of Eleven: Inside the ASEAN Spread
            </h2>
          </div>
          <p className="text-sm text-stone-600 dark:text-stone-400 max-w-md">
            Select any Southeast Asian nation below to compare its score, global
            standing, and exact point gap relative to the Philippines (32).
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800 bg-[#FBF9F5] dark:bg-[#141413]">
            {aseanCountries.map((country, idx) => {
              const isSelected = country.name === selected.name;
              const diff = country.score - CPI_BENCHMARKS.philippines2025Score;

              return (
                <button
                  key={country.name}
                  type="button"
                  onClick={() => setSelectedName(country.name)}
                  className={`w-full text-left px-4 py-3.5 flex items-center gap-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0B4F96] ${
                    isSelected
                      ? 'bg-[#0B4F96]/10 dark:bg-[#6FB1F2]/15'
                      : country.isPhilippines
                        ? 'bg-[#0B4F96]/5 dark:bg-[#6FB1F2]/5 hover:bg-[#0B4F96]/10'
                        : 'hover:bg-stone-100 dark:hover:bg-stone-800/50'
                  }`}
                >
                  <span className="w-6 font-mono text-xs text-stone-500 dark:text-stone-400 tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="w-32 sm:w-40 shrink-0">
                    <span
                      className={`block text-sm truncate ${
                        country.isPhilippines
                          ? 'font-semibold text-[#0B4F96] dark:text-[#6FB1F2]'
                          : 'font-medium text-stone-900 dark:text-stone-100'
                      }`}
                    >
                      {country.name}
                    </span>
                    <span className="block text-[11px] text-stone-500 dark:text-stone-400">
                      {country.tier}
                    </span>
                  </div>

                  <div className="flex-1 hidden sm:block">
                    <div className="h-2.5 w-full bg-stone-200 dark:bg-stone-800 rounded-xs overflow-hidden">
                      <div
                        className={`h-full ${getTierBarColor(country.tier, country.isPhilippines)}`}
                        style={{ width: `${country.score}%` }}
                      />
                    </div>
                  </div>

                  <div className="ml-auto flex items-center gap-4 shrink-0 font-mono tabular-nums">
                    <span className="text-xs text-stone-500 dark:text-stone-400 w-20 text-right hidden md:inline">
                      {diff === 0
                        ? '0'
                        : diff > 0
                          ? `+${diff} vs PH`
                          : `${diff} vs PH`}
                    </span>
                    <span className="text-sm font-semibold text-stone-900 dark:text-stone-100 w-8 text-right">
                      {country.score}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 p-6 bg-[#FBF9F5] dark:bg-[#141413] border border-stone-200 dark:border-stone-800 rounded-sm">
            <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
              <span>Selected Peer Profile</span>
              <span className="font-mono tabular-nums">
                Global Rank #{selected.globalRank}
              </span>
            </div>

            <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100">
              {selected.name}
            </h3>

            <div className="mt-1 flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
              <span>{selected.subregion}</span>
              <span aria-hidden="true">·</span>
              <span>Tier: {selected.tier}</span>
              <span aria-hidden="true">·</span>
              <span>Asia Rank #{selected.asiaRank}</span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 py-4 border-y border-stone-200 dark:border-stone-800">
              <div>
                <span className="block text-xs text-stone-500 dark:text-stone-400">
                  CPI 2025 Score
                </span>
                <span className="mt-1 block font-mono text-3xl font-semibold tabular-nums text-stone-900 dark:text-stone-100">
                  {selected.score}
                  <span className="text-sm font-normal text-stone-500">
                    /100
                  </span>
                </span>
              </div>
              <div>
                <span className="block text-xs text-stone-500 dark:text-stone-400">
                  Vs. Philippines (32)
                </span>
                <span
                  className={`mt-1 block font-mono text-xl font-semibold tabular-nums ${
                    deltaFromPh > 0
                      ? 'text-[#1A7A52] dark:text-emerald-400'
                      : deltaFromPh < 0
                        ? 'text-[#B93E32] dark:text-rose-400'
                        : 'text-[#0B4F96] dark:text-[#6FB1F2]'
                  }`}
                >
                  {formatDelta(selected.score)}
                </span>
              </div>
            </div>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-stone-600 dark:text-stone-400">
                  Vs. Global Average ({CPI_BENCHMARKS.globalAverage})
                </dt>
                <dd className="font-mono font-medium tabular-nums text-stone-900 dark:text-stone-100">
                  {deltaFromGlobal >= 0
                    ? `+${deltaFromGlobal} pts`
                    : `${deltaFromGlobal} pts`}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-stone-600 dark:text-stone-400">
                  Vs. Asia-Pacific Average ({CPI_BENCHMARKS.asiaPacificAverage})
                </dt>
                <dd className="font-mono font-medium tabular-nums text-stone-900 dark:text-stone-100">
                  {deltaFromRegion >= 0
                    ? `+${deltaFromRegion} pts`
                    : `${deltaFromRegion} pts`}
                </dd>
              </div>
            </dl>

            <p className="mt-5 pt-4 border-t border-stone-200 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
              {selected.isPhilippines
                ? 'The Philippines trails Thailand (33) by 1 point, Indonesia and Laos (34) by 2 points, Vietnam (41) by 9 points, Malaysia (52) by 20 points, and Singapore (84) by 52 points.'
                : deltaFromPh > 0
                  ? `${selected.name} sits ${deltaFromPh} point${deltaFromPh === 1 ? '' : 's'} above the Philippines in the 2025 index and ranks #${selected.globalRank} globally out of 182.`
                  : `${selected.name} sits ${Math.abs(deltaFromPh)} point${Math.abs(deltaFromPh) === 1 ? '' : 's'} below the Philippines in the 2025 index and ranks #${selected.globalRank} globally out of 182.`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
