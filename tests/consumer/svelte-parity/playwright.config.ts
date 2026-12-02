import { defineConfig } from "@playwright/test"
import { fileURLToPath } from "node:url"

export default defineConfig({
  testDir: ".",
  testMatch: ["contracts.spec.ts", "parity.spec.ts", "installed.spec.ts"],
  outputDir: "../../../test-results/svelte-parity",
  reporter: [
    ["list"],
    [
      "json",
      {
        outputFile: fileURLToPath(
          new URL("../../../test-results/svelte-parity.json", import.meta.url),
        ),
      },
    ],
  ],
  use: { trace: "on" },
  webServer: {
    command: "node serve.ts",
    url: "http://127.0.0.1:4179",
  },
})
