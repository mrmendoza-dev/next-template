import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const path = (relative: string) =>
	fileURLToPath(new URL(relative, import.meta.url));

export default defineConfig({
	resolve: {
		alias: {
			"@": path("./src"),
			// Next resolves this itself; outside Next it needs the empty module.
			"server-only": path(
				"./node_modules/next/dist/compiled/server-only/empty.js",
			),
		},
	},
	test: {
		environment: "jsdom",
		setupFiles: "./tests/setup-tests.ts",
		include: ["tests/**/*.test.{ts,tsx}"],
	},
});
