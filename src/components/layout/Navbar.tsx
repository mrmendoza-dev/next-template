"use client";

import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { APP_NAME } from "@/lib/config";

export const Navbar = ({ className }: { className?: string }) => {
	return (
		<header className={className}>
			<div className="flex justify-between h-full items-center gap-4">
				<div className="flex items-center gap-2">
					<SidebarTrigger className="text-foreground p-4" />
					<Link href="/" className="flex items-center justify-between gap-2">
						<Image
							src="/images/logo.svg"
							width={32}
							height={32}
							className="h-8 w-8"
							alt=""
						/>
						<span className="self-center text-base sm:text-lg font-semibold whitespace-nowrap dark:text-white text-black">
							{APP_NAME}
						</span>
					</Link>
				</div>
				<div className="flex items-center">
					<ThemeToggle />
				</div>
			</div>
		</header>
	);
};
