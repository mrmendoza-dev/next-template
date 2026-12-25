import { existsSync } from "node:fs";
import { defineConfig } from "drizzle-kit";

// Next loads .env.local by itself; Drizzle Kit doesn't.
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

export default defineConfig({
	schema: "./src/lib/db/schema.ts",
	out: "./drizzle",
	dialect: "postgresql",
	dbCredentials: { url: process.env.DATABASE_URL ?? "" },
});
