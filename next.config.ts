import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // Cache Components / Partial Prefetching은 OpenNext Cloudflare에서 아직 완전히 지원되지 않아 끕니다.
  // 지원 현황: https://github.com/opennextjs/opennextjs-cloudflare/pull/1318
  // AGENTS.md는 프로젝트 지침 파일이므로 next dev가 관리 블록을 추가하지 않도록 끕니다.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

// next dev에서 Cloudflare 바인딩(getCloudflareContext)을 사용할 수 있게 합니다.
initOpenNextCloudflareForDev();
