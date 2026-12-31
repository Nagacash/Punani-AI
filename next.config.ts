import type { NextConfig } from "next"
import path from "node:path"

const nextConfig: NextConfig = {
  // The parent project has its own lockfile; pin the build root so Turbopack
  // does not pick the wrong one.
  turbopack: { root: path.resolve(process.cwd()) },
  // One address per page: www goes to the bare domain, so search engines do
  // not see two copies of the site. Needs www.punani.agency in DNS and Vercel.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.punani.agency" }],
        destination: "https://punani.agency/:path*",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
