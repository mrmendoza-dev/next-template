import type { Metadata } from "next";
import { NotFoundScreen } from "@/components/feedback/NotFoundScreen";

export const metadata: Metadata = { title: "Page not found" };

/** Unknown URLs. Rendered in the root layout, without the app shell. */
export default function NotFound() {
	return <NotFoundScreen />;
}
