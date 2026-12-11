import { ArrowDownRight, FileText } from 'lucide-react';
import { CPI_BENCHMARKS, MAKATI_CBD_IMAGE_SRC } from '../data/cpi2025';
import { ResilientImage } from './ResilientImage';

interface HeroBroadsheetProps {
  onOpenSourceSheet: () => void;
}

export function HeroBroadsheet({
  onOpenSourceSheet,
}: HeroBroadsheetProps) {
  return (
    <section id="overview" className="pt-8 sm:pt-12 pb-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
                <span>{CPI_BENCHMARKS.sourceName}</span>
                <span aria-hidden="true">·</span>
                <span>Published {CPI_BENCHMARKS.publishedDate}</span>
              </div>

              <h1
                className="mt-4 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 leading-[1.12] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)' }}
              >
                The Philippines in the Corruption Perceptions Index 2025
              </h1>

              <p className="mt-3 text-sm font-medium text-stone-600 dark:text-stone-400">
                By <span className="text-stone-900 dark:text-stone-100">Arnel Lopez Cadeliña</span>
              </p>

              <p className="mt-5 text-base sm:text-lg text-stone-700 dark:text-stone-300 leading-relaxed max-w-xl">
                Scoring 32 out of 100 and ranking 120th out of 182 countries and
                territories, the Philippines recorded its lowest standing on
                record—sitting 10 points below the global average and trailing
                eight of its ten ASEAN neighbours.
              </p>

              <p className="mt-3 text-sm text-stone-500 dark:text-stone-400 leading-relaxed max-w-xl">
                Scale runs from 0 (highly corrupt) to 100 (very clean),
                measuring expert and business perceptions of public-sector
                integrity.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#index"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-white rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore 49 Asian Peers</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenSourceSheet}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-stone-700 dark:text-stone-200 border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800/70 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>View Source Sheet</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full min-h-[260px] lg:min-h-[380px] overflow-hidden rounded-sm border border-stone-200 dark:border-stone-800 bg-stone-200 dark:bg-stone-900">
              <ResilientImage
                src={MAKATI_CBD_IMAGE_SRC}
                alt="Makati Central Business District, Philippines"
                fallbackTitle="Makati Central Business District"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-10 border-y border-stone-200 dark:border-stone-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-stone-200 dark:divide-stone-800">
          <div className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
            <span className="block text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
              Philippines Score
            </span>
            <div className="mt-1.5 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-[#0B4F96] dark:text-[#6FB1F2]">
              32 <span className="text-base font-normal text-stone-500">/ 100</span>
            </div>
            <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
              Down 1 point from 33 in the prior index
            </p>
          </div>

          <div className="py-5 sm:px-6">
            <span className="block text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
              Global Standing
            </span>
            <div className="mt-1.5 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-stone-900 dark:text-stone-100">
              120th <span className="text-base font-normal text-stone-500">/ 182</span>
            </div>
            <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
              Fell 6 places; tied with Angola, El Salvador, Togo
            </p>
          </div>

          <div className="py-5 sm:px-6">
            <span className="block text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
              Asia &amp; ASEAN Rank
            </span>
            <div className="mt-1.5 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-stone-900 dark:text-stone-100">
              31st <span className="text-base font-normal text-stone-500">/ 49</span>
            </div>
            <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
              9th of 11 Southeast Asian countries
            </p>
          </div>

          <div className="py-5 sm:px-6 last:sm:pr-0">
            <span className="block text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
              Benchmark Gap
            </span>
            <div className="mt-1.5 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-[#9A3412] dark:text-amber-400">
              -10 <span className="text-base font-normal text-stone-500">/ -13 pts</span>
            </div>
            <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
              Below World (42) &amp; Asia-Pacific (45) averages
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
