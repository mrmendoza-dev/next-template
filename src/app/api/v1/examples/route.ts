import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/db";
import { listExamples } from "@/lib/examples/queries";

/**
 * The same read as the Examples page, for callers outside this app (a mobile
 * app, another service). Pages in this app should call `listExamples` directly.
 */
export const GET = async () => {
	if (!isDatabaseConfigured) {
		return NextResponse.json(
			{ error: "DATABASE_URL is not set" },
			{ status: 503 },
		);
	}
	return NextResponse.json(await listExamples());
};
