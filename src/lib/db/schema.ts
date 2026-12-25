import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

/**
 * Example table: replace it with your own.
 *
 * `enableRLS()` matters on Supabase, whose public API can otherwise read and
 * write any table here with the browser key. This app connects as the table's
 * owner, which row level security doesn't restrict.
 */
export const examples = pgTable("examples", {
	id: uuid().primaryKey().defaultRandom(),
	label: text().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true })
		.notNull()
		.defaultNow(),
}).enableRLS();
