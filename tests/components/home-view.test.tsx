import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HomeView } from "@/components/home/HomeView";

const renderHome = () =>
	render(
		<QueryClientProvider
			client={
				new QueryClient({ defaultOptions: { queries: { retry: false } } })
			}
		>
			<HomeView />
		</QueryClientProvider>,
	);

afterEach(() => {
	vi.unstubAllGlobals();
});

describe("HomeView", () => {
	it("shows the API status", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn(async () => Response.json({ status: "ok" })),
		);
		renderHome();
		expect(await screen.findByText("API: ok")).toBeInTheDocument();
	});

	it("says so when the API can't be reached", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn(async () => new Response(null, { status: 500 })),
		);
		renderHome();
		expect(await screen.findByText("API: unreachable")).toBeInTheDocument();
	});
});
