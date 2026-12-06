import { Pool } from "pg";

export default async function setup() {
  const pool = new Pool({ connectionString: process.env.TEST_DATABASE_URL ?? "postgresql://rentspaces_app:rentspaces_app@localhost:5432/spacity_test", max: 1 });
  try {
    await pool.query("SELECT mp_facets()");
  } catch (e) {
    throw new Error(`The test database isn't ready for the marketplace (${(e as Error).message}). Apply Spacity's migrations including 0019 and enable the rentspaces_app login; see docs/TESTING.md.`);
  } finally {
    await pool.end();
  }
}
