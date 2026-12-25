import type { Metadata } from "next";
import { DetailView } from "@/components/detail/DetailView";

export const metadata: Metadata = { title: "Detail" };

export default async function Page({ params }: PageProps<"/detail/[id]">) {
	const { id } = await params;
	return <DetailView id={id} />;
}
