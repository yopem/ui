import mdx from "@mdx-js/rollup"
import babel from "@rolldown/plugin-babel"
import { devtools } from "@tanstack/devtools-vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import viteReact from "@vitejs/plugin-react"
import { blockItems } from "@yopem-ui/registry/items/blocks.ts"
import { nitro } from "nitro/vite"
import { readdirSync } from "node:fs"
import { createRequire } from "node:module"
import { resolve } from "node:path"
import remarkGfm from "remark-gfm"
import { defineConfig } from "vite"

import { arkPreview } from "./ark-preview.ts"

const root = resolve(import.meta.dirname, "../..")

const previews = resolve(import.meta.dirname, "src/catalog/previews")

const blockSlugs = new Set(blockItems.map(({ name }) => name))

const devClientAsset =
  /^\/(?:@fs\/|@id\/|@vite\/|@react-refresh(?:\?|$)|@tanstack-start\/|src\/|node_modules\/)/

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
  // TanStack Start loads its reset after StyleX in dev; layers invert precedence.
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

const mdxPlugin = mdx({ remarkPlugins: [remarkGfm] })

const transformMdx = mdxPlugin.transform

// oxlint-disable-next-line quality/no-runtime-typeof -- SAFETY: validate optional plugin hook before call.
if (typeof transformMdx !== "function")
  throw new Error("MDX plugin transform unavailable")

mdxPlugin.transform = function transformDocsMdx(code, id) {
  if (id.includes("?raw")) return Promise.resolve(undefined)

  return transformMdx.call(this, code, id)
}

const config = defineConfig({
  build: { cssCodeSplit: false },
  css: { postcss: { plugins: [stylexPostcssPlugin] } },
  environments: {
    client: {
      build: {
        rolldownOptions: {
          output: {
            codeSplitting: {
              groups: [
                {
                  name: "shiki-languages",
                  test: /[\\/]@shikijs[\\/]langs[\\/]/,
                  maxSize: 300_000,
                },
                {
                  name: "initial-runtime",
                  tags: ["$initial"],
                },
                {
                  name: "documentation-sources",
                  test: /\.(?:tsx?|css)\?raw$/,
                },
                {
                  name: "shared-runtime",
                  minShareCount: 2,
                  test: (id) =>
                    !/[\\/]src[\\/]catalog[\\/](?:ark-)?previews[\\/]/.test(id),
                },
              ],
            },
          },
        },
      },
    },
  },
  optimizeDeps: { exclude: ["@resvg/resvg-js"] },
  resolve: { dedupe: ["react", "react-dom"], tsconfigPaths: true },
  ssr: { noExternal: ["@ark-ui/react", "@base-ui/react", "@base-ui/utils"] },
  plugins: [
    arkPreview(),
    devtools({ injectSource: { enabled: false } }),
    babel({ plugins: stylexPlugins }),
    {
      name: "docs-markdown-routes",
      configureServer(server) {
        server.middlewares.use((request, _response, next) => {
          if (
            request.method === "GET" &&
            /^\/(?:components(?:\/ark-ui)?(?:\/[^/?]+)?|docs\/[^/?]+|index)\.md(?:\?|$)/.test(
              request.url ?? "",
            )
          )
            request.headers.accept = "text/html"
          next()
        })
      },
    },
    {
      name: "sandboxed-block-assets",
      configureServer(server) {
        server.middlewares.use((request, response, next) => {
          const { origin, referer, host } = request.headers
          const destination = request.headers["sec-fetch-dest"]

          // The opaque frame can omit the referrer for the public entry and fonts.
          const previewEntry =
            destination === "script" &&
            request.url === "/@id/virtual:tanstack-start-dev-client-entry"

          const previewFont =
            destination === "font" &&
            /\/node_modules\/@fontsource-variable\/(?:geist|geist-mono)\/files\/[\w-]+\.woff2(?:\?|$)/.test(
              request.url ?? "",
            )

          const [, , referrerHost, ...referrerPath] = referer?.split("/") ?? []

          const localAssetReferrer =
            host !== undefined &&
            host === referrerHost &&
            devClientAsset.test(`/${referrerPath.join("/")}`)

          if (
            devClientAsset.test(request.url ?? "") &&
            (destination === "script" ||
              destination === "style" ||
              destination === "font")
          ) {
            response.appendHeader("Vary", "Origin, Referer, Sec-Fetch-Dest")

            if (
              origin === "null" &&
              (localAssetReferrer || previewEntry || previewFont)
            )
              response.setHeader("Access-Control-Allow-Origin", "null")
          }

          next()
        })
      },
    },
    nitro({
      preset: "static",
      hooks: {
        "prerender:generate"(route) {
          if (route.route === "/404" && route.error?.status === 404) {
            route.error = undefined
            route.fileName = "/404.html"
          }
        },
      },
      prerender: {
        autoSubfolderIndex: false,
        crawlLinks: true,
        failOnError: true,
        concurrency: 4,
        ignore: ["/stylex", "/docs/primitives", "/api/og"],
        routes: [
          "/",
          "/404",
          "/blocks",
          ...blockItems.map(({ name }) => `/blocks/${name}`),
          "/components.md",
          "/components/ark-ui",
          "/components/ark-ui.md",
          "/components/ark-ui/label",
          "/components/ark-ui/label.md",
          "/components/ark-ui/sidebar",
          "/components/ark-ui/sidebar.md",
          "/components/label.md",
          "/components/sidebar.md",
          "/index.md",
          "/api/search.json",
          "/llms.txt",
          "/sitemap.xml",
          ...[
            ...readdirSync(previews),
            ...readdirSync(resolve(previews, "base-ui")),
            ...readdirSync(resolve(previews, "provider-shared")),
          ]
            .filter((name) => name.endsWith(".tsx"))
            .flatMap((name) => {
              const slug = name.replace(/\.tsx$/, "")

              if (blockSlugs.has(slug)) return []

              return [
                `/components/${slug}`,
                `/components/${slug}.md`,
                `/components/ark-ui/${slug}`,
                `/components/ark-ui/${slug}.md`,
              ]
            }),
          ...readdirSync(resolve(import.meta.dirname, "src/routes/docs"))
            .filter(
              (name) => name.endsWith(".tsx") && name !== "primitives.tsx",
            )
            .map((name) => `/docs/${name.replace(/\.tsx$/, "")}.md`),
        ],
      },
      rolldownConfig: {
        // Nitro rechunks SSR modules; preserve token initialization before themes.
        output: { strictExecutionOrder: true },
      },
      rollupConfig: {
        external: [
          /^react(?:\/|$)/,
          /^react-dom(?:\/|$)/,
          /^@resvg\/resvg-js/,
          /^@sentry\//,
          /^harfbuzzjs$/,
          /^satori$/,
        ],
      },
    }),
    tanstackStart(),
    mdxPlugin,
    viteReact({ compiler: true }),
  ],
})

export default config
