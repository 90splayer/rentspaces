import { randomUUID } from "node:crypto";
import { Pool, type QueryResultRow } from "pg";

export const owner = new Pool({ connectionString: process.env.TEST_DATABASE_OWNER_URL, max: 2 });
export const q = <T extends QueryResultRow = QueryResultRow>(text: string, params: unknown[] = []) => owner.query<T>(text, params).then((r) => r.rows);

const TABLES = ["booking_requests", "auth_tokens", "sessions", "rate_limit_buckets", "bookings", "availability_rules", "availability_exceptions", "space_images", "space_amenities", "space_price_options", "spaces", "audit_logs", "business_memberships", "businesses", "users"];
/** Clears the tenant rows this suite creates. Replica mode skips the append-only and foreign-key triggers for cleanup only. */
export async function reset() {
  const c = await owner.connect();
  try {
    await c.query("BEGIN");
    await c.query("SET LOCAL session_replication_role = replica");
    for (const t of TABLES) await c.query(`DELETE FROM ${t}`);
    await c.query("COMMIT");
  } catch (e) {
    await c.query("ROLLBACK");
    throw e;
  } finally {
    c.release();
  }
}

let n = 0;
export async function makeBusiness(over: { city?: string; status?: string; timezone?: string } = {}) {
  const c = await owner.connect();
  try {
    await c.query("BEGIN"); // a business must have an owner by the time the transaction commits
    const u = (await c.query<{ id: string }>("INSERT INTO users (email, full_name, password_hash) VALUES ($1, 'Olu Owner', 'x') RETURNING id", [`o${++n}-${randomUUID().slice(0, 6)}@t.test`])).rows[0]!.id;
    const b = (await c.query<{ id: string }>("INSERT INTO businesses (name, created_by, city, state, address, timezone, status, contact_email, contact_phone, notify_customers) VALUES ($1,$2,$3,'Lagos','5 Marina',$4,$5,'secret@venue.test','+2348000000000',false) RETURNING id", [`Venue ${n}`, u, over.city ?? "Lagos", over.timezone ?? "Africa/Lagos", over.status ?? "active"])).rows[0]!.id;
    await c.query("INSERT INTO business_memberships (business_id, user_id, role) VALUES ($1,$2,'owner')", [b, u]);
    await c.query("COMMIT");
    return b;
  } catch (e) {
    await c.query("ROLLBACK");
    throw e;
  } finally {
    c.release();
  }
}

/** A live, approved space open Monday to Sunday 09:00-18:00 unless told otherwise. */
export async function makeSpace(businessId: string, over: { name?: string; published?: boolean; hourly?: number; capacity?: number; hours?: boolean; min?: number; increment?: number } = {}) {
  const id = (await q<{ id: string }>(
    "INSERT INTO spaces (business_id, name, space_type, capacity, hourly_price_minor, operational_status, minimum_duration_minutes, booking_increment_minutes, description) VALUES ($1,$2,'meeting_room',$3,$4,'active',$5,$6,'A room') RETURNING id",
    [businessId, over.name ?? `Space ${++n}`, over.capacity ?? 10, over.hourly ?? 2_000_000, over.min ?? 60, over.increment ?? 60],
  ))[0]!.id;
  await q("INSERT INTO space_images (business_id, space_id, storage_key, is_cover) VALUES ($1,$2,$3,true)", [businessId, id, `spacity/${id}`]);
  if (over.hours !== false) for (let d = 1; d <= 7; d++) await q("INSERT INTO availability_rules (business_id, space_id, weekday, start_minute, end_minute) VALUES ($1,$2,$3,540,1080)", [businessId, id, d]);
  if (over.published !== false) await q("UPDATE spaces SET publication_status = 'published' WHERE id = $1", [id]);
  return id;
}

export async function book(businessId: string, spaceId: string, startsAt: Date, endsAt: Date, status = "confirmed") {
  await q(
    `INSERT INTO bookings (reference, business_id, space_id, customer_name, starts_at, ends_at, timezone, occupies_from, occupies_until, base_price_minor, total_minor, status, source)
     VALUES ($1,$2,$3,'Private Person',$4,$5,'Africa/Lagos',$4,$5,100,100,$6,'spacity_manual')`,
    [`BK-${randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase()}`, businessId, spaceId, startsAt, endsAt, status],
  );
}
