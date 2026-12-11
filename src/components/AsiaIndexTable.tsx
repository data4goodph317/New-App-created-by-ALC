import { useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Crosshair,
  Moon,
  RotateCcw,
  Search,
  Sun,
  X,
} from 'lucide-react';
import {
  ASIA_CPI_DATA,
  CPI_BENCHMARKS,
  CountryCPI,
  SUBREGIONS,
  Subregion,
} from '../data/cpi2025';

export type SortKey = 'asiaRank' | 'name' | 'subregion' | 'score' | 'globalRank';

interface AsiaIndexTableProps {
  isDark: boolean;
  onToggleTheme: () => void;
  selectedSubregion: 'All' | Subregion;
  onSubregionChange: (reg: 'All' | Subregion) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortKey: SortKey;
  sortDir: 1 | -1;
  onSortChange: (key: SortKey) => void;
  filteredRows: CountryCPI[];
}

function getScoreBarClass(tier: CountryCPI['tier'], isPh: boolean): string {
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

function getTierTextClass(tier: CountryCPI['tier']): string {
  switch (tier) {
    case 'Clean':
      return 'text-[#14532D] dark:text-emerald-300';
    case 'Moderate':
      return 'text-[#4D7C0F] dark:text-lime-300';
    case 'Elevated Risk':
      return 'text-[#9A3412] dark:text-amber-300';
    case 'Severe':
      return 'text-[#991B1B] dark:text-rose-300';
  }
}

export function AsiaIndexTable({
  isDark,
  onToggleTheme,
  selectedSubregion,
  onSubregionChange,
  searchQuery,
  onSearchChange,
  sortKey,
  sortDir,
  onSortChange,
  filteredRows,
}: AsiaIndexTableProps) {
  const [focusedCountry, setFocusedCountry] = useState<string>('Philippines');
  const philippinesRowRef = useRef<HTMLTableRowElement | null>(null);

  const stats = useMemo(() => {
    if (filteredRows.length === 0) {
      return { count: 0, avg: '—', max: '—', min: '—' };
    }
    const scores = filteredRows.map((d) => d.score);
    const total = scores.reduce((acc, s) => acc + s, 0);
    return {
      count: filteredRows.length,
      avg: (total / filteredRows.length).toFixed(1),
      max: String(Math.max(...scores)),
      min: String(Math.min(...scores)),
    };
  }, [filteredRows]);

  const activeRow =
    filteredRows.find((r) => r.name === focusedCountry) ??
    ASIA_CPI_DATA.find((r) => r.name === focusedCountry) ??
    ASIA_CPI_DATA.find((r) => r.isPhilippines)!;

  const handleJumpToPhilippines = () => {
    if (selectedSubregion !== 'All' && selectedSubregion !== 'Southeast Asia') {
      onSubregionChange('All');
    }
    if (searchQuery.trim() !== '') {
      onSearchChange('');
    }
    setFocusedCountry('Philippines');
    setTimeout(() => {
      philippinesRowRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 60);
  };

  const renderSortIcon = (key: SortKey) => {
    if (sortKey !== key) {
      return (
        <ArrowUpDown
          className="w-3.5 h-3.5 text-stone-400 inline-block ml-1"
          aria-hidden="true"
        />
      );
    }
    return sortDir === 1 ? (
      <ArrowUp
        className="w-3.5 h-3.5 text-[#0B4F96] dark:text-[#6FB1F2] inline-block ml-1"
        aria-hidden="true"
      />
    ) : (
      <ArrowDown
        className="w-3.5 h-3.5 text-[#0B4F96] dark:text-[#6FB1F2] inline-block ml-1"
        aria-hidden="true"
      />
    );
  };

  const isFiltered = selectedSubregion !== 'All' || searchQuery.trim() !== '';

  return (
    <section
      id="index"
      className="py-12 sm:py-16 border-b border-stone-200 dark:border-stone-800"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
          <div>
            <span className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
              03 · Complete Dataset (49 Countries &amp; Territories)
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100 text-balance">
              CPI 2025 Asia Index
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleJumpToPhilippines}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#0B4F96] dark:text-[#6FB1F2] border border-[#0B4F96]/35 dark:border-[#6FB1F2]/35 hover:bg-[#0B4F96]/10 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Locate Philippines</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light paper theme' : 'Switch to dark slate theme'}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-stone-700 dark:text-stone-200 border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Paper Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Slate Dark</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter by Asian subregion"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F2EFE9] dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-md"
          >
            {SUBREGIONS.map((reg) => {
              const active = selectedSubregion === reg;
              return (
                <button
                  key={reg}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSubregionChange(reg)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0B4F96] text-white dark:bg-[#6FB1F2] dark:text-stone-950'
                      : 'text-stone-700 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white'
                  }`}
                >
                  {reg}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 w-full lg:w-80">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search country or territory…"
                aria-label="Search a country or territory"
                className="w-full pl-9 pr-8 py-2 text-sm bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 placeholder:text-stone-400 border border-stone-300 dark:border-stone-700 rounded-md focus:outline-2 focus:outline-[#0B4F96]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {isFiltered && (
              <button
                type="button"
                onClick={() => {
                  onSubregionChange('All');
                  onSearchChange('');
                }}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-stone-700 dark:text-stone-200 border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 border-y border-stone-200 dark:border-stone-800 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-200 dark:divide-stone-800">
          <div className="py-3.5 px-4 first:pl-0">
            <span className="block text-[11px] uppercase tracking-widest text-stone-500 dark:text-stone-400">
              Shown
            </span>
            <span className="mt-0.5 block font-mono text-xl font-semibold tabular-nums text-stone-900 dark:text-stone-100">
              {stats.count}
            </span>
          </div>
          <div className="py-3.5 px-4">
            <span className="block text-[11px] uppercase tracking-widest text-stone-500 dark:text-stone-400">
              Simple Average
            </span>
            <span className="mt-0.5 block font-mono text-xl font-semibold tabular-nums text-stone-900 dark:text-stone-100">
              {stats.avg}
            </span>
          </div>
          <div className="py-3.5 px-4">
            <span className="block text-[11px] uppercase tracking-widest text-stone-500 dark:text-stone-400">
              Highest Score
            </span>
            <span className="mt-0.5 block font-mono text-xl font-semibold tabular-nums text-[#14532D] dark:text-emerald-400">
              {stats.max}
            </span>
          </div>
          <div className="py-3.5 px-4">
            <span className="block text-[11px] uppercase tracking-widest text-stone-500 dark:text-stone-400">
              Lowest Score
            </span>
            <span className="mt-0.5 block font-mono text-xl font-semibold tabular-nums text-[#991B1B] dark:text-rose-400">
              {stats.min}
            </span>
          </div>
        </div>

        <div className="mt-4 px-4 py-3 bg-[#F2EFE9]/70 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-sm flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2 text-stone-700 dark:text-stone-300">
            <span className="font-semibold text-stone-900 dark:text-stone-100">
              {activeRow.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>{activeRow.subregion}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              Score {activeRow.score}/100 ({activeRow.tier})
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              Global #{activeRow.globalRank}
            </span>
          </div>
          <div className="font-mono tabular-nums text-stone-600 dark:text-stone-400">
            {activeRow.isPhilippines
              ? 'Reference baseline (32)'
              : activeRow.score - CPI_BENCHMARKS.philippines2025Score >= 0
                ? `+${activeRow.score - CPI_BENCHMARKS.philippines2025Score} pts vs Philippines`
                : `${activeRow.score - CPI_BENCHMARKS.philippines2025Score} pts vs Philippines`}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto border border-stone-200 dark:border-stone-800 rounded-sm bg-white dark:bg-[#141413]">
          {filteredRows.length === 0 ? (
            <div className="py-14 px-6 text-center">
              <p className="font-serif text-lg text-stone-800 dark:text-stone-200">
                No Asian countries or territories match “{searchQuery}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  onSubregionChange('All');
                  onSearchChange('');
                }}
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#0B4F96] hover:bg-[#093F78] rounded-md transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Show all 49 entries</span>
              </button>
            </div>
          ) : (
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="bg-[#F2EFE9] dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 text-xs uppercase tracking-wider text-stone-600 dark:text-stone-300">
                  <th className="py-3 px-4 text-right font-medium w-24">
                    <button
                      type="button"
                      onClick={() => onSortChange('asiaRank')}
                      className="inline-flex items-center justify-end w-full hover:text-stone-950 dark:hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      Asia rank {renderSortIcon('asiaRank')}
                    </button>
                  </th>
                  <th className="py-3 px-4 font-medium">
                    <button
                      type="button"
                      onClick={() => onSortChange('name')}
                      className="inline-flex items-center hover:text-stone-950 dark:hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      Country / territory {renderSortIcon('name')}
                    </button>
                  </th>
                  <th className="py-3 px-4 font-medium">
                    <button
                      type="button"
                      onClick={() => onSortChange('subregion')}
                      className="inline-flex items-center hover:text-stone-950 dark:hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      Subregion {renderSortIcon('subregion')}
                    </button>
                  </th>
                  <th className="py-3 px-4 text-right font-medium w-24">
                    <button
                      type="button"
                      onClick={() => onSortChange('score')}
                      className="inline-flex items-center justify-end w-full hover:text-stone-950 dark:hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      Score {renderSortIcon('score')}
                    </button>
                  </th>
                  <th className="py-3 px-4 font-medium w-56">
                    Scale &amp; Tier
                  </th>
                  <th className="py-3 px-4 text-right font-medium w-28">
                    <button
                      type="button"
                      onClick={() => onSortChange('globalRank')}
                      className="inline-flex items-center justify-end w-full hover:text-stone-950 dark:hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      Global rank {renderSortIcon('globalRank')}
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-stone-800 text-sm">
                {filteredRows.map((row) => {
                  const isFocused = row.name === focusedCountry;
                  return (
                    <tr
                      key={row.name}
                      ref={row.isPhilippines ? philippinesRowRef : undefined}
                      onClick={() => setFocusedCountry(row.name)}
                      className={`cursor-pointer transition-colors ${
                        row.isPhilippines
                          ? 'bg-[#0B4F96]/12 dark:bg-[#6FB1F2]/18 font-semibold'
                          : isFocused
                            ? 'bg-stone-100 dark:bg-stone-800/70'
                            : 'hover:bg-stone-50 dark:hover:bg-stone-900/50'
                      }`}
                    >
                      <td className="py-2.5 px-4 text-right font-mono tabular-nums text-stone-600 dark:text-stone-400">
                        {row.asiaRank}
                      </td>
                      <td
                        className={`py-2.5 px-4 ${
                          row.isPhilippines
                            ? 'text-[#0B4F96] dark:text-[#6FB1F2]'
                            : 'text-stone-900 dark:text-stone-100'
                        }`}
                      >
                        {row.name}
                      </td>
                      <td className="py-2.5 px-4 text-stone-600 dark:text-stone-400 text-xs">
                        {row.subregion}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono font-semibold tabular-nums text-stone-900 dark:text-stone-100">
                        {row.score}
                      </td>
                      <td className="py-2.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-stone-200 dark:bg-stone-800 rounded-xs overflow-hidden">
                            <div
                              className={`h-full ${getScoreBarClass(row.tier, row.isPhilippines)}`}
                              style={{ width: `${row.score}%` }}
                            />
                          </div>
                          <span
                            className={`text-[11px] font-medium w-20 text-right shrink-0 ${getTierTextClass(row.tier)}`}
                          >
                            {row.tier}
                          </span>
                        </div>
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono tabular-nums text-stone-600 dark:text-stone-400">
                        {row.globalRank}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
}
