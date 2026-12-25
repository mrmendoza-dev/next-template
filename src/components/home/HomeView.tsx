"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { API_V1_PREFIX, APP_NAME, resolvePublicUrl } from "@/lib/config";

const fetchHealth = async () => {
	const res = await fetch(resolvePublicUrl(`${API_V1_PREFIX}/health`));
	if (!res.ok) {
		throw new Error("API health check failed");
	}
	return (await res.json()) as { status: string };
};

export const HomeView = () => {
	// TanStack Query is for data the browser keeps fresh. For data a page needs
	// to render, read it in a server component instead (see the Examples page).
	const health = useQuery({
		queryKey: ["api", "v1", "health"],
		queryFn: fetchHealth,
		refetchInterval: 30_000,
	});

	const status = health.isPending
		? "checking…"
		: health.isError
			? "unreachable"
			: health.data.status;

	return (
		<div className="flex flex-col items-start gap-4">
			<h1 className="text-2xl font-semibold tracking-tight">{APP_NAME}</h1>
			<p className="text-sm text-muted-foreground" data-testid="api-status">
				API: {status}
			</p>
			<Link href="/examples" className={buttonVariants({ variant: "outline" })}>
				See the database example
			</Link>
		</div>
	);
};
