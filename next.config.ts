import type { NextConfig } from "next";

const pagesExport = process.env.PAGES_STATIC_EXPORT === "1";

const config: NextConfig = {
  poweredByHeader: false,
  ...(pagesExport && {
    output: "export",
    trailingSlash: true,
    // The JavaScript route entry requires a Next.js server.
    pageExtensions: ["ts", "tsx"],
  }),
  images: { qualities: [75, 85], unoptimized: pagesExport },
};

export default config;
