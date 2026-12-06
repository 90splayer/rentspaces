import path from "node:path";
import { defineConfig } from "vitest/config";

// The integration tests need a PostgreSQL database that Spacity's migrations (0019 included) have been applied to,
// with the rentspaces_app login enabled. See docs/TESTING.md.
const OWNER_URL = process.env.TEST_DATABASE_OWNER_URL ?? "postgresql://postgres:postgres@localhost:5432/spacity_test";
const APP_URL = process.env.TEST_DATABASE_URL ?? "postgresql://rentspaces_app:rentspaces_app@localhost:5432/spacity_test";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
      "server-only": path.resolve(__dirname, "scripts/stubs/server-only.ts"),
    },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.{ts,tsx}"],
    globalSetup: ["tests/global-setup.ts"],
    fileParallelism: false,
    testTimeout: 30_000,
    env: { NODE_ENV: "test", DATABASE_URL: APP_URL, TEST_DATABASE_OWNER_URL: OWNER_URL, CLOUDINARY_CLOUD_NAME: "testcloud", BCRYPT_ROUNDS: "4", APP_URL: "https://rentspaces.test", SPACITY_URL: "https://spacity.test" },
  },
});
