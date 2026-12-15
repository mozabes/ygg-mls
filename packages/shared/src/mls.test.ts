import { describe, expect, it } from 'vitest';
import { classify, matchHighlight, noteOf, resolveWatch, seasonTypeOf, teamByName, TEAMS } from './index';

describe('teams', () => {
  it('has 30 clubs, 15 a conference', () => {
    expect(TEAMS).toHaveLength(30);
    expect(TEAMS.filter((t) => t.conf === 'East')).toHaveLength(15);
  });
  it('finds clubs however they are written', () => {
    expect(teamByName('St. Louis CITY SC')).toBe('STL');
    expect(teamByName('CF Montreal')).toBe('MTL');
    expect(teamByName('New York Red Bulls')).toBe('RBNY');
    expect(teamByName('DC United')).toBe('DC');
  });
});

describe('matchHighlight', () => {
  it('reads full match highlights, home first', () => {
    expect(matchHighlight('Vancouver Whitecaps vs. St. Louis CITY SC | Full Match Highlights | 2026 Audi MLS Cup Playoffs')).toEqual({ home: 'VAN', away: 'STL', kind: 'full' });
  });
  it('skips clips and celebrations', () => {
    expect(matchHighlight('Vancouver Whitecaps Are Western Conference Champions! | 2026 Audi MLS Cup Playoffs')).toBeNull();
    expect(matchHighlight('Brian White Does It AGAIN! A Brace in the Western Conference Final | 2026 Audi MLS Cup Playoffs')).toBeNull();
  });
});

describe('schedule', () => {
  it('maps ESPN round slugs to season types', () => {
    expect(seasonTypeOf('regular-season')).toBe(2);
    expect(seasonTypeOf('eastern-conference-playoffs---final')).toBe(3);
    expect(seasonTypeOf('mls-cup')).toBe(3);
    expect(seasonTypeOf('all-star-game')).toBe(1);
  });
  it('drops the league name from notes', () => {
    expect(noteOf('MLS, Eastern Conference - Final')).toBe('Eastern Conference - Final');
    expect(noteOf('MLS')).toBeNull();
  });
});

describe('where to watch', () => {
  const game = (names: string[]) => ({ home: 'NE', away: 'CLT', broadcasts: names.map((name) => ({ name, scope: 'national' as const })) });
  it('knows the broadcasters', () => {
    expect(classify('Apple TV').services).toEqual(['apple']);
    expect(classify('FS1').known).toBe(true);
  });
  it('every match is on Apple TV', () => {
    expect(resolveWatch(game(['FOX']), { market: null, services: ['apple'] }).options.map((o) => o.label)).toEqual(['Apple TV']);
    expect(resolveWatch(game(['FOX', 'Apple TV']), { market: null, services: ['antenna'] }).options.map((o) => o.label)).toEqual(['FOX']);
  });
});
