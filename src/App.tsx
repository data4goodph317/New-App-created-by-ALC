import { useEffect, useMemo, useState } from 'react';
import { ASIA_CPI_DATA, Subregion } from './data/cpi2025';
import { AseanGapExplorer } from './components/AseanGapExplorer';
import { AsiaIndexTable, SortKey } from './components/AsiaIndexTable';
import { HeroBroadsheet } from './components/HeroBroadsheet';
import { MethodologyFooter } from './components/MethodologyFooter';
import { PhilippinesVisualEssay } from './components/PhilippinesVisualEssay';
import { SourceArchiveModal } from './components/SourceArchiveModal';
import { TopBar } from './components/TopBar';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  const [selectedSubregion, setSelectedSubregion] = useState<'All' | Subregion>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortKey, setSortKey] = useState<SortKey>('score');
  const [sortDir, setSortDir] = useState<1 | -1>(-1);
  const [isSourceModalOpen, setIsSourceModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = ASIA_CPI_DATA.filter((item) => {
      const matchesRegion =
        selectedSubregion === 'All' || item.subregion === selectedSubregion;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.subregion.toLowerCase().includes(q);
      return matchesRegion && matchesQuery;
    });

    return [...list].sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      if (typeof valA === 'string' && typeof valB === 'string') {
        return sortDir * valA.localeCompare(valB);
      }
      return (
        sortDir * (Number(valA) - Number(valB)) ||
        a.name.localeCompare(b.name)
      );
    });
  }, [selectedSubregion, searchQuery, sortKey, sortDir]);

  const handleSortChange = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 1 ? -1 : 1));
    } else {
      setSortKey(key);
      setSortDir(key === 'score' ? -1 : 1);
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Asia Rank',
      'Country / Territory',
      'Subregion',
      'CPI 2025 Score',
      'Tier',
      'Global Rank (of 182)',
    ];
    const rows = filteredRows.map((r) => [
      r.asiaRank,
      `"${r.name.replace(/"/g, '""')}"`,
      `"${r.subregion}"`,
      r.score,
      `"${r.tier}"`,
      r.globalRank,
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join(
      '\n'
    );
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'cpi-2025-asia-philippines.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-stone-900 dark:bg-[#141413] dark:text-stone-100 transition-colors">
      <TopBar onExportCsv={handleExportCsv} />

      <main>
        <HeroBroadsheet
          onOpenSourceSheet={() => setIsSourceModalOpen(true)}
        />

        <PhilippinesVisualEssay />

        <AseanGapExplorer />

        <AsiaIndexTable
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          selectedSubregion={selectedSubregion}
          onSubregionChange={setSelectedSubregion}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortKey={sortKey}
          sortDir={sortDir}
          onSortChange={handleSortChange}
          filteredRows={filteredRows}
        />
      </main>

      <MethodologyFooter
        onOpenSourceSheet={() => setIsSourceModalOpen(true)}
        onExportCsv={handleExportCsv}
      />

      <SourceArchiveModal
        isOpen={isSourceModalOpen}
        onClose={() => setIsSourceModalOpen(false)}
      />
    </div>
  );
}
