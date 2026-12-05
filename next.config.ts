import type { NextConfig } from "next";

const isGitHubPagesBuild = process.env.GITHUB_PAGES === "true";
const basePath = process.env.GITHUB_PAGES_BASE_PATH ?? "/Sparelab-landing-page";

const nextConfig: NextConfig = isGitHubPagesBuild
  ? {
      output: "export",
      basePath,
      env: {
        NEXT_PUBLIC_BASE_PATH: basePath,
      },
    }
  : {};

export default nextConfig;
