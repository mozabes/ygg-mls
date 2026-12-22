# ygg-mls — Claude Code context

MLS matches, and an answer to **"where do I watch ___ today?"** Follow clubs and they come first;
say what you pay for and every match says how you can watch it. Conference standings with the
playoff lines, the playoffs and MLS Cup, scores, match stats and MLS's YouTube highlights. Public,
no accounts: prefs in `localStorage`. Will live at `ygg-mls.mikeobrien.io` (server 4006, web dev 5199;
see `ygg-platform/ports.md`); not deployed.

## Commands

```bash
npm run dev            # server (:4006, syncs from ESPN) + web (:5199, LAN-reachable)
npm run sync           # yesterday through a week out, boxes, standings, the next slate, highlights
npm run backfill -- 2026-02-15 [2026-12-12]   # every day in a range, then boxes (slow, polite)
npm run highlights     # YouTube sync + coverage report (highlights:report = no API calls)
npm run typecheck && npx vitest run
npm run build && WEB_DIST=apps/web/dist npm start   # production: one process serves API + SPA
```

First run: `cp .env.example .env`, `npm install`, `npm run backfill -- <season start>`.

## How it works

- **Layout:** the app is a league on ygg-sports' shared app. `packages/shared` (clubs, broadcasters,
  watch resolver, days, types, highlight matcher); `apps/server/src/league.ts` (the ESPN feed
  `soccer/usa.1` and its hooks; `createSportsServer` does the store, sync, scheduler and API);
  `apps/web/src/league.tsx` (the `UiLeague`; `SportsApp` does the routes, data hooks and pages);
  `styles/theme.css`.
- **Clubs:** ESPN's abbreviations (ATL … VAN), each with the names it goes by (`aliases`) for
  matching video titles. No TV markets: MLS has no blackouts.
- **Seasons are calendar years** (late February to the MLS Cup in December). ESPN gives every round
  its own season type: `seasonTypeOf(slug)` maps them to 2 (regular season) and 3 (playoffs); the
  note comes from `altGameNote` ("Eastern Conference - Final").
- **Where to watch** (`broadcasters.ts`, HAND-MAINTAINED; `resolveListedWatch` from ygg-sports):
  every match is on Apple TV, listed or not; FOX/FS1 (and FOX One) carry some.
- **Standings:** both conferences ranked as ESPN ranks them; heavy rule after 7th (straight to
  round one), dashed after 9th (the wild-card match). Draws are D in the team log.
- **Match pages:** no line score (ESPN gives none for soccer) and no player box; team stats
  (possession, shots, passes …) from the summary.
- **Highlights:** "Vancouver Whitecaps vs. St. Louis CITY SC | Full Match Highlights | …" (home
  first, no date: matched to the pair's game the day of upload or the day before).
- **Playoffs** (`/playoffs`): the shared bracket: Round One best of three (the 9th seed's
  wild-card winner sits in 8th's place), single matches after, MLS Cup. Shootout winners come
  from ESPN's `winner` flag (stored as the game's `winner`).
- **Look:** matchday: floodlit pitch green, chalk-white type, one lime accent; dark by default, light is a day
  match. Matchday: Big Shoulders, Manrope and DM Mono, rounded corners, cards outlined on the pitch rather than a lighter green (keep this palette as it is). The card
  layout is shared from ygg-sports (`ui/content.css`); `styles/theme.css` holds this league's fonts, corners, rules and colours.
- Logos: `apps/web/public/logos/<ABBR>.webp` + `-dark.webp`, 192px, from ESPN's soccer logo CDN.

## Rules

As every sports app (see ygg-nba's CLAUDE.md): the shared app lives in `../ygg-sports`, and only
what is MLS's lives here; ygg-ui for everything; ESPN's public JSON only, polite; a first visit
with no settings shows real content; generous spacing, buttons never joined; no player pages.
The About page is shared copy in ygg-sports; only `about.sources` (in `league.tsx`) is this app's.
