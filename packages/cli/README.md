# @yopem-ui/cli

Copy Yopem UI components into a React or Svelte project. React uses StyleX.
Native Svelte components use CSS and Ark UI Svelte. npm, pnpm, and Yarn users
need Node.js 22.20 or later, but do not need Bun. Registry requests use
`https://ui.yopem.com/r` by default.

Run the CLI with Bun, npm, pnpm, or Yarn:

```sh
# Bun
bunx --bun @yopem-ui/cli init
bunx --bun @yopem-ui/cli add button
bunx --bun @yopem-ui/cli update button

# npm
npx @yopem-ui/cli init
npx @yopem-ui/cli add button
npx @yopem-ui/cli update button

# pnpm
pnpm dlx @yopem-ui/cli init
pnpm dlx @yopem-ui/cli add button
pnpm dlx @yopem-ui/cli update button

# Yarn
yarn dlx @yopem-ui/cli init
yarn dlx @yopem-ui/cli add button
yarn dlx @yopem-ui/cli update button
```

`yarn dlx` requires Yarn 2 or later. With Yarn 1, install the CLI locally:

```sh
yarn add --dev @yopem-ui/cli
yarn yopem-ui init
yarn yopem-ui add button
```

Run the CLI without arguments, or with `--help` (`-h`), to show usage. Use
`--version` (`-v`) to show the installed CLI version. These commands do not need
a project. They exit successfully. Invalid commands or arguments exit with
status 1.

The `init` command supports Vite, TanStack Router, TanStack Start, React Router,
Next.js App Router, Astro, and SvelteKit. Pass `--framework <name>` if the CLI
cannot identify one framework. The `init` and `add` commands keep local changes
to installed source. The `update` command rejects modified files unless you pass
`--force`. The CLI records installed files and their hashes in `ui.json`.

## Custom folders

Interactive init offers optional custom folders for components, UI components,
hooks, libraries, styles, and themes. Press Enter to keep the defaults. Choose
yes to set each folder.

The CLI saves choices in `ui.json`. Add and update use these folders and rewrite
copied source imports. Noninteractive init uses defaults without a prompt.

Choose folders before you install files in them. The CLI does not move tracked
files when you change folders.

## Design system guidance

Interactive init asks where to write design system guidance:

1. `DESIGN.md`
2. Update `AGENTS.md`
3. Do nothing (default)

Press Enter to skip guidance. Noninteractive and programmatic init skip guidance
unless you select an option. Select an option without a prompt:

```sh
bunx --bun @yopem-ui/cli init --guidance design
bunx --bun @yopem-ui/cli init --guidance agents
bunx --bun @yopem-ui/cli init --guidance none
bunx --bun @yopem-ui/cli init --guidance agents --dry-run
```

Both file options contain the same Yopem UI instructions. They cover StyleX,
semantic tokens, typography, layout primitives, component selection, themes, and
accessibility. The instructions include light and dark color values, spacing
values, and component sizes. Pixel equivalents assume a 16px root font size.
Init installs only base files. Install other components before you use them.

The selected file is in the target app directory. With `--ui`, instructions use
the shared package imports. Init keeps content outside the marked Yopem UI
section. Repeated init updates that section without duplicate instructions.
Malformed or duplicate markers stop init. The other guidance file stays
unchanged. Dry runs list the selected file without writes. The CLI does not
track guidance in `ui.json`. Run init with the same option to refresh guidance.

Programmatic callers can set `InitOptions.guidance` to `design`, `agents`, or
`none`. The `--guidance` option applies only to init.

## Dry run

Preview `add` or `update` before installation:

```sh
bunx --bun @yopem-ui/cli add button --dry-run
bunx --bun @yopem-ui/cli update button --dry-run
bunx --bun @yopem-ui/cli update button --dry-run --force
```

The plan lists file writes, skipped files, local conflicts, and runtime and
development dependency additions. File writes include tracking changes in
`ui.json`. The plan identifies forced source overwrites explicitly. As in normal
mode, `add` skips modified tracked files. Without `--force`, `update` reports
those files as conflicts. Resolve conflicts before a real installation, or use
`--force` to overwrite files. Dependency lists show requested package arguments,
not package-manager version resolution.

Dry runs read the registry. They validate URLs, schemas, paths, and file
integrity. They do not write files or create directories or temporary files.
They do not run a package manager. They do not change `ui.json`, project
configuration, package manifests, lockfiles, or dependencies. Use `--cwd` and
`--registry` as usual. The `init --dry-run` command also previews setup for
supported frameworks and shared UI workspaces.

Programmatic callers can use `installItem(name, { dryRun: true })` through
`@yopem-ui/cli/install`. The result includes `preview.files`,
`preview.dependencies`, and `preview.devDependencies`. Each preview file has
`path` and `action`, with optional `reason` and `forced`. The `installed` count
is zero. Normal calls return `{ installed, skipped }`. Previewed writes apply
only if no conflicts block the command and files remain unchanged before the
real installation.

## Component provider

Base UI is the default for React. To use Ark UI React, select its provider:

```sh
bunx --bun @yopem-ui/cli init --provider ark-ui
npx @yopem-ui/cli init --provider ark-ui
pnpm dlx @yopem-ui/cli init --provider ark-ui
yarn dlx @yopem-ui/cli init --provider ark-ui
```

For SvelteKit, select the native Svelte provider. Use one command for your
package manager:

```sh
bunx --bun @yopem-ui/cli init --framework sveltekit --provider ark-ui-svelte
npx @yopem-ui/cli init --framework sveltekit --provider ark-ui-svelte
pnpm dlx @yopem-ui/cli init --framework sveltekit --provider ark-ui-svelte
yarn dlx @yopem-ui/cli init --framework sveltekit --provider ark-ui-svelte
```

For Astro with Svelte, use `astro` as the framework. Name the root layout `src/layouts/layout.astro`. In a fresh Astro project
with both React and Svelte installed, interactive init offers a UI framework
choice. SvelteKit selects Svelte automatically. Use the provider flag to skip
the choice in scripts.

The CLI stores `base-ui`, `ark-ui`, or `ark-ui-svelte` in `ui.json`. Add and
update use the saved provider. Existing tracked projects cannot switch providers
in place. Select a different source package to install another provider.

Import named Svelte parts from the installed component directory. Import
numbered blocks from their `.svelte` files. In Astro, place interactive parts in
one Svelte component. Hydrate that parent with `client:load`. SvelteKit pages do
not use Astro hydration directives.

## Registry

Pass `--registry <URL>` to `init`, `add`, or `update` to use another registry.
The setting applies only to that command. The CLI does not store it in
`ui.json`. URLs must use HTTPS, except HTTP on `localhost` or loopback
addresses. The CLI rejects credentials, query strings, and fragments.

Use the same registry root for all providers. Do not append a provider ID to the
URL. For a fixed version, put the version in the root, for example
`https://ui.yopem.com/r/0.1.0`. The CLI adds `/ark-ui` or `/ark-ui-svelte` for
the selected Ark provider.

For local development, start this repository's docs server with `bun run dev`:

```sh
bunx --bun @yopem-ui/cli init --registry http://localhost:3100/r
bunx --bun @yopem-ui/cli add button --registry http://localhost:3100/r
bunx --bun @yopem-ui/cli update button --registry http://localhost:3100/r
```

Each request has a 30-second timeout for connection and JSON body reads.
Failures report timeout, network, HTTP status, or malformed JSON details. The
CLI makes no source, configuration, or dependency changes after these failures.
Programmatic callers can set `InstallOptions.registryUrl` and
`requestTimeoutMs`. The timeout uses milliseconds.

## Monorepos

Use `--cwd` to target an app from the repository root. The CLI detects the
package manager from the app and its workspace root. Dependencies stay in the
target package. The CLI supports Bun, npm, pnpm, and Yarn workspaces.

The CLI reads `packageManager` and lockfiles before it installs dependencies. It
rejects conflicting managers. With no declaration or lockfile, it uses the
manager from `npm_config_user_agent`. Without that value, Bun uses Bun and
Node.js uses npm. npm uses `install`; other managers use `add`. npm links shared
workspace packages with `*` because npm does not support `workspace:*`.

```sh
bunx --bun @yopem-ui/cli init --cwd apps/web
bunx --bun @yopem-ui/cli add button --cwd apps/web
```

For shared components, use an existing named UI package in the same workspace.
The `--ui` path is relative to the target app, not the repository root.

```sh
bunx --bun @yopem-ui/cli init --cwd apps/web --ui ../../packages/ui
bunx --bun @yopem-ui/cli add button --cwd packages/ui
bunx --bun @yopem-ui/cli update button --cwd packages/ui
```

The `init --ui` command installs base files in the UI package. It adds source
subpath exports and links the app. It configures StyleX to scan both packages.
For Next.js, it also adds `transpilePackages`. The command registers shared
package imports with the Yopem UI Oxlint rules. It keeps existing rule options
and explicit opt-outs.

Shared source imports use the UI package name, such as
`@acme/ui/components/ui/button`. Later `add` and `update` commands use that name
from the package's `ui.json`. Run `init --ui` for each consuming app. Pass
`--ui` again when you repeat init. Review conflicting exports or build
configuration manually. The init command does not migrate app-local components.

## Development checks

Generate registry fixtures from the repository root. Build the lint plugin
before you run CLI tests:

```sh
bun run registry:build
bun run --cwd packages/oxlint-plugin build
bun test ./tests/cli
```

Build the CLI before packing it:

```sh
bun run --cwd packages/cli build
cd packages/cli
bun pm pack
```

The `prepack` script builds Node.js JavaScript in `dist`. Published packages
contain this output, not TypeScript source. Repository development still uses
Bun. End users do not run the build script.

Run `bun test tests/cli/node.test.ts` for packed Node.js checks. These checks
remove Bun from the CLI process PATH. They verify manager commands, dry runs,
repeated installs, and real npm, pnpm, and Yarn installations. They require
Node.js, all three package managers, and network access. Evidence is in
`test-results/cli/node-packed.log`.

Run CLI tests from the repository root. Tests use `bun:test`, not browsers.
Packaged installation checks explicitly pass a local `--registry`. They serve
registry JSON with Bun if port 3100 has no registry server.

Registry network tests use isolated local Bun servers. They cover successful
workflows, header and body stalls, malformed JSON, and HTTP and network
failures. Tests save command logs and configuration artifacts in
`test-results/cli/`.

Run `bun test tests/cli/dry-run.test.ts` for real fixture project checks. These
checks use local registries and complete file and directory snapshots. They
cover dependency-call tracking, conflict and force previews, shared import
prefixes, validation failures, and CLI argument rules. Tests save snapshot and
preview evidence in `step5-dry-run.json` in the results directory.

Run `bun test tests/cli/public.test.ts` for packed CLI production checks. These
checks cover help, version matching, dry-run previews, init, Button
installation, lint, and builds. They use Vite and Next.js App Router apps,
including shared UI workspaces. Next.js checks require Node.js. Fixture
dependencies require network access. Tests verify build artifacts and compiled
StyleX CSS. They save evidence in `packaged-*.log`, `packaged-*.html`, and
`packaged-*.css`.

## Licence

This project uses the
[MIT license](https://github.com/yopem/ui/blob/main/LICENSE.md).
