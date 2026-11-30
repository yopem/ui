export type ComponentProvider = "base-ui" | "ark-ui"

export const arkCatalogPath = "/components/ark-ui"

export function componentPath(path: string, provider: ComponentProvider) {
  return provider === "ark-ui" && /^\/components(?:\/|$)/.test(path)
    ? `${arkCatalogPath}${path.slice("/components".length)}`
    : path
}

export function providerFromPath(path: string): ComponentProvider {
  return path === arkCatalogPath || path.startsWith(`${arkCatalogPath}/`)
    ? "ark-ui"
    : "base-ui"
}

export function initCommand(provider: ComponentProvider) {
  return `bunx --bun @yopem-ui/cli init${provider === "ark-ui" ? " --provider ark-ui" : ""}`
}
