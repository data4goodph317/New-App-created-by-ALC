export type Subregion =
  | 'East Asia'
  | 'Southeast Asia'
  | 'South Asia'
  | 'Central Asia'
  | 'West Asia';

export type ScoreTier = 'Clean' | 'Moderate' | 'Elevated Risk' | 'Severe';

export interface CountryCPI {
  name: string;
  subregion: Subregion;
  score: number;
  globalRank: number;
  asiaRank: number;
  tier: ScoreTier;
  isPhilippines: boolean;
}

export interface AnalysisPoint {
  index: string;
  headline: string;
  summary: string;
  metricTag: string;
}

export const CPI_BENCHMARKS = {
  philippines2025Score: 32,
  philippines2025GlobalRank: 120,
  philippines2024Score: 33,
  philippines2024GlobalRank: 114,
  philippinesAsiaRank: 31,
  philippinesAseanRank: 9,
  totalAsiaTerritories: 49,
  totalAseanCountries: 11,
  totalGlobalCountries: 182,
  globalAverage: 42,
  asiaPacificAverage: 45,
  publishedDate: '10 February 2026',
  sourceName: 'Transparency International, CPI 2025',
} as const;

export const SUBREGIONS: Array<'All' | Subregion> = [
  'All',
  'East Asia',
  'Southeast Asia',
  'South Asia',
  'Central Asia',
  'West Asia',
];

export function getScoreTier(score: number): ScoreTier {
  if (score >= 70) return 'Clean';
  if (score >= 50) return 'Moderate';
  if (score >= 30) return 'Elevated Risk';
  return 'Severe';
}

const RAW_ASIA_DATA: Array<[string, Subregion, number, number]> = [
  ['Hong Kong', 'East Asia', 76, 12],
  ['Japan', 'East Asia', 71, 18],
  ['Taiwan', 'East Asia', 68, 24],
  ['South Korea', 'East Asia', 63, 31],
  ['China', 'East Asia', 43, 76],
  ['Mongolia', 'East Asia', 31, 124],
  ['North Korea', 'East Asia', 15, 172],
  ['Singapore', 'Southeast Asia', 84, 3],
  ['Brunei', 'Southeast Asia', 63, 31],
  ['Malaysia', 'Southeast Asia', 52, 54],
  ['Timor-Leste', 'Southeast Asia', 44, 73],
  ['Vietnam', 'Southeast Asia', 41, 81],
  ['Indonesia', 'Southeast Asia', 34, 109],
  ['Laos', 'Southeast Asia', 34, 109],
  ['Thailand', 'Southeast Asia', 33, 116],
  ['Philippines', 'Southeast Asia', 32, 120],
  ['Cambodia', 'Southeast Asia', 20, 163],
  ['Myanmar', 'Southeast Asia', 16, 169],
  ['Bhutan', 'South Asia', 71, 18],
  ['India', 'South Asia', 39, 91],
  ['Maldives', 'South Asia', 39, 91],
  ['Sri Lanka', 'South Asia', 35, 107],
  ['Nepal', 'South Asia', 34, 109],
  ['Pakistan', 'South Asia', 28, 136],
  ['Bangladesh', 'South Asia', 24, 150],
  ['Afghanistan', 'South Asia', 16, 169],
  ['Kazakhstan', 'Central Asia', 38, 96],
  ['Uzbekistan', 'Central Asia', 31, 124],
  ['Kyrgyzstan', 'Central Asia', 26, 142],
  ['Tajikistan', 'Central Asia', 19, 166],
  ['Turkmenistan', 'Central Asia', 17, 167],
  ['United Arab Emirates', 'West Asia', 69, 21],
  ['Israel', 'West Asia', 62, 35],
  ['Qatar', 'West Asia', 58, 41],
  ['Saudi Arabia', 'West Asia', 57, 45],
  ['Cyprus', 'West Asia', 55, 49],
  ['Oman', 'West Asia', 52, 54],
  ['Bahrain', 'West Asia', 50, 56],
  ['Georgia', 'West Asia', 50, 56],
  ['Jordan', 'West Asia', 50, 56],
  ['Armenia', 'West Asia', 46, 65],
  ['Kuwait', 'West Asia', 46, 65],
  ['Türkiye', 'West Asia', 31, 124],
  ['Azerbaijan', 'West Asia', 30, 130],
  ['Iraq', 'West Asia', 28, 136],
  ['Iran', 'West Asia', 23, 153],
  ['Lebanon', 'West Asia', 23, 153],
  ['Syria', 'West Asia', 15, 172],
  ['Yemen', 'West Asia', 13, 177],
];

const SORTED_BY_SCORE = [...RAW_ASIA_DATA].sort((a, b) => b[2] - a[2]);

export const ASIA_CPI_DATA: CountryCPI[] = SORTED_BY_SCORE.map(
  ([name, subregion, score, globalRank]) => {
    const asiaRank =
      1 + SORTED_BY_SCORE.filter((item) => item[2] > score).length;
    return {
      name,
      subregion,
      score,
      globalRank,
      asiaRank,
      tier: getScoreTier(score),
      isPhilippines: name === 'Philippines',
    };
  }
);

export const MAKATI_CBD_IMAGE_SRC =
  '/src/assets/images/manila_financial_district_1796945679959.jpg';

export const ANALYSIS_FINDINGS: AnalysisPoint[] = [
  {
    index: '01',
    headline: 'Worst ranking on record',
    summary:
      'The Philippines scored 32 and ranked 120th out of 182 countries and territories, tied with Angola, El Salvador, and Togo. In the previous edition it scored 33 and ranked 114th—a drop of six places and one point.',
    metricTag: '32 pts · Rank 120 (-6)',
  },
  {
    index: '02',
    headline: 'Below the world and regional averages',
    summary:
      'The global average stands at 42 and the Asia-Pacific average at 45, placing the Philippines 10 points below the world mean and 13 points below its regional benchmark.',
    metricTag: '-10 World · -13 Regional',
  },
  {
    index: '03',
    headline: 'Lower-middle among Asian peers',
    summary:
      'Across the 49 Asian countries and territories tracked in this geographic scope, 30 score higher, placing the Philippines 31st. Within the 11 Southeast Asian nations it ranks 9th; only Cambodia (20) and Myanmar (16) score lower.',
    metricTag: '31st in Asia · 9th in ASEAN',
  },
  {
    index: '04',
    headline: 'Clustered near ASEAN neighbours, far from regional leaders',
    summary:
      'Thailand sits at 33, Indonesia and Laos at 34, Vietnam at 41, Malaysia at 52, and Singapore at 84. The score gap stands at 20 points behind Malaysia and 52 points behind Singapore.',
    metricTag: '20 pts to MY · 52 pts to SG',
  },
  {
    index: '05',
    headline: 'Economic context reported in the press',
    summary:
      'BusinessWorld links the slide to a corruption scandal that slowed economic growth and weighed on investor and consumer confidence. Transparency International notes the CPI measures perceptions of public-sector corruption among experts and business people rather than proving individual cases.',
    metricTag: 'Perception-based index',
  },
];

export const METHODOLOGICAL_NOTES: string[] = [
  'The Philippines row is highlighted throughout the Asia index. Global rank is out of 182 countries and territories; tied scores share a rank. “Asia rank” is computed from the 49 scores listed here, with ties shared.',
  'Geographic Asia is used for regional comparison, so West Asia (Middle East), the Caucasus, Central Asia, and Cyprus are included. Transparency International classifies them under other regions (Middle East & North Africa, Eastern Europe & Central Asia, Western Europe & EU). Transcontinental Russia and Egypt are excluded.',
  'Hong Kong and Taiwan are scored separately by the CPI. The State of Palestine is omitted from the 2025 CPI because it was rated by fewer than the three required sources. Macau is not scored.',
  'Scores are not directly comparable year to year without checking the statistical margin of error published on Transparency International’s individual country pages.',
];
