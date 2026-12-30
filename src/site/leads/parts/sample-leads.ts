/**
 * The numbers in the picture of the dashboard. They are made up and marked as "Sample data" on the page: never use them as results.
 * They belong together: the weeks, the kinds of leads and the places all add up to the same 188 leads.
 */
export const weeks: [came: number, checked: number, done: number][] = [
  [14, 11, 8],
  [18, 14, 11],
  [17, 14, 12],
  [23, 18, 15],
  [26, 21, 18],
  [24, 20, 17],
  [31, 26, 23],
  [35, 30, 27],
];

/** One line for each of the six rows of a page. */
const leads = [48, 39, 33, 28, 22, 18];
const done = [36, 27, 23, 18, 14, 13];
export const scores = [92, 81, 86, 74, 68, 77];
const places: Bar[] = [
  { name: 'Central', value: 61 },
  { name: 'North', value: 49 },
  { name: 'West', value: 42 },
  { name: 'South', value: 36 },
];
const prices = [31, 38, 46, 57, 64, 70];

export type Bar = { name: string; value: number };
/** What a tab compares: leads by kind, source or place, leads that are done, quality by kind or source, cost by source. */
export type Compare = 'kinds' | 'sources' | 'places' | 'done' | 'kind-quality' | 'source-quality' | 'source-cost';

const sorted = (bars: Bar[]) => bars.sort((a, b) => b.value - a.value);

export function compare(rows: [name: string, source: string][], by: Compare): { bars: Bar[]; unit: string } {
  if (by === 'places') return { bars: places, unit: '' };
  if (by === 'kinds' || by === 'done' || by === 'kind-quality') {
    const values = { kinds: leads, done, 'kind-quality': scores }[by];
    return { bars: sorted(rows.map(([name], index) => ({ name, value: values[index] }))), unit: '' };
  }
  const sources = [...new Set(rows.map(([, source]) => source))].map((name, place) => {
    const own = rows.flatMap(([, source], index) => (source === name ? [index] : []));
    const total = own.reduce((sum, index) => sum + leads[index], 0);
    const score = Math.round(own.reduce((sum, index) => sum + leads[index] * scores[index], 0) / total);
    return { name, value: by === 'sources' ? total : by === 'source-quality' ? score : prices[place] };
  });
  return { bars: sorted(sources), unit: by === 'source-cost' ? '$' : '' };
}
