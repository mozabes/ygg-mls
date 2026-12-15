import { teamByName } from './teams';

/** Major League Soccer's YouTube channel. */
export const CHANNEL_ID = 'UCSZbXT5TLLW_i-5W8FZpFsg';

export interface HighlightMatch {
  /** Home first, as MLS titles put it. */
  home: string;
  away: string;
  kind: 'full' | 'extended';
}

/**
 * The match a video names, or null for anything that isn't match highlights. MLS titles read
 * "Vancouver Whitecaps vs. St. Louis CITY SC | Full Match Highlights | 2026 Audi MLS Cup Playoffs",
 * home club first, with no date: the match is the pair's game the day of upload or the day before.
 */
export function matchHighlight(title: string): HighlightMatch | null {
  const parts = title.split('|').map((p) => p.trim());
  const kindPart = parts.find((p) => /match highlights/i.test(p));
  if (!kindPart) return null;
  const m = /^(.+?)\s+(?:vs\.?|v\.?)\s+(.+)$/i.exec(parts[0] ?? '');
  if (!m) return null;
  const home = teamByName(m[1]!);
  const away = teamByName(m[2]!);
  if (!home || !away || home === away) return null;
  return { home, away, kind: /extended/i.test(kindPart) ? 'extended' : 'full' };
}
