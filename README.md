# Yopem UI

Yopem UI provides source-owned React components with StyleX. Base UI is the
default primitive provider. Copy components into your app. The first release
does not publish a component package.

## Install source

Start with a supported React project. Supported frameworks are Vite React, React
Router, client TanStack Router, TanStack Start, Next.js App Router, and Astro.
React Router supports client mode and framework mode. Initialize StyleX before
you add a component:

```sh
bunx --bun @yopem-ui/cli init --dry-run
bunx --bun @yopem-ui/cli init
bunx --bun @yopem-ui/cli add button
bunx --bun @yopem-ui/cli update button
```

The CLI supports Bun, npm, pnpm, and Yarn. Run it with
`bunx --bun @yopem-ui/cli`, `npx @yopem-ui/cli`, `pnpm dlx @yopem-ui/cli`, or
`yarn dlx @yopem-ui/cli`. The Yarn command requires Yarn 2 or later. The CLI
uses your project's package manager to install dependencies.

The `init` command installs tokens, reset CSS, and StyleX helpers. It configures
build plugins, aliases, and root styles. It stops if existing configuration
conflicts with required settings.

Interactive init offers optional custom folders for components, hooks, styles,
and themes. The CLI saves choices in `ui.json` for later add and update
commands.

For Ark UI React, select the provider during setup:

```sh
bunx --bun @yopem-ui/cli init --provider ark-ui
```

Alternatively, create `ui.json` before the first init command:

```json
{ "version": 1, "provider": "ark-ui", "files": {} }
```

Run init without the provider flag. Do not replace an existing manifest with
this example. Existing projects without a provider use Base UI. Ark components
use Ark props and callbacks. Open the
[Base UI catalog](https://ui.yopem.com/components) or the
[Ark UI catalog](https://ui.yopem.com/components/ark-ui) for matching examples.
The docs switcher does not change your installed provider. Both providers
install components at the same paths in your project.

Use `--dry-run` with `init`, `add`, or `update` to validate and preview changes.
A dry run does not write files or run a package manager. The init preview lists
absolute target paths, configuration changes, manifest exports and scripts,
prerequisites, and pending dependencies. It groups dependencies by app or shared
UI package (`--ui <path>`).

The CLI keeps compatible dependency specifications. It does not run a package
manager if source is unchanged and dependencies meet requirements. It does not
assume compatibility for unknown dependency specifications.

The `update` command keeps locally edited files unless you pass `--force`. The
`ui.json` manifest records registry URLs and item versions for each tracked
file. This includes transitive and overlapping file owners. The CLI also
supports legacy version-1 manifests. It warns before it applies a known file
from a different registry. Modified or tracked files that it skips keep their
original provenance.

Use `--registry <URL>` to select another registry. The URL must use HTTPS,
except for local HTTP. It must not contain credentials, query strings, or
fragments. The CLI rejects redirects. See
[installation](https://ui.yopem.com/docs/installation).

## Ark UI Svelte

`ark-ui-svelte` is the ID for native Svelte source. `ark-ui` remains the ID for
Ark UI React. Read the
[SvelteKit guide](https://ui.yopem.com/docs/ark-ui-svelte/sveltekit) or the
[Astro with Svelte guide](https://ui.yopem.com/docs/ark-ui-svelte/astro). Use
the [native catalog](https://ui.yopem.com/components/ark-ui-svelte) for blocks,
components, and hooks.

Use named exports from `components/ui/<name>/index.ts` in native Svelte source.
Use the Svelte examples for part names, props, and events.

In a fresh Astro project with React and Svelte installed, interactive init asks
which UI framework to use. Choose React for Base UI or Svelte for Ark UI Svelte.
An explicit provider skips this prompt. Use the saved `ui.json` provider for
later add and update commands.

For SvelteKit, run one command with your package manager:

```sh
bunx --bun @yopem-ui/cli init --framework sveltekit --provider ark-ui-svelte
npx @yopem-ui/cli init --framework sveltekit --provider ark-ui-svelte
pnpm dlx @yopem-ui/cli init --framework sveltekit --provider ark-ui-svelte
yarn dlx @yopem-ui/cli init --framework sveltekit --provider ark-ui-svelte
```

For Astro with Svelte, replace `sveltekit` with `astro`. Put interactive parts
in one Svelte component. Apply `client:load` to that component in the Astro
page. SvelteKit hydrates its page components without that directive.

## Install a block

[Browse blocks](https://ui.yopem.com/blocks). Select Base UI or Ark UI for the
gallery. Each preview starts in Desktop mode. Select Tablet or Mobile to try a
narrower layout.

Choose `login-01` through `login-05`, `signup-01` through `signup-05`,
`sidebar-01` through `sidebar-16`, `header-01` through `header-10`, or
`footer-01` through `footer-10`. Install one layout by name:

```sh
bunx --bun @yopem-ui/cli add sidebar-09
```

Use numbered pricing, profile, onboarding, feed, and blog-post blocks for page
sections. Each family has five layouts, from `01` through `05`. For example,
install `pricing-01` for pricing or `blog-post-05` for an article.

Use account, notification, security, billing, and team blocks for settings. Use
member, customer, project, file, and integration blocks for directories. Each
family has five layouts. Connect actions to your application before use.

Both providers install blocks under `components/blocks`. The CLI installs their
UI primitives separately. Import the layout from the block file:

```tsx
import { Sidebar09 } from "@/components/blocks/sidebar-09"

export function MailPage() {
  return <Sidebar09 />
}
```

Authentication blocks provide forms, not an authentication service.

## Styling

Use `Box` for generic containers. Use its `render` prop to select a semantic
tag. Layout primitives such as `Flex`, `Stack`, and `Grid` provide additional
defaults. Create styles with `stylex.create`. Pass them through `xstyle` to
apply them after component defaults and variants. Use `stylex.props` on native
or framework elements.

Components provide `className` for external CSS integration. The documentation
app uses only StyleX for styling. The project does not install CSS-property
aliases or a style-props compiler.

```tsx
import * as stylex from "@stylexjs/stylex"

import { Box } from "@/components/ui/box"

const styles = stylex.create({ section: { padding: "1rem" } })

export function Profile() {
  return (
    <Box render={<section />} xstyle={styles.section}>
      Profile
    </Box>
  )
}
```

See [styling](https://ui.yopem.com/docs/styling) and
[lint rules](https://ui.yopem.com/docs/lint) for details.

## Agent skills

This repository provides three skills for AI coding agents:

- [yopem-ui](skills/yopem-ui/SKILL.md): Component selection and composition,
  layout, typography, StyleX, themes, and accessibility.
- [yopem-ui-cli](skills/yopem-ui-cli/SKILL.md): Init, source updates, shared UI
  workspaces, and registry safety with Bun, npm, pnpm, and Yarn 2 or later.
- [yopem-ui-oxlint](skills/yopem-ui-oxlint/SKILL.md): Plugin setup, rule
  policies, and diagnostic repairs.

Install with the Skills CLI. Choose the command for your package manager:

```sh
bunx --bun skills add yopem/ui
npx skills add yopem/ui
pnpm dlx skills add yopem/ui
yarn dlx skills add yopem/ui
```

Select the required skills and target agent in the installer. Yarn requires
version 2 or later. To install from a local checkout, replace `yopem/ui` with
its path. Skills guide the agent; they do not install components or configure
Oxlint. Follow the CLI skill to set up the project.

## Development

`apps/docs` uses Astro to build static pages. React and Svelte previews use
their respective integrations. The CLI installs source for the saved provider.

```sh
bun install
bun run dev
bun run registry:build
bun run lint && bun run fmt:check && bun run typecheck
bun run test
bun run test:e2e
bun run test:a11y
bun run build
```

CLI and Oxlint tests use `bun:test`. Docs and registry browser tests use
Playwright. Both use the built docs site on port `3100`. Reports and failure
artifacts are in `test-results/`.

## License

MIT. See [LICENSE](LICENSE).
