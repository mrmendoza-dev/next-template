"use server";

import { revalidatePath } from "next/cache";
import { getDb } from "@/lib/db";
import { examples } from "@/lib/db/schema";
import { createExampleSchema } from "@/lib/examples/validation";

export type CreateExampleState = { error?: string; label?: string };

/**
 * Anyone can call a Server Action with any input, like a public API route.
 * Validate here, and check who is signed in once the app has users.
 */
export const createExample = async (
	_previous: CreateExampleState,
	formData: FormData,
): Promise<CreateExampleState> => {
	const label = formData.get("label");
	const parsed = createExampleSchema.safeParse({ label });
	if (!parsed.success) {
		return {
			error: parsed.error.issues[0]?.message,
			label: typeof label === "string" ? label : "",
		};
	}

	await getDb().insert(examples).values(parsed.data);
	revalidatePath("/examples");
	return {};
};
