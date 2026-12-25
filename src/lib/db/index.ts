import "server-only";
import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { env } from "@/env";
import * as schema from "./schema";

type Db = PostgresJsDatabase<typeof schema>;

// Kept on globalThis so dev reloads reuse the connection instead of opening more.
const store = globalThis as typeof globalThis & { db?: Db };

/** False until DATABASE_URL is set. The template runs without a database. */
export const isDatabaseConfigured = Boolean(env.DATABASE_URL);

/** Connects on first use, so importing this file never needs a database. */
export const getDb = (): Db => {
	if (!env.DATABASE_URL) {
		throw new Error("DATABASE_URL is not set. See .env.example.");
	}
	// `prepare: false` is required by Supabase's transaction pooler (port 6543).
	store.db ??= drizzle(postgres(env.DATABASE_URL, { prepare: false }), {
		schema,
	});
	return store.db;
};
