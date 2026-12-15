/** MLS shapes on top of the shared ones (@mozabes/ygg-sports): the standings row and the stats shown. */
import type { GameDetail as SportsGameDetail, StandingsResponse as SportsStandings } from '@mozabes/ygg-sports';
import type { Conference } from './teams';

export type { Broadcast, BroadcastScope, Game, GameState, Highlight, PlayerGroup, PlayerLine, TeamBox } from '@mozabes/ygg-sports';
export type GameDetail = SportsGameDetail;
export type StandingsResponse = SportsStandings<Standing>;

export interface Standing {
  team: string;
  conf: Conference;
  /** Place in the conference, as ESPN ranks it (points, then tiebreakers). */
  seed: number;
  gp: number;
  wins: number;
  /** Draws. */
  draws: number;
  losses: number;
  points: number;
  gf: number;
  ga: number;
}

/** Team stats compared on a game page, in order. */
export const BOX_STATS: readonly { key: string; label: string; lowerIsBetter?: boolean }[] = [
  { key: 'possessionPct', label: 'Possession %' },
  { key: 'totalShots', label: 'Shots' },
  { key: 'shotsOnTarget', label: 'On target' },
  { key: 'wonCorners', label: 'Corners' },
  { key: 'totalPasses', label: 'Passes' },
  { key: 'accuratePasses', label: 'Accurate passes' },
  { key: 'saves', label: 'Saves' },
  { key: 'totalTackles', label: 'Tackles' },
  { key: 'interceptions', label: 'Interceptions' },
  { key: 'offsides', label: 'Offsides', lowerIsBetter: true },
  { key: 'foulsCommitted', label: 'Fouls', lowerIsBetter: true },
  { key: 'yellowCards', label: 'Yellow cards', lowerIsBetter: true },
  { key: 'redCards', label: 'Red cards', lowerIsBetter: true },
];

/**
 * ESPN gives each MLS round its own season type; this maps them to 1 preseason and the like,
 * 2 regular season, 3 playoffs (Leagues Cup and the All-Star Game count as 1: not league games).
 */
export function seasonTypeOf(slug: string): number {
  if (/playoff|mls-cup/i.test(slug)) return 3;
  if (/regular/i.test(slug)) return 2;
  return 1;
}

/** ESPN's note, without the league's name: "Eastern Conference - Final"; null for ordinary games. */
export function noteOf(altGameNote: string | undefined | null): string | null {
  const n = (altGameNote ?? '').replace(/^MLS,?\s*/i, '').trim();
  return n || null;
}
