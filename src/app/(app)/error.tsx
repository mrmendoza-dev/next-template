"use client";

import Link from "next/link";
import { useEffect } from "react";
import { StatusScreen } from "@/components/feedback/StatusScreen";
import { Button, buttonVariants } from "@/components/ui/button";

type AppErrorProps = {
	error: unknown;
	retry: () => void;
};

/** Catches errors thrown by any page in the shell. Send them to your logger here. */
export default function AppError({ error, retry }: AppErrorProps) {
	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<StatusScreen
			role="alert"
			title="Something went wrong"
			description="This page hit an unexpected error. Try again, or go back home."
		>
			<Button onClick={() => retry()}>Try again</Button>
			<Link href="/" className={buttonVariants({ variant: "outline" })}>
				Back to home
			</Link>
		</StatusScreen>
	);
}
