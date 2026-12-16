import { useMemo } from 'react';
import type { Item, Collection } from '../types';

export interface SeriesSuggestion {
  seriesName: string;
  items: Item[];
}

export const useSeriesDetector = (items: Item[], collection?: Collection): SeriesSuggestion[] => {
  return useMemo(() => {
    if (!collection || collection.type !== 'Books' || !items || items.length === 0) {
      return [];
    }

    const byAuthor: Record<string, Item[]> = {};
    items.forEach(item => {
      const author = item.customData?.author?.trim() || 'Unknown';
      if (author && author !== 'Unknown' && author !== 'N/A') {
        if (!byAuthor[author]) byAuthor[author] = [];
        byAuthor[author].push(item);
      }
    });

    const foundSuggestions: SeriesSuggestion[] = [];

    for (const author in byAuthor) {
      const authorItems = byAuthor[author];
      if (authorItems.length < 2) continue;

      const prefixes: Record<string, Set<Item>> = {};

      authorItems.forEach(item => {
        const titleStr = item.title;
        const possiblePrefixes: string[] = [];

        if (titleStr.includes(':')) {
          possiblePrefixes.push(titleStr.split(':')[0].trim());
        }
        if (titleStr.includes(' - ')) {
          possiblePrefixes.push(titleStr.split(' - ')[0].trim());
        }

        const match = titleStr.match(/^(.*?)(?:,|\s-|\s:|\(|Book|Vol|Volume|#|\sPart)/i);
        if (match && match[1]) {
          const prefix = match[1].trim();
          if (prefix.length > 3 && prefix !== titleStr) {
            possiblePrefixes.push(prefix);
          }
        }

        possiblePrefixes.forEach(p => {
          const cleanP = p.replace(/^(The|A|An)\s+/i, '');
          if (cleanP.length > 3) {
            if (!prefixes[cleanP]) prefixes[cleanP] = new Set();
            prefixes[cleanP].add(item);
          }
        });
      });

      for (const prefix in prefixes) {
        const matchedItems = Array.from(prefixes[prefix]);
        if (matchedItems.length >= 2) {
          const needsTagging = matchedItems.some(i => i.customData?.series?.toLowerCase() !== prefix.toLowerCase());
          if (needsTagging) {
            foundSuggestions.push({
              seriesName: prefix,
              items: matchedItems
            });
          }
        }
      }
    }

    const deduplicated: SeriesSuggestion[] = [];
    const seenItemIds = new Set<string>();

    foundSuggestions.sort((a, b) => b.items.length - a.items.length || b.seriesName.length - a.seriesName.length);

    for (const sug of foundSuggestions) {
      const unseenItems = sug.items.filter(i => !seenItemIds.has(i.id));
      if (unseenItems.length >= 2) {
        deduplicated.push({ ...sug, items: unseenItems });
        unseenItems.forEach(i => seenItemIds.add(i.id));
      }
    }

    return deduplicated;
  }, [items, collection]);
};
