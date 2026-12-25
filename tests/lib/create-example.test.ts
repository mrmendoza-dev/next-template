import { beforeEach, describe, expect, it, vi } from "vitest";
import { createExample } from "@/lib/examples/actions";

const { values, revalidatePath } = vi.hoisted(() => ({
	values: vi.fn(),
	revalidatePath: vi.fn(),
}));

vi.mock("next/cache", () => ({ revalidatePath }));
vi.mock("@/lib/db", () => ({ getDb: () => ({ insert: () => ({ values }) }) }));

const submit = (label: string) => {
	const formData = new FormData();
	formData.set("label", label);
	return createExample({}, formData);
};

beforeEach(() => {
	vi.clearAllMocks();
});

describe("createExample", () => {
	it("saves a trimmed label and refreshes the page", async () => {
		expect(await submit("  First  ")).toEqual({});
		expect(values).toHaveBeenCalledWith({ label: "First" });
		expect(revalidatePath).toHaveBeenCalledWith("/examples");
	});

	it.each([
		["   ", "Enter a label"],
		["x".repeat(81), "Keep it under 80 characters"],
	])("rejects %j without saving", async (label, error) => {
		expect(await submit(label)).toEqual({ error, label });
		expect(values).not.toHaveBeenCalled();
	});
});
