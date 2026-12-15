import { resolveListedWatch, type WatchGame, type WatchPrefs as Prefs, type WatchResult as Result } from '@mozabes/ygg-sports';
import { classify, type ServiceId } from './broadcasters';

export type WatchPrefs = Prefs<ServiceId>;
export type WatchResult = Result<ServiceId>;

/** Every match is on Apple TV; FOX and FS1 carry some as well. No markets, no blackouts. */
export const resolveWatch = (game: WatchGame, prefs: WatchPrefs): WatchResult =>
  resolveListedWatch(game, prefs, { classify, everyGame: { service: 'apple', label: 'Apple TV' } });
