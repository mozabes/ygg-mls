import { createPrefs } from '@mozabes/ygg-sports/web';
import type { ServiceId } from '@ygg-mls/shared';

/** Followed clubs and services. Kept in this browser only: no accounts. */
export const prefs = createPrefs<ServiceId>('ygg-mls:prefs');
export const { usePrefs } = prefs;
