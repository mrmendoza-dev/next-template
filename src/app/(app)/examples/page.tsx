import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { DatabaseSetup } from "@/components/examples/DatabaseSetup";
import { ExampleForm } from "@/components/examples/ExampleForm";
import { ExampleList } from "@/components/examples/ExampleList";
import { isDatabaseConfigured } from "@/lib/db";

export const metadata: Metadata = { title: "Examples" };

export default async function Page() {
	await connection(); // DATABASE_URL may only exist at runtime, not at build.

	return (
		<div className="flex flex-col gap-6">
			<header>
				<h1 className="text-lg font-semibold">Examples</h1>
				<p className="text-sm text-muted-foreground">
					One table, one read and one write. Copy the pattern or delete it.
				</p>
			</header>
			{isDatabaseConfigured ? (
				<>
					<ExampleForm />
					<Suspense
						fallback={<p className="text-sm text-muted-foreground">Loading…</p>}
					>
						<ExampleList />
					</Suspense>
				</>
			) : (
				<DatabaseSetup />
			)}
		</div>
	);
}
