import type { APIRoute } from "astro"

import { sourceItems } from "@registry/items"
import { createSearchAPI } from "fumadocs-core/search/server"

import { guidePages } from "@/catalog/docs-data"
import { getGuideSource } from "@/catalog/guide-sources"
import {
  svelteCatalog,
  svelteCatalogPath,
  svelteSetupPages,
} from "@/catalog/svelte-catalog"

const search = createSearchAPI("simple", {
  indexes: [
    ...guidePages.map((page) => ({
      ...page,
      content: `${page.content}\n${getGuideSource(page.url === "/" ? "introduction" : page.url.replace("/docs/", "")) ?? ""}`,
    })),
    ...sourceItems
      .filter(
        (item) =>
          item.type === "registry:ui" && !item.categories.includes("blocks"),
      )
      .map((item) => ({
        title: item.title,
        description: item.description,
        url: `/components/${item.name}`,
        content: [
          item.description,
          item.docs?.usage,
          ...(item.docs?.api ?? []),
        ].join("\n"),
      })),
    ...(svelteCatalog.length
      ? [
          {
            title: "Ark UI Svelte catalog",
            url: svelteCatalogPath,
            content:
              "Native Svelte components for SvelteKit and Astro with Svelte.",
          },
        ]
      : []),
    ...svelteSetupPages.map(({ title, url, description }) => ({
      title,
      url,
      content: description,
    })),
    ...svelteCatalog.map(({ name, title, description }) => ({
      title: `${title} · Ark UI Svelte`,
      url: `${svelteCatalogPath}/${name}`,
      content: description,
    })),
    {
      title: "Date Picker",
      url: "/components/date-picker",
      content: "Choose a date using Calendar and Popover.",
    },
    {
      title: "Segmented Control",
      url: "/components/navigation",
      content: "Switch between related choices using RadioGroup and Tabs.",
    },
  ],
})

export const GET: APIRoute = () => search.staticGET()
