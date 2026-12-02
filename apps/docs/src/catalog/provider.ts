import { svelteCatalogPath } from "./svelte-catalog"

export type ComponentProvider = "base-ui" | "ark-ui"

export type DocsProvider = ComponentProvider | "ark-ui-svelte"

export const arkCatalogPath = "/components/ark-ui"

export function componentPath(path: string, provider: DocsProvider) {
  if (provider === "base-ui" || !/^\/components(?:\/|$)/.test(path)) return path

  const catalogPath = provider === "ark-ui" ? arkCatalogPath : svelteCatalogPath

  return `${catalogPath}${path.slice("/components".length)}`
}

export function providerFromPath(path: string): DocsProvider {
  if (path === arkCatalogPath || path.startsWith(`${arkCatalogPath}/`))
    return "ark-ui"

  if (
    path === svelteCatalogPath ||
    path.startsWith(`${svelteCatalogPath}/`) ||
    path.startsWith("/docs/ark-ui-svelte/")
  )
    return "ark-ui-svelte"

  return "base-ui"
}

export function initCommand(provider: ComponentProvider) {
  return `bunx --bun @yopem-ui/cli init${provider === "ark-ui" ? " --provider ark-ui" : ""}`
}
