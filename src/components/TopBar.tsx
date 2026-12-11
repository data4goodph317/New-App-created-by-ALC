import { Download } from 'lucide-react';

interface TopBarProps {
  onExportCsv: () => void;
}

export function TopBar({ onExportCsv }: TopBarProps) {
  return (
    <header className="border-b border-stone-200 dark:border-stone-800 bg-[#FBF9F5] dark:bg-[#141413]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#overview"
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B4F96]"
        >
          CPI 2025 · Philippines
        </a>

        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600 dark:text-stone-300"
        >
          <a
            href="#overview"
            className="hover:text-stone-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Overview
          </a>
          <a
            href="#essay"
            className="hover:text-stone-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Analysis
          </a>
          <a
            href="#asean"
            className="hover:text-stone-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            ASEAN Context
          </a>
          <a
            href="#index"
            className="hover:text-stone-900 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Asia Index
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onExportCsv}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-[#0B4F96] hover:bg-[#093F78] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B4F96]"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>
    </header>
  );
}
