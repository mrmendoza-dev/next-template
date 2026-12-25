import type { MetadataRoute } from "next";

/** Everything is crawlable except the API. Add private sections here. */
export default function robots(): MetadataRoute.Robots {
	return { rules: { userAgent: "*", allow: "/", disallow: "/api/" } };
}
