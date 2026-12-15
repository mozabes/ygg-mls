import { formatLongDay, Masthead as SportsMasthead } from '@mozabes/ygg-sports/ui';
import { easternDay, seasonFor, seasonLabel } from '@ygg-mls/shared';
import * as theme from '../lib/theme';

/* The masthead (layout from ygg-sports): title row, a heavy rule, then the section links. */
export function Masthead() {
  const today = easternDay();
  return (
    <SportsMasthead
      league="MLS"
      theme={theme}
      dateline={`${formatLongDay(today)} · ${seasonLabel(seasonFor(today))}`}
      links={[
        { href: '/', label: 'Today', end: true },
        { href: '/standings', label: 'Standings' },
        { href: '/playoffs', label: 'Playoffs' },
        { href: '/settings', label: 'Settings' },
      ]}
    />
  );
}
