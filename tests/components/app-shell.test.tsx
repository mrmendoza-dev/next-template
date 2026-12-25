import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppShell } from "@/components/layout/AppShell";
import { Providers } from "@/contexts/Providers";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

const renderShell = () =>
	render(
		<Providers>
			<AppShell>
				<div>content</div>
			</AppShell>
		</Providers>,
	);

const desktopWidth = window.innerWidth;

afterEach(() => {
	window.innerWidth = desktopWidth;
	localStorage.clear();
});

describe("AppShell", () => {
	it("renders navigation, main, and a skip link to it", () => {
		renderShell();

		expect(screen.getByRole("navigation")).toBeInTheDocument();
		expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
		expect(
			screen.getByRole("link", { name: "Skip to content" }),
		).toHaveAttribute("href", "#main-content");
	});

	it("marks the current page in the menu", () => {
		renderShell();
		expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
			"aria-current",
			"page",
		);
	});

	it("saves the sidebar state on desktop", async () => {
		renderShell();
		await userEvent.click(
			screen.getByRole("button", { name: /toggle sidebar/i }),
		);
		expect(localStorage.getItem("sidebarOpen")).toBe("true");
	});

	it("leaves the saved desktop state alone on phones", async () => {
		window.innerWidth = 400;
		renderShell();
		await userEvent.click(
			screen.getByRole("button", { name: /toggle sidebar/i }),
		);
		expect(localStorage.getItem("sidebarOpen")).toBeNull();
	});
});
