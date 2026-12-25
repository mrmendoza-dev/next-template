import "server-only";
import { desc } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { examples } from "@/lib/db/schema";

export const listExamples = () =>
	getDb().select().from(examples).orderBy(desc(examples.createdAt)).limit(50);
