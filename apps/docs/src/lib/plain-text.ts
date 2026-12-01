import { blockItems } from "@registry/items/blocks"

import type { getDocumentation } from "@/catalog/docs.functions"
import type { ComponentProvider } from "@/catalog/provider"

import { arkCatalogPath, componentPath, initCommand } from "@/catalog/provider"
import {
  convertPackageManagerCommand,
  packageManagers,
} from "@/catalog/source-code"

const cacheControl = "public, max-age=3600"

function cliRunners(provider: ComponentProvider) {
  return packageManagers
    .map(
      (manager) =>
        `\`\`\`sh\n${convertPackageManagerCommand(initCommand(provider), manager)}\n\`\`\``,
    )
    .join("\n\n")
}

export function createLlms(
  origin: string,
  guidePages: { content: string; title: string; url: string }[],
  catalog: { slug: string; title: string }[],
) {
  const url = (path: string) => new URL(path, origin).href

  const guideLinks = guidePages
    .map((page) => {
      const path = page.url === "/" ? "/index.md" : `${page.url}.md`

      return `- [${page.title}](${url(path)}): ${page.content}`
    })
    .join("\n")

  const blockLinks = blockItems
    .map(
      ({ name, description }) =>
        `- [${name}](${url(`/blocks/${name}`)}): ${description}`,
    )
    .join("\n")

  const componentLinks = catalog
    .map((item) => `- [${item.title}](${url(`/components/${item.slug}.md`)})`)
    .join("\n")

  const arkLinks = catalog
    .map(
      (item) =>
        `- [${item.title}](${url(componentPath(`/components/${item.slug}.md`, "ark-ui"))})`,
    )
    .join("\n")

  return `# Yopem UI

> Yopem UI provides accessible React 19 components with StyleX. Base UI is the default provider. Ark UI is also available. Copy source into your project. Edit it there. Your copied components do not depend on a component package.

## Installation

Use a React project with TypeScript.
Supported frameworks are Vite React, client TanStack Router, TanStack Start, React Router, Next.js App Router, and Astro.
React Router supports client mode and framework mode, not React Router RSC mode.
Next.js Pages Router is not supported. Next.js App Router requires Node 24 or later and webpack.

Yopem UI supports Bun, npm, pnpm, and Yarn 2 or later.
Select a command for your provider and package manager.
Add \`--dry-run\` to preview setup.

### Base UI (default)

${cliRunners("base-ui")}

### Ark UI React

${cliRunners("ark-ui")}

Init installs tokens, reset CSS, StyleX helpers, dependencies, and the Oxlint plugin.
Init configures aliases, build plugins, and root styles. Conflicting configuration stops init.

Choose a component from the [Base UI catalog](${url("/components")}) or the [Ark UI catalog](${url(arkCatalogPath)}).
Use the install command and examples for your provider.
Both providers use the same consumer import paths, such as \`@/components/ui/button\`.

## CLI updates and safety

Preview updates with \`bunx --bun @yopem-ui/cli update button --dry-run\`.
Then run \`bunx --bun @yopem-ui/cli update button\`.
Use \`update base\` to update installed shared files.
Init and add keep local source changes; update reports modified files as conflicts.
Save local changes before using \`--force\` with add or update. Force can remove your changes.
Dry runs check and preview changes. They do not write files or run package-manager commands.
The \`ui.json\` manifest tracks installed files, hashes, registry URLs, and item versions.
Init saves the provider in \`ui.json\`. If the provider is not set, the CLI uses Base UI.
Later init, add, and update commands use the saved provider.
The CLI rejects a provider change while the manifest tracks installed files.
The CLI uses the project's package manager and keeps existing dependency specifications when they are compatible.

Use \`--registry <URL>\` to select another registry for one command.
Give the CLI the registry root. For Ark UI requests, the CLI appends \`/ark-ui\` to that root.
Registry URLs require HTTPS, except local HTTP. Do not include credentials, query strings, or fragments.
The CLI rejects redirects.

Interactive init offers design system guidance in DESIGN.md, AGENTS.md, or neither file.
Noninteractive init skips guidance by default.
Use \`init --guidance design\`, \`init --guidance agents\`, or \`init --guidance none\` to select without a prompt.
Guidance stays in the target app. Init preserves text outside the managed Yopem UI section.

## Monorepo installation

To initialize a workspace app, run \`bunx --bun @yopem-ui/cli init --cwd apps/web\`.
Then run \`bunx --bun @yopem-ui/cli add button --cwd apps/web\`.

To share UI source, run \`bunx --bun @yopem-ui/cli init --cwd apps/web --ui ../../packages/ui\`.
Then run \`bunx --bun @yopem-ui/cli add button --cwd packages/ui\`.
See the [CLI guide](${url("/docs/cli.md")}) for update commands.
The UI package must be an existing named React package in the same workspace.
The --ui path is relative to the target app.
Run init --ui for each consuming app.
Pass --ui again when you repeat init.
Source imports use the UI package name, such as \`@acme/ui/components/ui/button\`.

Init adds source exports and a workspace dependency.
It configures StyleX across both packages.
It enables Next.js transpilePackages.
It registers shared package imports with the Yopem UI Oxlint rules.
The CLI detects Bun, npm, pnpm, and Yarn package managers from the app and workspace root.
Files, dependencies, and tracking manifests stay in their target packages.
The CLI keeps locally edited source.
It does not migrate existing app-local components automatically.

## Styling and composition

Use \`stylex.create\` and semantic tokens from \`@/styles/tokens.stylex\`.
Pass styles through \`xstyle\`; components apply them after defaults and variants.
Input and Textarea use \`controlXstyle\` for wrappers and \`xstyle\` for native controls.
Use \`stylex.props\` on native or framework elements. Use \`className\` for external CSS integration.
Do not add utility classes, Tailwind, cva, inline style props, or styling aliases.

Use Box for generic containers. Use Base UI \`render\` or Ark UI \`asChild\` for semantic tags.
For an Ark part that supports \`asChild\`, pass one child element. Forward the part's props and ref to the host.
Use the installed provider's part names and callbacks. Do not pass Base UI \`render\` props to Ark components.
Choose Flex, Stack, HStack, VStack, Grid, Center, Container, AbsoluteCenter, Bleed, Float, or Wrap for layout.
Use Heading, Text, Blockquote, Em, Mark, Highlight, and Prose for text content.
Use Pre for generic preformatted text with native pre attributes and refs.
Use Codeblock for source code. Compose its header, actions, content, lines, and footer.
Use useHighlightedCode from the Hooks catalog to highlight source text.
Keep framework links for application navigation. Native anchors remain valid for navigation and downloads.
Use existing form and overlay components. Preserve keyboard behavior, focus management, accessible names, and reduced motion.

## Themes and lint rules

Use neutral light and dark surfaces with semantic color pairs.
Use Geist Sans for text and headings and Geist Mono for code. Load both fonts in your app.
Use neutral inverse primary actions. Keep links and hover surfaces neutral, including on hover.
Keep accent and sidebar-accent pairs neutral. Use the blue accent-solid pair for checked and selected indicators.
Use --ring for focus, info tokens for status, and sidebar-primary for occasional actions.
Use --radius (12px) for standard controls and surfaces, and --radius-sm (8px) for compact details.
Use other radius tokens as explicit overrides. Keep functional circles and compact indicators intact.
Use spacing and shadow tokens instead of separate design values.
Use --overlay-shell for the outer Dialog, AlertDialog, Sheet, and Command frame. Use the card pair for the inner surface and footer.
Use the popover pair for floating menus, Popover, Select, and Toast.
Use --control-background for field surfaces and --overlay-backdrop for backdrops.
Input, InputGroup, and Card have borders by default. Set bordered={false} to remove them.
Field and Fieldset are borderless by default. Set bordered to add a border and padding to the wrapper only.
NumberField is compact by default; set fullWidth to fill its parent. Table has no body row dividers by default; set rowBorders to add them.
AutocompleteInput accepts controlXstyle for its outer Input wrapper.
SheetPopup accepts surfaceXstyle for its inner surface. Mobile Sidebar uses this slot for one flat surface.
Dialog, AlertDialog, Sheet, Drawer, and Command popups accept frameTitle as a visual caption. Provide a separate accessible title or label.
AlertDialog shows its close button by default; it cancels, not confirms. Drawer hides its close button by default. CommandDialogPopup includes the Dialog close button.
Drawer uses one sidebar-colored surface for its frame, content, and footer.
Select and Combobox use neutral hover and solid-accent selected rows.
Steps is a static ordered process, not a navigation control.

Theme switching adds theme.tsx and theme-provider.tsx to the base installation.
Use ThemeProvider, ThemeScript, and useTheme for light, dark, and system modes.
Use getRootThemeProps for the resolved light or dark root theme.
Keep defaultTheme and storageKey identical in ThemeScript and ThemeProvider.
Use the same theme configuration in getRootThemeProps, ThemeScript, and ThemeProvider.
Pass the CSP nonce to ThemeScript when required.

Yopem UI provides seven Oxlint rules: prefer-layout-primitives, no-restyle, enforce-styling-methods, static-stylex, no-raw-stylex-colors, no-unused-stylex-styles, and atoms.
See the lint guide for rule defaults, options, and file overrides.

## Documentation

${guideLinks}
- [Blocks](${url("/blocks")}): Browse live block previews
- [Components](${url("/components.md")}): Browse all components

## Block previews

${blockLinks}

## Components

${componentLinks}

## Ark UI components

- [Ark UI catalog](${url(`${arkCatalogPath}.md`)})
${arkLinks}

## Machine-readable resources

- [Registry index](${url("/r/registry.json")}): Component registry metadata
- [Ark UI registry index](${url("/r/ark-ui/registry.json")}): Ark UI component registry metadata
- [Ark UI documentation index](${url("/r/ark-ui/docs.json")}): Ark UI API resources
- [Component documentation JSON](${url("/r/docs/button.json")}): Description, usage, and API data for a documented component
- [Registry schema](${url("/schema/registry.json")}): Registry index JSON schema
- [Registry item schema](${url("/schema/registry-item.json")}): Registry item JSON schema
- [Sitemap](${url("/sitemap.xml")}): Canonical public URLs
`
}

export function createComponentText(
  title: string,
  data: Awaited<ReturnType<typeof getDocumentation>>,
) {
  const preview = data.previewSource
    ? `\`\`\`tsx\n${data.previewSource.trim()}\n\`\`\``
    : "See Usage below for an example. No preview is available."

  const examples = data.examples.map(
    ({ title, description, source }) =>
      `### ${title}\n\n${description}\n\n\`\`\`tsx\n${source.trim()}\n\`\`\``,
  )

  if (data.sharedExampleSource)
    examples.push(
      `### Shared example source\n\nSave the shared source as \`message-demo-parts.tsx\` in the same directory as the examples.\n\n\`\`\`tsx\n${data.sharedExampleSource.trim()}\n\`\`\``,
    )

  const examplesSection = examples.length
    ? `## Examples\n\n${examples.join("\n\n")}\n\n`
    : ""

  const api = data.api
    .map((part) => {
      const properties = [...part.parameters, ...part.props]
        .map(
          (property) =>
            `- ${property.name}: ${property.type}${property.required ? " (required)" : ""}${property.default ? `; default ${property.default}` : ""}${property.description ? ` — ${property.description}` : ""}`,
        )
        .join("\n")

      return `### ${part.name}\n\n${part.aliasOf ? `Alias for ${part.aliasOf}.` : part.description}${properties ? `\n\n${properties}` : ""}${part.signatures.length ? `\n\n\`\`\`ts\n${part.signatures.join("\n")}\n\`\`\`` : ""}`
    })
    .join("\n\n")

  const ark = data.provider === "ark-ui"

  const install = data.installNames
    .map((name) => `bunx --bun @yopem-ui/cli add ${name}`)
    .join("\n")

  const resources = ark
    ? `\n- [Registry item](/r/ark-ui/${data.installNames[0]}.json)\n- [API data](/r/ark-ui/docs/${data.installNames[0]}.json)\n`
    : ""

  const usage =
    ark && data.previewSource
      ? "\n\nCopy the example in Preview."
      : data.usage
        ? `\n\n\`\`\`tsx\n${data.usage.trim()}\n\`\`\``
        : ""

  return `# ${title}${ark ? " · Ark UI" : ""}\n\n${data.description}\n\n## Installation\n\nYopem UI supports Bun, npm, pnpm, and Yarn 2 or later.\nSelect a command for your package manager:\n\n${cliRunners(data.provider)}\n\nAdd the component in the same project.\n\n\`\`\`sh\n${install}\n\`\`\`\n${resources}\n\n## Preview\n\n${preview}\n\n## Usage\n\n${data.notes.join("\n\n")}${usage}\n\n${examplesSection}## API reference\n\n${api}\n`
}

export function createGuideText(page: { content: string; title: string }) {
  let fenced = false

  const content = page.content
    .split("\n")
    .filter((line) => {
      if (/^(```|~~~)/.test(line)) fenced = !fenced

      return fenced || !/^<[A-Z][\w]*(?:\s[^>]*)?\s*\/>$/.test(line.trim())
    })
    .join("\n")
    .trim()

  return `# ${page.title}\n\n${content}\n`
}

export function createComponentIndexText(
  catalog: { slug: string; title: string }[],
  provider: ComponentProvider = "base-ui",
) {
  return `# Components${provider === "ark-ui" ? " · Ark UI" : ""}\n\n${catalog.map((item) => `- [${item.title}](${componentPath(`/components/${item.slug}.md`, provider)})`).join("\n")}\n`
}

export function markdownResponse(content: string, status = 200) {
  return new Response(content, {
    headers: {
      "Cache-Control": cacheControl,
      "Content-Type": "text/markdown; charset=utf-8",
    },
    status,
  })
}

export function textResponse(content: string, status = 200) {
  return new Response(content, {
    headers: {
      "Cache-Control": cacheControl,
      "Content-Type": "text/plain; charset=utf-8",
    },
    status,
  })
}
