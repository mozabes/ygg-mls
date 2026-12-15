/** The 30 MLS clubs, by ESPN's abbreviations and ids, in their 2026 conferences. */
export type Conference = 'East' | 'West';

export interface Team {
  abbr: string;
  espnId: string;
  /** Empty: a club's name already says where it plays ("Columbus Crew"). */
  city: string;
  /** What people call the club: "Columbus Crew", "LAFC". */
  name: string;
  conf: Conference;
  /** Every other way the club's name is written, for matching video titles. */
  aliases: string[];
  market: string;
}

const t = (abbr: string, espnId: string, name: string, conf: Conference, aliases: string[] = []): Team => ({ abbr, espnId, city: '', name, conf, aliases, market: '' });

export const TEAMS: readonly Team[] = [
  t('ATL', '18418', 'Atlanta United', 'East', ['Atlanta United FC', 'Atlanta']),
  t('ATX', '20906', 'Austin FC', 'West', ['Austin']),
  t('MTL', '9720', 'CF Montréal', 'East', ['CF Montreal', 'Montréal', 'Montreal']),
  t('CLT', '21300', 'Charlotte FC', 'East', ['Charlotte']),
  t('CHI', '182', 'Chicago Fire', 'East', ['Chicago Fire FC', 'Chicago']),
  t('COL', '184', 'Colorado Rapids', 'West', ['Colorado']),
  t('CLB', '183', 'Columbus Crew', 'East', ['Columbus']),
  t('DC', '193', 'D.C. United', 'East', ['DC United']),
  t('CIN', '18267', 'FC Cincinnati', 'East', ['Cincinnati']),
  t('DAL', '185', 'FC Dallas', 'West', ['Dallas']),
  t('HOU', '6077', 'Houston Dynamo', 'West', ['Houston Dynamo FC', 'Houston']),
  t('MIA', '20232', 'Inter Miami', 'East', ['Inter Miami CF', 'Miami']),
  t('LA', '187', 'LA Galaxy', 'West', ['Galaxy']),
  t('LAFC', '18966', 'LAFC', 'West', ['Los Angeles FC']),
  t('MIN', '17362', 'Minnesota United', 'West', ['Minnesota United FC', 'Minnesota']),
  t('NSH', '18986', 'Nashville SC', 'East', ['Nashville']),
  t('NE', '189', 'New England Revolution', 'East', ['New England', 'Revolution']),
  t('NYC', '17606', 'New York City FC', 'East', ['NYCFC', 'NYC FC']),
  t('ORL', '12011', 'Orlando City', 'East', ['Orlando City SC', 'Orlando']),
  t('PHI', '10739', 'Philadelphia Union', 'East', ['Philadelphia']),
  t('POR', '9723', 'Portland Timbers', 'West', ['Portland']),
  t('RSL', '4771', 'Real Salt Lake', 'West', ['RSL', 'Salt Lake']),
  t('RBNY', '190', 'Red Bull New York', 'East', ['New York Red Bulls', 'Red Bulls', 'RBNY']),
  t('SD', '22529', 'San Diego FC', 'West', ['San Diego']),
  t('SJ', '191', 'San Jose Earthquakes', 'West', ['San Jose']),
  t('SEA', '9726', 'Seattle Sounders', 'West', ['Seattle Sounders FC', 'Seattle']),
  t('SKC', '186', 'Sporting Kansas City', 'West', ['Sporting KC', 'Kansas City']),
  t('STL', '21812', 'St. Louis CITY SC', 'West', ['St. Louis City SC', 'St. Louis CITY', 'St. Louis']),
  t('TOR', '7318', 'Toronto FC', 'East', ['Toronto']),
  t('VAN', '9727', 'Vancouver Whitecaps', 'West', ['Vancouver Whitecaps FC', 'Whitecaps', 'Vancouver']),
];

const byAbbr = new Map(TEAMS.map((x) => [x.abbr, x]));
const byEspn = new Map(TEAMS.map((x) => [x.espnId, x]));
export const team = (abbr: string): Team | undefined => byAbbr.get(abbr);
export const teamByEspnId = (id: string): Team | undefined => byEspn.get(id);

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[.]/g, '').toLowerCase().trim();
const byName = new Map<string, string>();
for (const x of TEAMS) for (const n of [x.name, ...x.aliases]) byName.set(norm(n), x.abbr);
/** A club from any way its name is written ("Vancouver Whitecaps", "St. Louis CITY SC", "NYCFC"). */
export const teamByName = (name: string): string | undefined => byName.get(norm(name));
