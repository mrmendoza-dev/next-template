"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createExample } from "@/lib/examples/actions";

export const ExampleForm = () => {
	const [state, formAction, pending] = useActionState(createExample, {});

	return (
		<form action={formAction} className="flex max-w-md flex-col gap-3">
			<Field data-invalid={state.error ? true : undefined}>
				<FieldLabel htmlFor="label">Label</FieldLabel>
				<Input
					id="label"
					name="label"
					defaultValue={state.label}
					aria-invalid={state.error ? true : undefined}
					aria-describedby={state.error ? "label-error" : undefined}
				/>
				{state.error ? (
					<FieldError id="label-error">{state.error}</FieldError>
				) : null}
			</Field>
			<Button type="submit" disabled={pending} className="self-start">
				{pending ? "Adding…" : "Add example"}
			</Button>
		</form>
	);
};
