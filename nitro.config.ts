import { defineNitroConfig } from "nitro/config";

export default defineNitroConfig({
  preset: "netlify",
  compatibilityDate: "2025-01-01",
  output: {
    dir: ".output",
    serverDir: ".output/server",
    publicDir: ".output/public"
  },
  serverAssets: [
    {
      baseName: "public",
      dir: "./public"
    }
  ]
});
