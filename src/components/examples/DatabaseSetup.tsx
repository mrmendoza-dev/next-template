/** Shown until DATABASE_URL is set, so a fresh clone still runs. */
export const DatabaseSetup = () => (
	<div className="max-w-md rounded-lg border border-dashed bg-muted/40 p-4 text-sm">
		<p className="font-medium">No database connected yet</p>
		<ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
			<li>
				Copy <code className="text-foreground">.env.example</code> to{" "}
				<code className="text-foreground">.env.local</code> and set{" "}
				<code className="text-foreground">DATABASE_URL</code>.
			</li>
			<li>
				Run <code className="text-foreground">bun run db:migrate</code>.
			</li>
			<li>Restart the dev server.</li>
		</ol>
	</div>
);
