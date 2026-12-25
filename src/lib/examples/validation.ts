import { z } from "zod";

export const createExampleSchema = z.object({
	label: z
		.string()
		.trim()
		.min(1, "Enter a label")
		.max(80, "Keep it under 80 characters"),
});
