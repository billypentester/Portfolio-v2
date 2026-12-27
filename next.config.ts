import type { NextConfig } from "next";
import { getUmamiConfig, UMAMI_PROXY_PATH } from "./src/lib/umami";

const umami = getUmamiConfig();

const nextConfig: NextConfig = {
  // Retired and renamed case studies keep their old links working.
  redirects: () =>
    Promise.resolve([
      { source: "/projects/hospinizer", destination: "/projects", permanent: true },
      { source: "/projects/funds-grid", destination: "/projects/rupify", permanent: true },
    ]),
  // Serves the Umami script and collection endpoint from this domain (see src/lib/umami.ts).
  rewrites: () =>
    Promise.resolve(
      umami
        ? [
            { source: `${UMAMI_PROXY_PATH}/script.js`, destination: umami.scriptUrl },
            { source: `${UMAMI_PROXY_PATH}/api/send`, destination: umami.apiUrl },
          ]
        : [],
    ),
};

export default nextConfig;
