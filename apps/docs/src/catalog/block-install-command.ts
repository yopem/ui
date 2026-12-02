import type { ComponentProvider } from "./provider"

export function blockInstallCommand(name: string, provider: ComponentProvider) {
  return `bunx --bun @yopem-ui/cli init --provider ${provider} &&\nbunx --bun @yopem-ui/cli add ${name}`
}
