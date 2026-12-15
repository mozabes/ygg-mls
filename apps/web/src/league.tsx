/**
 * ygg-mls's web app: what the shared pages (@mozabes/ygg-sports/ui) need to know about MLS.
 */
import type { UiLeague } from '@mozabes/ygg-sports/ui';
import { BOX_STATS, classify, resolveWatch, seasonFor, seasonLabel, serviceLabel, SERVICES, TEAMS, type Game, type ServiceId, type Standing } from '@ygg-mls/shared';
import { prefs } from './lib/prefs';
import * as theme from './lib/theme';

const CONFS = [
  { id: 'East', name: 'Eastern Conference' },
  { id: 'West', name: 'Western Conference' },
] as const;
const gd = (s: Standing) => (s.gf - s.ga > 0 ? `+${s.gf - s.ga}` : String(s.gf - s.ga));
const ordinal = (n: number) => `${n}${n % 100 >= 11 && n % 100 <= 13 ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th')}`;

export const league: UiLeague<Game, Standing, ServiceId> = {
  id: 'ygg-mls',
  name: 'MLS',
  highlightsFrom: 'MLS',
  schedule: 'day',
  teams: TEAMS,
  teamGroups: CONFS.map((c) => ({ label: c.name, teams: TEAMS.filter((t) => t.conf === c.id) })),
  seasonFor,
  seasonLabel,
  days: { today: 'Today', yesterday: 'Yesterday', tomorrow: 'Tomorrow' },
  neighbors: 'today',
  watch: {
    resolve: resolveWatch,
    services: SERVICES,
    markets: [],
    marketHelp: '',
    classify,
    serviceLabel,
    postedHint: 'Every match is on Apple TV, listed or not.',
  },
  prefs,
  theme,
  game: {
    // Playoff rounds and the MLS Cup ("Eastern Conference - Final").
    tag: (g) => (g.seasonType === 3 ? g.note : null),
    periods: { min: 2, name: (i) => (i < 2 ? (i === 0 ? '1st' : '2nd') : i < 4 ? `ET${i - 1}` : 'PKs') },
    boxStats: BOX_STATS,
    result: (_g, us, them) => (us > them ? 'W' : us < them ? 'L' : 'D'),
    highlightLabel: (h) => `${h.kind === 'extended' ? 'Extended highlights' : 'Match highlights'} on YouTube`,
  },
  standings: {
    sections: (rows) =>
      CONFS.map((c) => ({
        title: c.name,
        // Heavy rule: straight into round one after 7th. Dashed: the wild-card game, 8th v 9th.
        tables: [{ rows: rows.filter((r) => r.conf === c.id).sort((a, b) => a.seed - b.seed), cut: 7, dashed: 9 }],
      })),
    minSectionWidth: '36rem',
    rank: 'seed',
    teamLabel: 'name',
    columns: [
      { label: 'GP', value: (s) => s.gp },
      { label: 'W', value: (s) => s.wins },
      { label: 'D', value: (s) => s.draws },
      { label: 'L', value: (s) => s.losses },
      { label: 'PTS', value: (s) => s.points, strong: true },
      { label: 'GF', value: (s) => s.gf },
      { label: 'GA', value: (s) => s.ga },
      { label: 'GD', value: gd },
    ],
    footnote: () => 'Three points a win, one a draw. Heavy rule: the top seven go straight to round one. Dashed rule: 8th and 9th play the wild-card match.',
    teamSummary: (abbr, s) => {
      const conf = CONFS.find((c) => c.id === TEAMS.find((t) => t.abbr === abbr)?.conf);
      if (!conf) return '';
      return s ? `${s.wins}–${s.draws}–${s.losses} · ${s.points} pts · ${ordinal(s.seed)} in the ${conf.id}` : conf.name;
    },
  },
  bracket: {
    title: 'Playoffs',
    spec: {
      sides: ['East', 'West'],
      rounds: [{ name: 'Round One', bestOf: 3 }, { name: 'Conference Semifinals', bestOf: 1 }, { name: 'Conference Final', bestOf: 1 }],
      final: { name: 'MLS Cup', bestOf: 1 },
      // ESPN's notes: "Eastern Conference - Round One", "Western Conference - Semifinals", "Eastern Conference - Final", "MLS Cup".
      place(g) {
        if (/^MLS Cup/.test(g.note ?? '')) return 'final';
        const m = /^(Eastern|Western) Conference - (Round One|Semifinals|Final)$/.exec(g.note ?? '');
        return m ? { side: m[1] === 'Eastern' ? 'East' : 'West', round: ['Round One', 'Semifinals', 'Final'].indexOf(m[2]!) } : null;
      },
      // The 8th and 9th seeds play a wild-card match for the 8th place in the bracket.
      entrants: (rows) =>
        Object.fromEntries(CONFS.map(({ id: c }) => [c, rows.filter((r) => r.conf === c && r.seed >= 1 && r.seed <= 9).map((r) => ({ team: r.team, seed: r.seed, pos: Math.min(r.seed, 8) }))])),
    },
    note: 'Nine clubs a conference; 8th and 9th play a wild-card match for the last place. Round One is best of three (a level match goes straight to penalties), then single matches. (H) is the home club in the next match.',
  },
  about: {
    why: 'The short version: I wanted one place that answers “when is the match, and where can I watch it?”',
    rant: 'Less of a rant than the other leagues: every match is on Apple TV. The catch is the FOX games and the Spanish broadcasts, and knowing which is which.',
    does: 'Follow your clubs, say what you pay for, and every match tells you how you can watch it.',
    sources:
      'Schedules, scores, standings and match stats come from ESPN’s public data; highlights are MLS’s own videos on YouTube. TV listings are whatever the schedule says, run through hand-written rules about who can see what. Nothing here is official.',
  },
};
