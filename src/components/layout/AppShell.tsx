"use client";

import type { CSSProperties } from "react";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { Navbar } from "@/components/layout/Navbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";
import { useApplicationContext } from "@/contexts/ApplicationContext";
import { cn } from "@/lib/utils";

const ShellLayout = ({ children }: { children: React.ReactNode }) => {
	return (
		<div className="min-h-dvh h-[100dvh] w-[100dvw] flex flex-col">
			<Navbar className="flex-shrink-0 bg-background border-b backdrop-blur-sm z-50 px-4 py-2" />

			<div className="flex-1 flex flex-row min-h-0">
				<AppSidebar className="flex-shrink-0" />

				<main
					id="main-content"
					tabIndex={-1}
					className={cn(
						"h-full w-full relative",
						"flex-1 overflow-auto bg-background p-4",
					)}
				>
					<div className="min-h-full">{children}</div>
				</main>
			</div>
		</div>
	);
};

export const AppShell = ({ children }: { children: React.ReactNode }) => {
	const { sidebarOpen, setSidebarOpen } = useApplicationContext();

	return (
		<div className="flex min-h-dvh w-full flex-col overflow-hidden">
			<a
				href="#main-content"
				className="sr-only z-[60] rounded-md bg-background px-4 py-2 text-foreground ring-2 ring-ring focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
			>
				Skip to content
			</a>
			<SidebarProvider
				className="w-full"
				open={sidebarOpen}
				onOpenChange={setSidebarOpen}
				style={
					{
						"--sidebar-width": "10rem",
					} as CSSProperties
				}
			>
				<ShellLayout>{children}</ShellLayout>
			</SidebarProvider>
			<Toaster
				position="top-right"
				offset={{
					top: 120,
					right: 20,
				}}
			/>
		</div>
	);
};
