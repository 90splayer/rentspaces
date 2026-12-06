import "server-only";
import { Pool } from "pg";
import { getEnv } from "@/server/env";

const g = globalThis as unknown as { __mpPool?: Pool };

/** The marketplace's only database connection. Its login can run the mp_* functions and nothing else. */
export function pool(): Pool {
  if (!g.__mpPool) g.__mpPool = new Pool({ connectionString: getEnv().DATABASE_URL, max: 5, idleTimeoutMillis: 20_000, connectionTimeoutMillis: 8_000 });
  return g.__mpPool;
}

/** Call one marketplace function that returns a single jsonb value. */
export async function callFn<T>(call: string, params: unknown[]): Promise<T> {
  const r = await pool().query<{ r: T }>(`SELECT ${call} AS r`, params);
  return r.rows[0]!.r;
}
export async function closePool() {
  await g.__mpPool?.end();
  g.__mpPool = undefined;
}
