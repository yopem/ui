# @yopem-ui/cli

## 0.8.0

### Minor Changes

- [`a219ddb`](https://github.com/yopem/ui/commit/a219ddb69f7c37af205b11cf72af00d66169535e)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - feat(cli): choose
  UI framework in Astro

  Offer React and Svelte when both are present. Keep the saved provider\nand
  explicit provider flags. Test cancellation before file writes.

- [`e5cc676`](https://github.com/yopem/ui/commit/e5cc676834092ba60855abd42750ba1ce58e7fc5)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - feat(cli): install
  Svelte sources

  Configure native Svelte projects and map shared package imports.\nExercise
  install and update with SvelteKit and Astro fixtures.

### Patch Changes

- [`594fc6d`](https://github.com/yopem/ui/commit/594fc6db7e886c2b3e118dfb449cd778007ea9fc)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - fix: use lowercase
  Astro and Svelte paths

  Use lowercase filenames in docs examples and generated test projects. Prefer
  layout.astro while supporting existing consumer layouts.

- [`23780b6`](https://github.com/yopem/ui/commit/23780b60815272e6ff38340df1c1fbd9efc8b598)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - fix(cli): configure
  SvelteKit aliases

  Keep aliases available in shared Svelte workspaces.

## 0.7.0

### Minor Changes

- [`57dadc7`](https://github.com/yopem/ui/commit/57dadc7caa348fbb4cb74fefbf761bc656c98427)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - Add Ark UI as an
  optional component provider. Use `yopem-ui init --provider ark-ui` to select
  it. Base UI remains the default for projects without a saved provider.

  - The CLI saves the provider as `base-ui` or `ark-ui` in `ui.json`. Later
    `init`, `add`, and `update` commands use the saved provider.
  - The programmatic CLI accepts a `provider` option. `InstallOptions` defines
    this option, and `InitOptions` inherits it.
  - `add` and `update` use the selected provider for registry items and their
    dependencies. Pass the same registry root for both providers. The CLI adds
    `/ark-ui` to that root for Ark UI requests, after the version if present.
  - `init` uses the selected provider in generated agent guidance and
    copied-component lint settings. The CLI rejects provider changes while
    `ui.json` tracks installed files.

- [#232](https://github.com/yopem/ui/pull/232)
  [`5a7a0df`](https://github.com/yopem/ui/commit/5a7a0df948ea4b08928303bdd806faf64acd9855)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - feat(cli): select
  the primitive provider

  Read the provider from setup flags and ui.json. Use the same provider for
  dependencies and updates. Reject changes to tracked installs.

- [#232](https://github.com/yopem/ui/pull/232)
  [`5f00b6c`](https://github.com/yopem/ui/commit/5f00b6cc728163b5594cf4734b88970de8cf9451)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - feat(sidebar):
  allow a custom inset landmark

### Patch Changes

- [#232](https://github.com/yopem/ui/pull/232)
  [`7835db8`](https://github.com/yopem/ui/commit/7835db81cc578e02546903542bc3ab8ec382d589)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - fix(cli): keep
  provider lint sources

  Keep both registry provider paths when init configures a custom UI path.

- [#232](https://github.com/yopem/ui/pull/232)
  [`e8b04d7`](https://github.com/yopem/ui/commit/e8b04d7a49a18f7e2c61eb76d04bd5f651ddaa26)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - fix(cli): use
  provider Sidebar guidance

  Show the SidebarInset composition prop for the installed provider.

- [#232](https://github.com/yopem/ui/pull/232)
  [`8e30446`](https://github.com/yopem/ui/commit/8e3044658b48ea236c6b7076832f6d20d985ed59)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - fix(cli): match
  host examples to provider

  Show asChild for Ark semantic hosts and render for Base UI hosts.

## 0.6.1

### Patch Changes

- [`e3860ef`](https://github.com/yopem/ui/commit/e3860ef469259c6cae706f41c6a75a6bf2ce35cb)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - fix(charts): keep
  filled labels readable

  Add paired foreground tokens for text inside chart fills. Keep the fixed
  series colors in both themes.

## 0.6.0

### Minor Changes

- [`e8185cd`](https://github.com/yopem/ui/commit/e8185cd8078f6cb9ddde6a02a38ee7878ce3b3d8)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - feat(cli): add file
  upload guidance

  Explain file selection and application-owned upload transport. Keep generated
  guidance and the consumer skill aligned. Check FileUpload in real CLI guidance
  workflows.

## 0.5.2

### Patch Changes

- [`39ddae8`](https://github.com/yopem/ui/commit/39ddae8236a0e76e3ed058a7df4fff81df2178de)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - fix(oxlint): check
  named style slots

  Apply component policies to supported control and surface slots. Permit
  separate slot contracts that keep inherited policy fields. Cover aliases,
  namespaces, custom sources, and independent policies. Update the lint guide
  and consumer agent guidance.

## 0.5.1

### Patch Changes

- [`9d6e2b8`](https://github.com/yopem/ui/commit/9d6e2b8ba4502857239236dae3ee329d3fd3a22f)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - feat(steps):
  improve step numbering alignment

## 0.5.0

### Minor Changes

- [`861cadb`](https://github.com/yopem/ui/commit/861cadbb3ec6da17182a13bc69ee25c7b0425acc)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - Update the
  component design system, hosted registry, documentation, and CLI-generated
  design guidance.

  The component registry remains source-owned. This release does not add a
  published React component package.

  ### Theme foundations and typography
  - Use neutral light and dark surfaces. Keep normal links and hover states
    neutral.
  - Limit blue to focus indicators, selected controls, and small information
    accents.
  - Keep every existing color token name and public component export.
  - Add `--accent-solid` and `--accent-solid-foreground` for filled selection
    states.
  - Add `--control-background`, `--card-border`, `--overlay-shell`, and
    `--overlay-backdrop` for explicit surface composition.
  - Add `--destructive-solid-foreground` and `--destructive-hover` for
    destructive controls.
  - Add `--shadow-sm`, `--shadow-md`, `--shadow-lg`, and `--radius-full`.
  - Use 12px corners for main surfaces and 8px corners for compact details. Keep
    functional circles and consumer radius overrides.
  - Use Geist Sans and Geist Mono as the default font families. Load their
    variable fonts in the documentation app.
  - Update Heading, Text, Blockquote, Mark, and Prose styling to match the
    revised typography.
  - Align Label, Link, Kbd, and Clipboard details with the shared typography,
    surfaces, and focus styles.
  - Keep focus styling connected to `--ring`. Keep active Sidebar colors
    connected to the sidebar-specific token pairs.
  - Replace legacy translucent control surfaces and inset bevels with explicit
    semantic surfaces and shared shadows.

  ### Border and width options
  - Add `Card.bordered`, with `true` as the default. Borderless cards remove
    their border and obsolete outline shadow.
  - Remove the negative overlap when a borderless Card sits inside a CardFrame.
    Keep the existing CardFrame API.
  - Add `Input.bordered` and `InputGroup.bordered`, with `true` as the default.
  - Keep input focus, validation, disabled states, and consumer style overrides
    when borders are disabled.
  - Add `Field.bordered` and `Fieldset.bordered`, with `false` as the default.
  - Apply optional Field and Fieldset borders, padding, and corner styles to the
    wrapper only. Do not change child-control borders.
  - Make NumberField compact by default, with `fullWidth={false}`. Set
    `fullWidth` to request the previous full-width layout.
  - Make Table body rows borderless by default. Add `rowBorders` to show
    body-row dividers.
  - Keep native table semantics and consumer StyleX overrides.

  ### Form controls and selection
  - Update Button, Toggle, and ToggleGroup surfaces, corner sizes, spacing,
    focus states, and disabled styling.
  - Align Checkbox, RadioGroup, Rating, Slider, and selection indicators with
    the shared semantic color pairs.
  - Use shared control surfaces for Input, Textarea, InputGroup, NativeSelect,
    Select, and Combobox.
  - Update Select with a 40px trigger, a quiet borderless popup, compact
    options, and blue selected rows.
  - Update Combobox with compact neutral hover states and a borderless popup.
  - Keep the blue selected Combobox row visible when that row is also
    highlighted.
  - Align Autocomplete suggestion surfaces and focus styling with the shared
    selection controls.
  - Add `AutocompleteInput.controlXstyle` for its rendered Input wrapper.
  - Update Switch with a 37px by 18px track and an 8px thumb. Preserve RTL
    placement and coarse-pointer targets.
  - Use logical positioning for Switch thumb travel. Honor text direction
    independently of document language.
  - Align Calendar, OTPField, Tabs, and Toolbar controls with the revised
    surfaces and spacing.
  - Start the Toolbar font selector with the valid `geist` option.

  ### Dialogs, sheets, drawers, and command search
  - Add inset frames with separate outer-shell and inner-content surfaces to
    Dialog, AlertDialog, Sheet, and Command.
  - Add optional `frameTitle` captions without replacing the inner accessible
    title.
  - Add AlertDialogPopup `showCloseButton`, with `true` as the default, and
    `closeProps`. The close icon dismisses the dialog instead of confirming its
    action.
  - Keep existing Dialog close options and Base UI focus management.
  - Add `SheetPopup.surfaceXstyle` for direct inner-surface overrides. Apply
    consumer styles after the surface defaults.
  - Keep Dialog and Sheet content scrollable and usable in short viewports.
  - Align overlay footers with their inner content surfaces and remove obsolete
    dividing borders.
  - Make Command reuse DialogPopup and declare its registry dependency on
    Dialog.
  - Update Command search spacing, icon separation, focus styling, result rows,
    group labels, and mono shortcuts.
  - Use the same Command example on the homepage and component page.
  - Give Drawer one uniform surface instead of contrasting nested colors.
  - Add optional Drawer frame captions while preserving swipe and snap behavior
    and existing close-button defaults.
  - Keep the Drawer close icon at the top inline end and above the swipe handle.
  - Apply Drawer close styles through Button `xstyle`, so Button defaults cannot
    override the close position.
  - Remove the extra text close action from the Drawer example while retaining
    its close icon.

  ### Menus and floating content
  - Update Menu and ContextMenu with quiet borderless popups, shared shadows,
    compact rows, and neutral hover states.
  - Keep submenu navigation, checked indicators, selected states, keyboard
    behavior, and focus handling.
  - Update Popover surfaces and floating frames to use the shared semantic
    tokens.
  - Refine Tooltip spacing, text, compact corners, and arrow surfaces.
  - Refine PreviewCard trigger styling, responsive content spacing, floating
    surface, and arrow treatment.

  ### Feedback, content, and data display
  - Add a shared Toast close icon with the accessible name
    `Dismiss notification`.
  - Remove the example's text-only Dismiss action.
  - Use flat Toast surfaces and shared shadows for normal, stacked, and anchored
    notifications.
  - Keep semantic status icon colors and Base UI stack, expansion, focus, and
    visibility behavior.
  - Add public Toast examples for status, stacked, and anchored workflows.
  - Keep Steps static, with blue current/completed indicators and neutral
    upcoming states.
  - Use native list markers so visible Steps numbers honor `start`, `reversed`,
    and item `value` attributes.
  - Keep the completed-step checkmark.
  - Give ScrollArea quieter scrollbar colors and preview borders. Preserve wheel
    and keyboard scrolling.
  - Update Codeblock frames, toolbars, labels, and copy controls while
    preserving syntax contrast, scrolling, and clipboard behavior.
  - Align Accordion, Breadcrumb, Pagination, Frame, Group, Alert, Badge, Empty,
    Meter, Progress, Stat, and Marquee styling with the shared system.
  - Keep the Float positioning API unchanged and update its example composition.
  - Make the Skeleton example remain a skeleton. Remove its timer, profile data,
    and Follow actions.
  - Update avatar examples with neutral sample names and Unsplash portraits.

  ### Sidebar, homepage, and documentation
  - Use a compact 14rem Sidebar with neutral hierarchy, indented submenus, and
    borderless navigation rows.
  - Keep mobile Sidebar surfaces uniform when composed with Sheet. Preserve
    dismissal, focus return, and navigation.
  - Match documentation header, sidebar, and page backgrounds in both themes.
    Remove unwanted dividing borders.
  - Redesign documentation search with a quiet borderless trigger, search icon,
    and borderless input group.
  - Adapt global search to the shared inset Dialog frame.
  - Add a `Browse components` link to the shared static 404 page. Keep recovery
    usable without JavaScript.
  - Update homepage component showcases with square bordered preview panels and
    captions outside the panels.
  - Center showcase content and use neutral caption links.
  - Align component pages, API tables, navigation, code displays, and guide
    typography with the updated layout.
  - Update theming, layout, styling, setup, and component usage documentation.
  - Keep generated API notes, usage examples, registry dependencies,
    machine-readable docs, and consumer guidance aligned.
  - Update CLI-generated guidance and the related agent skills for current
    tokens, component options, and composition rules.

  ### Preview loading and regression coverage
  - Wait for preview imports before rendering lazy client previews. Preserve
    preload behavior and existing chunk-error recovery.
  - Keep server-rendered preview controls available when JavaScript is disabled.
  - Schedule homepage fallback previews without blocking hydration when
    IntersectionObserver is unavailable.
  - Add shared browser readiness helpers for hydrated documentation and preview
    controls.
  - Improve navigation checks for destination readiness and active mobile links.
  - Add light/dark and desktop/mobile coverage for the new component options and
    visual states.
  - Add native Steps numbering, Drawer pointer/keyboard/swipe dismissal, and
    mobile Sidebar/Sheet composition regressions.
  - Extend open-state accessibility coverage to fourteen popup families in both
    themes and browser projects.
  - Check suggestion inputs and popups with Axe while preserving Base UI
    background accessibility behavior.

  ### Existing consumers
  - Use `fullWidth` on NumberField when a full-width field is required.
  - Use `rowBorders` on Table when body-row dividers are required.
  - Use `bordered={false}` to remove Card, Input, or InputGroup borders.
  - Use `bordered` on Field or Fieldset to add a wrapper border without changing
    nested controls.
  - Use `surfaceXstyle` on SheetPopup when the inner surface needs a direct
    style override.
  - Keep existing token names, imports, exports, component props, refs, and
    documented slots. Review the revised visual defaults when updating copied
    source.

## 0.4.0

### Minor Changes

- [`0282ae3`](https://github.com/yopem/ui/commit/0282ae35770a046970ae0dc2f6a7eaa3f6b5b55e)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - feat(cli): add
  customizable source directories

  The CLI now supports optional directory customization for components, UI,
  hooks, libraries, styles, and themes. Users can set these paths interactively
  during `init` or programmatically via `ui.json`. Key changes include:

  - Added `paths` field in `ui.json` for directory overrides.
  - Default directories adapt to the presence of a `src` folder.
  - `sourceRoot` field tracks the import alias root (`src` or `.`).
  - Updated `init` to prompt for directory customization.
  - Ensured `add` and `update` commands respect configured paths.
  - Enhanced validation to prevent unsafe or conflicting paths.
  - Updated documentation and tests to reflect these changes.

## 0.3.0

### Minor Changes

- [`ed1a945`](https://github.com/yopem/ui/commit/ed1a945ab7bd3f8bc6ee0f17b0b60cf92e9e3a80)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - feat(ui): add
  AspectRatio, List, Strong, and Figcaption

  - Added AspectRatio for divs with CSS aspectRatio. Default ratio is 16:9.
  - Introduced List and ListItem for semantic unordered and ordered lists.
  - Added Strong for marking important text with weight 600.
  - Introduced Figcaption for muted captions inside figures.
  - Updated documentation and examples for new components.
  - Adjusted lint rules and guidance to include new primitives.
  - Ensured accessibility and semantic correctness in tests.

### Patch Changes

- [`78bd55f`](https://github.com/yopem/ui/commit/78bd55fb0cb978bc64f65818d2340e0f4ec148a7)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - feat(cli): update
  radius token values

  - Change radius token values to new defaults:
    - sm: 0.5rem (8px)
    - md: 0.75rem (12px)
    - lg: 1rem (16px)
    - xl: 1.5rem (24px)
  - Update guidance documentation to reflect new radius values.
  - Add note about rounded components using md (12px) by default.
  - Update tests to validate the new radius token values.

## 0.2.0

### Minor Changes

- [`889acef`](https://github.com/yopem/ui/commit/889acef174c7742d1f20416085f617c87a9b538d)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - feat(cli): add
  design system guidance options

  Add design system guidance options to the CLI init command. Users can choose
  to write guidance to DESIGN.md, update AGENTS.md, or skip this step. The
  guidance includes semantic tokens, typography, spacing, and component usage.
  It ensures alignment with the design system and preserves unmanaged content.
  Tests verify correct behavior for all guidance options, dry runs, and invalid
  inputs.

  feat(typography): update font families for text and code

  - Replace Figtree with Inter for body text and headings.
  - Replace JetBrains Mono with IBM Plex Mono for code and mono text.
  - Update CSS and tokens to use the new font families.
  - Add tests to verify the updated font family usage.

## 0.1.4

### Patch Changes

- [`559f835`](https://github.com/yopem/ui/commit/559f835e60846dfd3e3d38c79b59420f58c83ebd)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - f

- [`50c40c1`](https://github.com/yopem/ui/commit/50c40c107eb04e870c2f1a3b0286697037506698)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - feat(cli): add
  Node.js support and improve CLI compatibility

  The CLI now supports Node.js 22.20+ alongside Bun. It includes updates for
  compatibility with npm, pnpm, and Yarn. Key changes:

  - Updated README with usage examples for npm, pnpm, and Yarn.
  - Replaced Bun-specific APIs with Node.js-compatible alternatives.
  - Added `cross-spawn` and `semver` dependencies for process handling and
    version checks.
  - Modified `package.json` to build and publish Node.js-compatible output.
  - Introduced `build` and `prepack` scripts for Node.js builds.
  - Updated `bin` and `exports` fields to use `dist` directory.
  - Added `tsconfig.build.json` for TypeScript declaration generation.
  - Replaced Bun's `spawn` and `semver` with `cross-spawn` and `semver` library.
  - Added Node.js-specific tests in `node.test.ts` to verify CLI behavior.
  - Updated CLI commands to detect and use the appropriate package manager.
  - Improved error handling and compatibility for mixed environments.

  These changes ensure the CLI works seamlessly across different environments.

## 0.1.3

### Patch Changes

- [`feea63c`](https://github.com/yopem/ui/commit/feea63c423ee976cd75a8f3eac98f3a30f90ed27)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - chore: update
  README docs

- [`6ca39eb`](https://github.com/yopem/ui/commit/6ca39eb907044aaa9ce5f975ee282f97bd099513)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - refactor(cli):
  remove valid-polymorphic-as lint rule

  - Remove the "yopem-ui/valid-polymorphic-as" lint rule from lintRules.
  - Update related test cases to reflect the removal of the rule.
  - Replace instances of "valid-polymorphic-as" with alternative checks or
    remove them where no longer needed.
  - Adjust example code to align with the updated linting rules.

## 0.1.2

### Patch Changes

- [`5dd8b2e`](https://github.com/yopem/ui/commit/5dd8b2e31f3f6e58a45b25f1cc6d4a0b72193dfc)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - refactor(cli):
  optimize async operations with Promise.all

  Replaced sequential async calls with Promise.all for better performance and
  readability. Updated multiple functions across init, install, and project
  modules to use this approach.

## 0.1.1

### Patch Changes

- [`21b5e31`](https://github.com/yopem/ui/commit/21b5e315066f76a57efd685f8733e7bcdb3713a0)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - Skip
  package-manager commands when dependencies already satisfy registry
  requirements, preserve compatible dependency specs, and keep runtime
  dependency precedence across installer and init plans.

  Support `init --dry-run` for every supported framework and shared UI
  workspace, previewing validated file, configuration, manifest, and dependency
  changes without writing files or running a package manager.

  Track registry URLs and item versions in backward-compatible `ui.json`
  manifests and warn before applying files from a different known registry while
  preserving provenance for skipped files.

  Reject registry redirects, including injected redirect responses, without
  exposing response bodies, credentials, or redirect destinations in errors.

## 0.1.0

### Minor Changes

- [`abafbe8`](https://github.com/yopem/ui/commit/abafbe87959c0ea60a98049e6480bd1b65110ba7)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - feat(cli): add
  monorepo support for shared UI packages

  Introduce `--ui` flag to `init` for shared UI setup in monorepos. Adds source
  exports, workspace dependencies, and StyleX configuration.

  feat(cli): register shared imports with Oxlint rules

  Updated `init` to register shared package imports with Yopem UI Oxlint rules,
  preserving existing options and opt-outs. Adjusted lint config to include
  shared sources dynamically. Removed redundant e2e test.

  fix(cli): verify production builds and normalize Vite aliases (`a55d473`)

  Add packed CLI production smoke tests for Vite and Next.js, both standalone
  and with shared UI packages. Verify HTML, JavaScript, and extracted StyleX
  CSS. Normalize relative `@` aliases to the configured source path so
  production builds resolve copied components correctly.

  fix(cli): roll back failed file writes and track installs in ui.json
  (`c6b0d3d`)

  Stage source, configuration, and tracking changes before applying writes.
  Recheck file contents and symlinks, preserve file modes, and restore committed
  files when a write fails. Include retired configuration files and Next.js
  scripts in the configuration transaction. Package-manager changes and a prior
  successful base installation are not rolled back.

  Rename the tracking file from `.yopem-ui.json` to `ui.json`. Existing users
  should rename their tracking file before running `add` or `update` to retain
  installed-file hashes and shared import prefixes.

  feat(cli): support secure registry overrides and request deadlines (`b7e0bab`)

  Default to `https://ui.yopem.com/r`. Add `--registry <URL>` to `init`, `add`,
  and `update`, plus programmatic `registryUrl` and `requestTimeoutMs` options.
  Overrides apply only to the current command. Require HTTPS except for local
  HTTP development; reject credentials, query strings, and fragments. Bound
  connection and JSON body reads to 30 seconds by default, with actionable
  network, timeout, HTTP, and malformed JSON errors before installation changes.

  feat(cli): add help and version discovery commands (`4589908`)

  Support `--help`/`-h`, `--version`/`-v`, and usage output when no arguments
  are provided. Discovery commands work without a project and exit successfully;
  invalid arguments exit with status 1. Read the version from CLI package
  metadata rather than duplicating it in source.

  feat(cli): preview add and update without writes (`03b53bc`)

  Add `--dry-run` and programmatic `dryRun` support for `add` and `update`.
  Preview file writes, skips, all local conflicts, forced overwrites, and
  runtime and development dependency requests using the same installation
  preflight. Registry validation still runs, but previews create no files or
  directories, change no tracking or configuration, and never invoke a package
  manager. Reject dry runs for `init` before changes. Verify packed help/version
  and mutation-free previews alongside production build workflows.

## 0.0.2

### Patch Changes

- [`723ba50`](https://github.com/yopem/ui/commit/723ba502fa98e8a47e9ee7b9bd9f710c3c0e896c)
  Thanks [@karyanayandi](https://github.com/karyanayandi)! - Prepare CLI and
  Oxlint plugin for automated npm releases.
