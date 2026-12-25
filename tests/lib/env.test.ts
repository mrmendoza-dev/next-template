import { describe, expect, it } from "vitest";
import { parseEnv } from "@/env";

describe("parseEnv", () => {
	it("works with nothing set and treats empty values as unset", () => {
		expect(parseEnv({ NEXT_PUBLIC_API_URL: "" })).toEqual({
			SITE_URL: "http://localhost:3000",
		});
	});

	it("names the variable that is wrong", () => {
		expect(() => parseEnv({ SITE_URL: "not-a-url" })).toThrow(/SITE_URL/);
	});
});
