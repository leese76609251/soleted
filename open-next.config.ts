import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// 증분 캐시(ISR)를 영구 저장하려면 R2 버킷을 만든 뒤 r2IncrementalCache를 연결하세요.
// https://opennext.js.org/cloudflare/caching
export default defineCloudflareConfig({});
