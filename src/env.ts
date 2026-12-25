import { z } from "zod";

/**
 * Every environment variable the app reads, checked once at startup
 * (`next.config.ts` imports this file, so dev, build and start all fail early
 * with a readable message).
 *
 * Import `env` in server code only. In client components, read
 * `process.env.NEXT_PUBLIC_*` directly: Next inlines those by exact name.
 */
const envSchema = z.object({
	/** Public address of the site, used for absolute links in metadata. */
	SITE_URL: z.url().default("http://localhost:3000"),
	/** Postgres connection string. The app runs without one. */
	DATABASE_URL: z.url({ protocol: /^postgres(ql)?$/ }).optional(),
	/** Separate API origin for browser calls. Unset means same origin. */
	NEXT_PUBLIC_API_URL: z.url().optional(),
});

export const parseEnv = (source: Record<string, string | undefined>) => {
	// `KEY=` in a .env file means "not set".
	const values = Object.fromEntries(
		Object.entries(source).filter(([, value]) => value !== ""),
	);
	const result = envSchema.safeParse(values);
	if (!result.success) {
		throw new Error(
			`Invalid environment variables:\n${z.prettifyError(result.error)}`,
		);
	}
	return result.data;
};

export const env = parseEnv(process.env);
