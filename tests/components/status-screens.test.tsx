import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import AppError from "@/app/(app)/error";
import AppNotFound from "@/app/(app)/not-found";

describe("status screens", () => {
	it("retries without showing the raw error message", async () => {
		vi.spyOn(console, "error").mockImplementation(() => {});
		const retry = vi.fn();
		render(<AppError error={new Error("secret detail")} retry={retry} />);

		expect(screen.getByRole("alert")).toBeInTheDocument();
		expect(screen.queryByText(/secret detail/)).not.toBeInTheDocument();
		await userEvent.click(screen.getByRole("button", { name: "Try again" }));
		expect(retry).toHaveBeenCalledOnce();
	});

	it("links home from the not-found screen", () => {
		render(<AppNotFound />);
		expect(screen.getByRole("link", { name: "Back to home" })).toHaveAttribute(
			"href",
			"/",
		);
	});
});
