import Link from "next/link";
import { StatusScreen } from "@/components/feedback/StatusScreen";
import { buttonVariants } from "@/components/ui/button";

export const NotFoundScreen = () => (
	<StatusScreen
		title="Page not found"
		description="This page doesn't exist, or it has moved."
	>
		<Link href="/" className={buttonVariants()}>
			Back to home
		</Link>
	</StatusScreen>
);
