// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// 배포 주소: Vercel 프로젝트 생성 후 실제 주소로 바꿔 주세요.
// (sitemap.xml, canonical URL 생성에 사용됩니다)
export default defineConfig({
  site: "https://church-nine-mocha.vercel.app",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
