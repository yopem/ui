import { blockItems } from "@registry/items/blocks"

import { catalog } from "./components"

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

const blockSlugs = new Set(blockItems.map(({ name }) => name))

const catalogGroups = [
  "Components",
  "Layout",
  "Typography",
  "Hooks",
  "Blocks",
] as const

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
          if (blockSlugs.has(item.slug)) return name === "Blocks"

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

export const navigationPages = navigationGroups.flatMap((group) => group.pages)
