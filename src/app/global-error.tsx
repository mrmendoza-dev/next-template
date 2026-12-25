"use client";

import { useEffect } from "react";
import { StatusScreen } from "@/components/feedback/StatusScreen";
import { Button } from "@/components/ui/button";
import "./globals.css";

type GlobalErrorProps = {
	error: unknown;
	retry: () => void;
};

/**
 * Last resort: replaces the root layout when a layout or provider throws, so it
 * renders its own document. The theme provider isn't available here, hence the
 * hard-coded `dark` class (the template's default theme).
 */
export default function GlobalError({ error, retry }: GlobalErrorProps) {
	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<html lang="en" className="dark">
			<body className="flex min-h-dvh flex-col">
				<title>Something went wrong</title>
				<StatusScreen
					role="alert"
					title="Something went wrong"
					description="The app hit an unexpected error."
				>
					<Button onClick={() => retry()}>Try again</Button>
				</StatusScreen>
			</body>
		</html>
	);
}
