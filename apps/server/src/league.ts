/**
 * ygg-mls's server: everything that is MLS's. The database, sync, scheduler, API and serving come
 * from @mozabes/ygg-sports/server; this says which ESPN feed, how its rounds and notes read, how a
 * standings row reads and how MLS highlight titles name matches.
 */
import { createSportsServer, type ServerLeague } from '@mozabes/ygg-sports/server';
import { CHANNEL_ID, matchHighlight, noteOf, seasonFor, seasonTypeOf, team, teamByEspnId, TEAMS, type Game, type Standing } from '@ygg-mls/shared';

const league: ServerLeague<Game, Standing> = {
  id: 'ygg-mls',
  port: 4006,
  schedule: 'day',
  teamCount: TEAMS.length,
  seasonFor,
  nextSlate: true,
  espn: {
    sport: 'soccer/usa.1',
    abbrFor: (id) => teamByEspnId(id)?.abbr,
    seasonType: (ev) => seasonTypeOf(String(ev.season?.slug ?? '')),
    note: (_ev, comp) => noteOf(comp.altGameNote),
    // Both conferences, ranked the way ESPN ranks them (points, then tiebreakers).
    standingsRow: (abbr, s) => ({
      team: abbr,
      conf: team(abbr)!.conf,
      seed: s.value('rank'),
      gp: s.value('gamesPlayed'),
      wins: s.value('wins'),
      draws: s.value('ties'),
      losses: s.value('losses'),
      points: s.value('points'),
      gf: s.value('pointsFor'),
      ga: s.value('pointsAgainst'),
    }),
  },
  highlights: {
    channelId: CHANNEL_ID,
    match(title) {
      const m = matchHighlight(title);
      return m && { teams: [m.home, m.away], kind: m.kind };
    },
  },
};

export const server = createSportsServer(league, import.meta.url);
