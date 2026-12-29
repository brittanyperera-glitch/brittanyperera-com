import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next 16 writes AGENTS.md and CLAUDE.md at the repo root on every run;
  // a repo-root CLAUDE.md silently becomes project instructions.
  agentRules: false,
  // Vercel sets the commit SHA on deploy; locally it is empty and the About box omits the line.
  env: { NEXT_PUBLIC_BUILD_SHA: (process.env.VERCEL_GIT_COMMIT_SHA ?? "").slice(0, 7) },
  // Sri Lanka trip plan for friends: a static, password-locked page (the content is encrypted in the file).
  async rewrites() {
    return [
      { source: "/srilanka", destination: "/srilanka.html" },
      // Password-gated preview of a work quiz show, hosted as its own Vercel project; the login lives there.
      {
        source: "/pangewrapped",
        destination: "https://pangeai-wrapped-preview.vercel.app/pangewrapped",
      },
      {
        source: "/pangewrapped/:path*",
        destination: "https://pangeai-wrapped-preview.vercel.app/pangewrapped/:path*",
      },
      // Master of None, a bucket-list app, hosted as its own Vercel project (repo: side-quests).
      {
        source: "/masterofnone",
        destination: "https://master-of-none-seven.vercel.app/masterofnone",
      },
      {
        source: "/masterofnone/:path*",
        destination: "https://master-of-none-seven.vercel.app/masterofnone/:path*",
      },
    ];
  },
};

export default nextConfig;
