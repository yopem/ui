import type { IncomingMessage, ServerResponse } from "node:http"
import type { Plugin } from "vite"

import react from "@astrojs/react"
import mdx from "@mdx-js/rollup"
import babel from "@rolldown/plugin-babel"
import { defineConfig } from "astro/config"
import { createRequire } from "node:module"
import { resolve } from "node:path"
import remarkGfm from "remark-gfm"

import { arkPreview } from "./ark-preview.ts"

const root = resolve(import.meta.dirname, "../..")

const stylexOptions = {
  aliases: { "@registry/*": [resolve(root, "packages/registry/src/*")] },
  dev: process.env.NODE_ENV !== "production",
  runtimeInjection: false,
  treeshakeCompensation: true,
  unstable_moduleResolution: { rootDir: root, type: "commonJS" as const },
}

const stylexPlugins: [string, object][] = [
  ["@stylexjs/babel-plugin", stylexOptions],
]

const loadStylexPostcss: unknown = createRequire(import.meta.url)(
  "@stylexjs/postcss-plugin",
)

// oxlint-disable-next-line quality/no-runtime-typeof -- SAFETY: validate dynamic export before call.
if (typeof loadStylexPostcss !== "function")
  throw new Error("StyleX PostCSS plugin unavailable")

const stylexPostcssPlugin: unknown = loadStylexPostcss({
  cwd: import.meta.dirname,
  include: [
    "src/**/*.{js,jsx,ts,tsx}",
    "../../packages/registry/src/**/*.{js,jsx,ts,tsx}",
  ],
  babelConfig: {
    babelrc: false,
    parserOpts: { plugins: ["typescript", "jsx"] },
    plugins: stylexPlugins,
  },
  useCSSLayers: false,
})

function isPostcssPlugin(value: unknown): value is { postcssPlugin: string } {
  return (
    // oxlint-disable-next-line quality/no-runtime-typeof -- SAFETY: validate unknown plugin shape.
    typeof value === "object" &&
    value !== null &&
    "postcssPlugin" in value &&
    // oxlint-disable-next-line quality/no-runtime-typeof -- SAFETY: plugin contract requires string name.
    typeof value.postcssPlugin === "string"
  )
}

if (!isPostcssPlugin(stylexPostcssPlugin))
  throw new Error("Invalid StyleX PostCSS plugin")

const devAsset =
  /^\/(?:@fs\/|@id\/|@vite\/|@react-refresh(?:\?|$)|src\/|node_modules\/)/

const previewPage = /^\/blocks\/[\w-]+(?:[/?]|$)/

const previewEntry =
  /^(?:\/@vite\/client|\/@react-refresh|\/@id\/astro:scripts\/before-hydration\.js|\/src\/styles\.css)(?:\?|$)/

const previewFont =
  /\/node_modules\/@fontsource-variable\/(?:geist|geist-mono)\/(?:index\.css|files\/[\w-]+\.woff2)(?:\?|$)/

function sandboxedBlockAssets(): Plugin {
  return {
    name: "sandboxed-block-assets",
    apply: "serve",
    configureServer: {
      order: "post",
      handler(server) {
        return () => {
          server.middlewares.stack.unshift({
            route: "",
            handle(
              request: IncomingMessage,
              response: ServerResponse,
              next: () => void,
            ) {
              const { host, origin, referer } = request.headers
              const destination = request.headers["sec-fetch-dest"]

              const [, , referrerHost, ...referrerPath] =
                referer?.split("/") ?? []

              const referrer = `/${referrerPath.join("/")}`
              const path = request.url ?? ""

              const publicAsset =
                previewEntry.test(path) || previewFont.test(path)

              const previewAsset =
                host !== undefined &&
                host === referrerHost &&
                (previewPage.test(referrer) || devAsset.test(referrer)) &&
                (destination === "script" ||
                  destination === "style" ||
                  destination === "font")

              if (request.method === "GET" && devAsset.test(path)) {
                response.appendHeader("Vary", "Origin, Referer, Sec-Fetch-Dest")

                if (origin === "null" && (publicAsset || previewAsset)) {
                  // Astro rejects opaque origins. Permit only the preview assets above.
                  delete request.headers["sec-fetch-site"]
                  response.setHeader("Access-Control-Allow-Origin", "null")
                }
              }

              next()
            },
          })
        }
      },
    },
  }
}

const reactMdx = mdx({ format: "mdx", remarkPlugins: [remarkGfm] })

export default defineConfig({
  site: "https://ui.yopem.com",
  output: "static",
  outDir: "./.output/public",
  server: { port: 3100 },
  devToolbar: { enabled: false },
  build: { assets: "assets", format: "file" },
  integrations: [react({ compiler: true })],
  vite: {
    server: { strictPort: true, watch: { ignored: ["**/.output/**"] } },
    css: { postcss: { plugins: [stylexPostcssPlugin] } },
    optimizeDeps: { exclude: ["@resvg/resvg-js"] },
    resolve: {
      dedupe: ["react", "react-dom"],
      noExternal: ["@ark-ui/react", "@base-ui/react", "@base-ui/utils"],
      tsconfigPaths: true,
    },
    plugins: [
      arkPreview(),
      sandboxedBlockAssets(),
      babel({ plugins: stylexPlugins }),
      {
        ...reactMdx,
        transform: {
          filter: { id: /\.mdx$/ },
          async handler(code, id) {
            const result = await reactMdx.transform(code, id)

            if (!result) return

            const { map } = result

            return {
              code: result.code,
              // oxlint-disable-next-line quality/no-runtime-typeof -- SAFETY: preserve encoded source maps.
              map: map && (typeof map === "string" ? map : JSON.stringify(map)),
            }
          },
        },
      },
    ],
  },
})
