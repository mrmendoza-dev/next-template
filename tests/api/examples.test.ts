// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/v1/examples/route";

vi.mock("@/env", () => ({ env: {} }));

describe("GET /api/v1/examples", () => {
	it("answers 503 when no database is set up", async () => {
		const response = await GET();
		expect(response.status).toBe(503);
		expect(await response.json()).toEqual({ error: "DATABASE_URL is not set" });
	});
});
