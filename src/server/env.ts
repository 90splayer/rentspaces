import "server-only";
import { z } from "zod";

const schema = z.object({
  /** Connection string for the function-only `rentspaces_app` database login. */
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  APP_URL: z.string().url().default("https://rentspaces.app"),
  SPACITY_URL: z.string().url().default("https://spacity.rentspaces.app"),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  BCRYPT_ROUNDS: z.coerce.number().int().min(4).max(15).default(12),
  SESSION_TTL_DAYS: z.coerce.number().int().min(1).max(90).default(30),
  SESSION_IDLE_DAYS: z.coerce.number().int().min(1).max(30).default(14),
  /** Email delivery (Postmark). Without these, production refuses to send rather than pretend. */
  POSTMARK_API_KEY: z.string().optional(),
  EMAIL_FROM: z.string().optional(),
  POSTMARK_MESSAGE_STREAM: z.string().default("outbound"),
});
export type Env = z.infer<typeof schema>;

let cached: Env | undefined;
export function getEnv(): Env {
  if (!cached) {
    const e = process.env;
    const r = schema.safeParse({
      DATABASE_URL: e.DATABASE_URL,
      CLOUDINARY_CLOUD_NAME: e.CLOUDINARY_CLOUD_NAME || undefined,
      APP_URL: e.APP_URL || undefined,
      SPACITY_URL: e.SPACITY_URL || undefined,
      NODE_ENV: e.NODE_ENV || undefined,
      BCRYPT_ROUNDS: e.BCRYPT_ROUNDS || undefined,
      SESSION_TTL_DAYS: e.SESSION_TTL_DAYS || undefined,
      SESSION_IDLE_DAYS: e.SESSION_IDLE_DAYS || undefined,
      POSTMARK_API_KEY: e.POSTMARK_API_KEY || undefined,
      EMAIL_FROM: e.EMAIL_FROM || undefined,
      POSTMARK_MESSAGE_STREAM: e.POSTMARK_MESSAGE_STREAM || undefined,
    });
    if (!r.success) throw new Error(`Invalid environment: ${r.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
    cached = r.data;
  }
  return cached;
}

/** Settings that don't need the database: safe to read while building or rendering static pages. */
export function getSiteEnv(): { APP_URL: string; SPACITY_URL: string; CLOUDINARY_CLOUD_NAME?: string } {
  const r = z.object({ APP_URL: z.string().url().default("https://rentspaces.app"), SPACITY_URL: z.string().url().default("https://spacity.rentspaces.app") }).parse({ APP_URL: process.env.APP_URL || undefined, SPACITY_URL: process.env.SPACITY_URL || undefined });
  return { ...r, CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || undefined };
}
