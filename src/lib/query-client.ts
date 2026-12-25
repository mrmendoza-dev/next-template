import { QueryClient } from "@tanstack/react-query";

const createQueryClient = () =>
	new QueryClient({
		defaultOptions: {
			queries: {
				staleTime: 60 * 1000,
				refetchOnWindowFocus: false,
			},
		},
	});

let browserQueryClient: QueryClient | undefined;

/**
 * New client per request on the server, so one visitor's cached data can never
 * reach another. One shared client in the browser.
 */
export const getQueryClient = () => {
	if (typeof window === "undefined") return createQueryClient();
	browserQueryClient ??= createQueryClient();
	return browserQueryClient;
};
