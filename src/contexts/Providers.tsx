"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { ApplicationProvider } from "@/contexts/ApplicationContext";
import { getQueryClient } from "@/lib/query-client";

export const Providers = ({ children }: { children: React.ReactNode }) => (
	<QueryClientProvider client={getQueryClient()}>
		<ApplicationProvider>
			<ThemeProvider
				attribute="class"
				defaultTheme="dark"
				enableSystem
				storageKey="next-ui-theme"
			>
				{children}
			</ThemeProvider>
		</ApplicationProvider>
	</QueryClientProvider>
);
