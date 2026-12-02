import type {
  SvelteCatalogItem,
  SvelteSetupPage,
} from "@/catalog/svelte-catalog"

import {
  convertPackageManagerCommand,
  packageManagers,
} from "@/catalog/source-code"
import {
  svelteCatalog,
  svelteCatalogPath,
  svelteInit,
  svelteInstall,
  svelteRegistryPath,
  svelteSetupCommand,
  svelteSetupPages,
} from "@/catalog/svelte-catalog"
import { getSvelteDocumentation } from "@/catalog/svelte-documentation"

export function createSvelteLlmsSection(origin: string) {
  if (!svelteCatalog.length) return ""

  const url = (path: string) => new URL(path, origin).href

  return `
## Ark UI Svelte

Use these native Svelte components in SvelteKit or Astro with Svelte. Do not use React examples for this provider.
Import named UI parts from the installed \`components/ui/<name>/index.ts\` file. Import numbered blocks as default Svelte components.
Use Svelte 5 bindings and snippets. Keep related Ark UI parts in one hydrated Svelte component in Astro.
In a new Astro app with React and Svelte installed, interactive init asks which UI framework to use. An explicit provider skips this prompt.
The CLI stores the provider in ui.json. Add and update use that provider. Run one add command per registry item.

${shellAlternatives(svelteInit)}

- [Ark UI Svelte catalog](${url(`${svelteCatalogPath}.md`)})
- [Ark UI Svelte registry index](${url(`${svelteRegistryPath}/registry.json`)})
- [Ark UI Svelte API index](${url(`${svelteRegistryPath}/docs.json`)})
${svelteSetupPages.map(({ title, url: path }) => `- [${title}](${url(`${path}.md`)})`).join("\n")}
${svelteCatalog.map(({ name, title }) => `- [${title}](${url(`${svelteCatalogPath}/${name}.md`)})`).join("\n")}
`
}

export function createSvelteCatalogText() {
  return [
    "# Ark UI Svelte components",
    ...svelteSetupPages.map(({ title, url }) => `- [${title}](${url}.md)`),
    "",
    ...svelteCatalog.map(
      ({ name, title }) => `- [${title}](${svelteCatalogPath}/${name}.md)`,
    ),
  ].join("\n")
}

function shellAlternatives(command: string) {
  return packageManagers
    .map(
      (manager) =>
        `\`\`\`sh\n${convertPackageManagerCommand(command, manager)}\n\`\`\``,
    )
    .join("\n\n")
}

export function createSvelteComponentText(item: SvelteCatalogItem) {
  const { exports, install, notes, source } = getSvelteDocumentation(item)

  return [
    `# ${item.title} · Ark UI Svelte`,
    item.description,
    `- [Ark UI Svelte catalog](${svelteCatalogPath}.md)\n- [Registry item](${svelteRegistryPath}/${item.name}.json)`,
    `## Installation\n\n${shellAlternatives(svelteInstall(install))}`,
    "## Usage\n\nSave this example next to the `ui` directory. Adjust the import path if you use a different location.",
    `\`\`\`svelte\n${source}\n\`\`\``,
    ...notes,
    "## API reference",
    ...exports.map((part) =>
      [
        `### ${part.name}\n\n${part.description}`,
        ...part.props.map(
          ({ name, type, description }) =>
            `- ${name}: ${type} — ${description}`,
        ),
      ].join("\n"),
    ),
  ].join("\n\n")
}

export function createSvelteSetupText(guide: SvelteSetupPage) {
  const command = svelteSetupCommand(guide)

  return [
    `# ${guide.title} · Ark UI Svelte`,
    guide.prerequisite,
    "Preview the changes:",
    shellAlternatives(`${command} --dry-run`),
    "Initialize the project:",
    shellAlternatives(command),
    "Init loads the base CSS in the root layout. It does not add React or StyleX.",
    `Read the [native base manifest](${svelteRegistryPath}/base.json) for CSS files and theme tokens. Use the [theme manifest](${svelteRegistryPath}/theme.json) for the optional theme runtime.`,
    `Select an item in the [Ark UI Svelte catalog](${svelteCatalogPath}.md). Run the install command on its page.`,
    "Use named imports from the installed `components/ui/<name>/index.ts` file.",
    guide.name === "astro"
      ? "Use the Svelte integration. Render the example inside your layout. Use `client:load` for an interactive example."
      : "Import your example in a SvelteKit page. Render it in `+page.svelte`.",
  ].join("\n\n")
}
