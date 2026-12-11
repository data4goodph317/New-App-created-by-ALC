import { Download, FileText } from 'lucide-react';
import { CPI_BENCHMARKS, METHODOLOGICAL_NOTES } from '../data/cpi2025';

interface MethodologyFooterProps {
  onOpenSourceSheet: () => void;
  onExportCsv: () => void;
}

export function MethodologyFooter({
  onOpenSourceSheet,
  onExportCsv,
}: MethodologyFooterProps) {
  return (
    <footer className="py-12 sm:py-16 bg-[#F2EFE9]/50 dark:bg-stone-950/60">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <span className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
              Methodological Notes
            </span>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-stone-900 dark:text-stone-100">
              Scope &amp; Statistical Caveats
            </h2>
            <p className="mt-3 text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
              Figures reflect {CPI_BENCHMARKS.sourceName}, published{' '}
              {CPI_BENCHMARKS.publishedDate}.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenSourceSheet}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-stone-700 dark:text-stone-200 border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-md transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Inspect Original Sheet</span>
              </button>
              <button
                type="button"
                onClick={onExportCsv}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-stone-700 dark:text-stone-200 border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-md transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download CSV</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-stone-200 dark:divide-stone-800 border-y border-stone-200 dark:border-stone-800">
              {METHODOLOGICAL_NOTES.map((note, idx) => (
                <li key={idx} className="py-4 flex gap-4 text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  <span className="font-mono text-xs text-stone-400 dark:text-stone-500 pt-0.5 tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{note}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-stone-200 dark:border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
          <span>
            Philippines CPI 2025 Editorial Dossier
          </span>
          <span>Source: Transparency International CPI 2025</span>
        </div>
      </div>
    </footer>
  );
}
