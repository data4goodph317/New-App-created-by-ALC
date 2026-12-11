import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';

interface SourceArchiveModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SOURCE_PATH = '/assets/aistudio/cpi-2025-asia_ff1e1580.html';

export function SourceArchiveModal({
  isOpen,
  onClose,
}: SourceArchiveModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Original CPI 2025 Asia source document"
      className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[85vh] bg-[#FBF9F5] dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-sm flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-stone-200 dark:border-stone-800">
          <div>
            <h3 className="font-serif text-base font-semibold text-stone-900 dark:text-stone-100">
              Attached Source Sheet · CPI 2025 Asia
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={SOURCE_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B4F96] dark:text-[#6FB1F2] hover:underline"
            >
              <span>Open Standalone</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close source sheet"
              className="p-1.5 text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-white rounded-sm cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <iframe
          src={SOURCE_PATH}
          title="Original CPI 2025 Asia HTML document"
          className="w-full flex-1 bg-white"
        />
      </div>
    </div>
  );
}
