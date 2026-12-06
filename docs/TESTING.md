# Testing

The marketplace has no tables of its own. Its integration tests run against a PostgreSQL database that Spacity's migrations
(0019 included) have been applied to, with the `rentspaces_app` login enabled:

1. In the Spacity repo, run its test suite once against a local database (`npm test`), or run `npm run db:migrate` on a scratch database.
2. `ALTER ROLE rentspaces_app WITH LOGIN PASSWORD 'rentspaces_app';`
3. Here: `TEST_DATABASE_OWNER_URL=postgresql://postgres:postgres@localhost:5432/spacity_test npm test`

The tests TRUNCATE tenant tables; never point them at a real database.
