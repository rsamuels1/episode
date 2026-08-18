# Episode

A personal cross-platform TV show & episode tracker. One watchlist regardless of
which service a show streams on, episode-level watched/unwatched state, and a
forward-looking "Up Next" feed of air dates so nothing gets missed.

Single-user, no accounts. Watch state lives in the browser, not in this repo.

## Architecture

GitHub Pages is static hosting, so there is no backend service. The client calls
the data APIs directly and caches responses locally:

| Concern | Source | Auth |
| --- | --- | --- |
| Metadata, posters, watch providers | TMDB | API read token (public in bundle) |
| Episode air dates / schedule | TVmaze | none |
| Cross-reference key | IMDb ID, carried on both TMDB and TVmaze records | n/a |

Shows are keyed on an internal id with `tmdb_id`, `tvmaze_id`, and `imdb_id`
stored alongside, so the same show is never duplicated across sources.

TMDB requires attribution for non-commercial use — the logo and credit need a
permanent spot in the UI.

## Setup

```bash
npm install
cp .env.example .env.local   # then paste your TMDB token
npm run dev
```

## Deploy

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and
publishes to https://rsamuels1.github.io/episode/

The account-level custom domain also serves the same build at
http://transcareconsulting.com/episode/ — both resolve, the github.io URL is
canonical.

The build reads `VITE_TMDB_TOKEN` from repository secrets.

## Status

Container only. No application code yet.
