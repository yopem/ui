import type { DocsProvider } from "./provider"

import { catalog } from "./components"
import { componentPath } from "./provider"
import {
  svelteCatalog,
  svelteCatalogPath,
  svelteGroups,
  svelteSetupPages,
} from "./svelte-catalog"

const layoutSlugs = new Set([
  "absolute-center",
  "aspect-ratio",
  "bleed",
  "box",
  "center",
  "container",
  "flex",
  "float",
  "frame",
  "grid",
  "hstack",
  "stack",
  "vstack",
  "wrap",
])

const typographySlugs = new Set([
  "blockquote",
  "em",
  "figcaption",
  "heading",
  "highlight",
  "kbd",
  "link",
  "list",
  "mark",
  "pre",
  "prose",
  "strong",
  "text",
])

const catalogGroups = ["Components", "Layout", "Typography", "Hooks"] as const

export const navigationGroups = [
  {
    name: "Setup",
    pages: [
      { name: "Introduction", url: "/" },
      { name: "Getting started", url: "/docs/getting-started" },
      { name: "Installation", url: "/docs/installation" },
      { name: "CLI", url: "/docs/cli" },
      { name: "Theming", url: "/docs/theming" },
      { name: "Layout and typography", url: "/docs/layout" },
      { name: "Styling with StyleX", url: "/docs/styling" },
      { name: "Lint rules", url: "/docs/lint" },
    ],
  },
  ...catalogGroups.map((name) => ({
    name,
    pages: [
      ...(name === "Components"
        ? [{ name: "Components", url: "/components" }]
        : []),
      ...catalog
        .filter((item) => {
          const group = item.slug.startsWith("use-")
            ? "Hooks"
            : layoutSlugs.has(item.slug)
              ? "Layout"
              : typographySlugs.has(item.slug)
                ? "Typography"
                : "Components"

          return group === name
        })
        .map((item) => ({ name: item.title, url: `/components/${item.slug}` })),
    ],
  })),
]

const svelteNavigationGroups = [
  {
    name: "Setup",
    pages: svelteSetupPages.map(({ title, url }) => ({ name: title, url })),
  },
  ...svelteGroups.map((group) => ({
    name: group,
    pages: [
      ...(group === "Components"
        ? [{ name: "Ark UI Svelte catalog", url: svelteCatalogPath }]
        : []),
      ...svelteCatalog
        .filter((item) => item.group === group)
        .map(({ name, title }) => ({
          name: title,
          url: `${svelteCatalogPath}/${name}`,
        })),
    ],
  })),
].filter((group) => group.pages.length > 0)

export function getNavigationGroups(provider: DocsProvider) {
  if (provider === "ark-ui-svelte") return svelteNavigationGroups

  return navigationGroups.map((group) => ({
    ...group,
    pages: group.pages.map((page) => ({
      ...page,
      url: componentPath(page.url, provider),
    })),
  }))
}
