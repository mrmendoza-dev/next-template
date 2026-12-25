"use client";

import { Home, MessageCircle, Settings, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const menuGroups = [
	{
		label: "Core",
		items: [
			{
				title: "Home",
				url: "/",
				icon: Home,
			},
			{
				title: "Chat",
				url: "/chat",
				icon: MessageCircle,
			},
		],
	},
	{
		label: "Account",
		items: [
			{
				title: "Profile",
				url: "/profile",
				icon: User,
			},
		],
	},
];

const isCurrent = (pathname: string | null, url: string) =>
	url === "/"
		? pathname === "/"
		: pathname === url || Boolean(pathname?.startsWith(`${url}/`));

export const AppSidebar = ({ className }: { className?: string }) => {
	const pathname = usePathname();
	const { isMobile, setOpenMobile } = useSidebar();

	const closeOnMobile = () => setOpenMobile(false);

	return (
		<Sidebar
			className={cn("h-full relative", className)}
			variant={isMobile ? "floating" : "sidebar"}
			collapsible={isMobile ? "offcanvas" : "icon"}
		>
			<SidebarContent className="w-full overflow-x-hidden">
				<nav aria-label="Main">
					{menuGroups.map((group) => (
						<SidebarGroup key={group.label} className="py-1">
							<SidebarGroupLabel className="px-2 py-1 text-xs font-medium text-muted-foreground">
								{group.label}
							</SidebarGroupLabel>

							<SidebarGroupContent>
								<SidebarMenu>
									{group.items.map((item) => {
										const current = isCurrent(pathname, item.url);
										return (
											<SidebarMenuItem key={item.title}>
												<SidebarMenuButton
													isActive={current}
													tooltip={item.title}
													render={
														<Link
															href={item.url}
															onClick={closeOnMobile}
															aria-current={current ? "page" : undefined}
														/>
													}
												>
													<item.icon />
													<span>{item.title}</span>
												</SidebarMenuButton>
											</SidebarMenuItem>
										);
									})}
								</SidebarMenu>
							</SidebarGroupContent>
						</SidebarGroup>
					))}
				</nav>

				<SidebarFooter className="mt-auto pb-4">
					<Dialog>
						<SidebarMenu>
							<SidebarMenuItem>
								<SidebarMenuButton
									render={<DialogTrigger render={<button type="button" />} />}
								>
									<Settings />
									<span>Settings</span>
								</SidebarMenuButton>
							</SidebarMenuItem>
						</SidebarMenu>
						<DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
							<DialogHeader>
								<DialogTitle>Settings</DialogTitle>
								<DialogDescription>
									App preferences and account options.
								</DialogDescription>
							</DialogHeader>
							<div className="p-2">
								<div className="text-sm text-muted-foreground">
									This is a demo Settings dialog opened from the sidebar. Add
									your settings form here.
								</div>
							</div>
						</DialogContent>
					</Dialog>
				</SidebarFooter>
			</SidebarContent>
		</Sidebar>
	);
};
