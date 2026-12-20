import Fuse, { IFuseOptions } from 'fuse.js';
import { SEARCHABLE_ITEMS, SearchItem } from '@/data/searchData';

const fuseOptions: IFuseOptions<SearchItem> = {
  keys: [
    { name: 'title', weight: 0.4 },
    { name: 'category', weight: 0.2 },
    { name: 'keywords', weight: 0.2 },
    { name: 'description', weight: 0.2 },
  ],
  threshold: 0.35, // Balanced fuzzy matching sensitivity
  ignoreLocation: true,
  minMatchCharLength: 1,
};

const fuseEngine = new Fuse(SEARCHABLE_ITEMS, fuseOptions);

export function querySearchIndex(query: string): SearchItem[] {
  const trimmed = query.trim();
  if (!trimmed) {
    return [];
  }
  const results = fuseEngine.search(trimmed);
  return results.map((result) => result.item);
}
