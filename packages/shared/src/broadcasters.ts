/**
 * HAND-MAINTAINED. Maps broadcaster names, as the schedule source spells them, to the services that
 * carry them. When a new name shows up as "unknown" on a game page, add a rule here, with a test.
 * Rules are tried in order; the first match wins.
 *
 * US rights, 2026: every MLS match streams on Apple TV (Season Pass folded into the Apple TV
 * subscription in 2026), with no blackouts. FOX and FS1 also carry some matches, in English and on
 * FOX Deportes in Spanish. Check the list each February.
 */
export type ServiceId = 'apple' | 'tv' | 'antenna' | 'fox-one';

export interface Service {
  id: ServiceId;
  label: string;
  help: string;
}

export const SERVICES: readonly Service[] = [
  { id: 'apple', label: 'Apple TV', help: 'Every MLS match, with no blackouts.' },
  { id: 'tv', label: 'Cable or live TV', help: 'A TV provider: FOX, FS1 and FOX Deportes.' },
  { id: 'antenna', label: 'Antenna', help: 'Free over-the-air FOX.' },
  { id: 'fox-one', label: 'FOX One', help: 'FOX’s streaming service: FOX, FS1 and FOX Deportes.' },
];

export const serviceLabel = (id: ServiceId): string => SERVICES.find((s) => s.id === id)?.label ?? id;

export interface BroadcasterRule {
  match: RegExp;
  /** Any one of these services gets you the broadcast. */
  services: ServiceId[];
}

export const BROADCASTER_RULES: readonly BroadcasterRule[] = [
  { match: /Apple|MLS Season Pass/i, services: ['apple'] },
  { match: /^FOX$/i, services: ['tv', 'antenna', 'fox-one'] },
  { match: /^FS1$|^FS2$|^FOX Deportes$|^FOX Sports/i, services: ['tv', 'fox-one'] },
  { match: /^TUDN$|^Univision$|^UniMás$|^TSN\d?$|^RDS\d?$/i, services: ['tv'] },
];

export interface Classified {
  services: ServiceId[];
  known: boolean;
}

export function classify(name: string): Classified {
  const rule = BROADCASTER_RULES.find((r) => r.match.test(name.trim()));
  return rule ? { services: rule.services, known: true } : { services: [], known: false };
}
