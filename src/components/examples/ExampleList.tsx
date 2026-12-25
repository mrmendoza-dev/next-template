import { listExamples } from "@/lib/examples/queries";

/** Server component: reads the database directly, no API call or loading state. */
export const ExampleList = async () => {
	const rows = await listExamples();

	if (rows.length === 0) {
		return (
			<p className="text-sm text-muted-foreground">
				Nothing here yet. Add the first one above.
			</p>
		);
	}

	return (
		<ul className="divide-y rounded-lg border text-sm">
			{rows.map((row) => (
				<li key={row.id} className="px-4 py-2">
					{row.label}
				</li>
			))}
		</ul>
	);
};
