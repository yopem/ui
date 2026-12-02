---
name: yopem-ui-oxlint
description: >-
  Configure @yopem-ui/oxlint-plugin and repair Yopem UI lint diagnostics. Use
  for Oxlint plugin registration, recommended rules, copied-component overrides,
  custom import paths, no-restyle policies, static StyleX, semantic color
  tokens, layout primitives with Base UI or Ark UI React, unused styles, and
  optional atoms policies.
---

# Yopem UI Oxlint plugin

## Inspect the existing policy

Read the project's Oxlint configuration, package scripts, installed component
paths, and plugin version. Preserve unrelated rules and explicit settings. Check
the installed plugin before using options from newer documentation.

Read `provider` in the `ui.json` for the package that owns the copied source. A
missing value selects `base-ui`. The `ark-ui` value selects Ark UI React. Use
the same lint rules for both React providers. Check the copied component props
before you apply a lint recommendation.

If `provider` is `ark-ui-svelte`, do not assume the React lint rules apply to
`.svelte` source. Check the installed tool support before you add rules.

The plugin namespace is `yopem-ui`. Registration alone enables no rules. The
recommended preset contains four error rules:

- `yopem-ui/prefer-layout-primitives`
- `yopem-ui/no-restyle`
- `yopem-ui/enforce-styling-methods`
- `yopem-ui/static-stylex`

CLI init also enables `no-raw-stylex-colors`. The preset does not include it.
`no-unused-stylex-styles` and `atoms` remain optional. There is no exported
strict preset. Do not invent one.

## Install and register

Prefer existing CLI setup when initializing an app. Use the `yopem-ui-cli` skill
for that workflow. For manual setup, choose the project's package manager:

```sh
bun add -D oxlint @yopem-ui/oxlint-plugin
npm install -D oxlint @yopem-ui/oxlint-plugin
pnpm add -D oxlint @yopem-ui/oxlint-plugin
yarn add -D oxlint @yopem-ui/oxlint-plugin
```

Merge this example into `.oxlintrc.json`. It matches the five-rule CLI default,
not only the four-rule preset:

```json
{
  "jsPlugins": [{ "name": "yopem-ui", "specifier": "@yopem-ui/oxlint-plugin" }],
  "rules": {
    "yopem-ui/prefer-layout-primitives": "error",
    "yopem-ui/no-restyle": "error",
    "yopem-ui/enforce-styling-methods": "error",
    "yopem-ui/static-stylex": "error",
    "yopem-ui/no-raw-stylex-colors": "error"
  },
  "overrides": [
    {
      "files": ["src/components/ui/**/*.{tsx,jsx}"],
      "rules": {
        "yopem-ui/prefer-layout-primitives": "off",
        "yopem-ui/no-restyle": "off",
        "yopem-ui/enforce-styling-methods": "off",
        "yopem-ui/static-stylex": "off",
        "yopem-ui/no-raw-stylex-colors": "off"
      }
    }
  ]
}
```

Adjust the override to the actual copied-source directory. Keep checks enabled
for application code. Do not replace an existing configuration with this
example. For JavaScript configuration, the plugin exposes
`configs.recommended.rules` and named `recommendedRules`; plugin registration is
still required.

## Check rule coverage

Enable JavaScript plugin rules in the configuration. Check the selected source
files, rule modes, and file overrides before you report results. Use an explicit
configuration path when the project needs one. An empty log does not prove that
the required rules checked the required files.

Do not enable conflicting atoms modes together. Use `disallow` for a project
that prohibits atoms. Use `enforce` only when the project has an atoms compiler.

## Repair diagnostics

| Rule                       | Repair                                                                                                   |
| -------------------------- | -------------------------------------------------------------------------------------------------------- |
| `prefer-layout-primitives` | Use the named layout or typography primitive. Preserve semantics, props, events, and refs.               |
| `no-restyle`               | Prefer `variant` and `size`. Keep overrides within the project's allowed properties.                     |
| `enforce-styling-methods`  | Pass StyleX through `xstyle` on recognized components. Keep native/framework styles on `stylex.props`.   |
| `static-stylex`            | Use literal object shapes. Remove spreads and unsupported computed keys from checked StyleX definitions. |
| `no-raw-stylex-colors`     | Replace reported literal colors with semantic token references.                                          |
| `no-unused-stylex-styles`  | Remove unused top-level style keys after checking their references and value side effects.               |
| `atoms`                    | Follow the configured atoms mode. Verify compiler setup before enforcing atoms.                          |

These rules do not provide automatic fixes. Do not rely on `--fix` to perform
these repairs. Fix the source contract instead of weakening checks.

### Layout and semantic elements

Use Box for sections and figures, List for lists, and ListItem for list items.
Use Strong for importance and Figcaption for figure captions. Use Text for
paragraphs, Heading for headings, and Pre for generic preformatted content.
Preserve native props and refs. Codeblock adds a wrapper and toolbar; it cannot
replace every native pre ref.

The rule checks supported native tags regardless of styling or props. With Base
UI, use `render`, for example `<Box render={<section />} />`. With Ark UI, use
`asChild` on a part that supports it, for example
`<Box asChild><section /></Box>`. Pass one element child. The rule permits the
host element but checks its contents. It also checks native tags when `asChild`
is false or the slot has multiple children.

Native controls, tables, SVG, metadata, anchors, `strong`, and inline `code` are
not default replacement targets. Component guidance also recommends List,
ListItem, Strong, and Figcaption. These recommendations do not expand the rule's
supported native tags.

Use narrow file overrides for primitive implementations or non-DOM JSX
renderers. A filename or `data-slot` does not create an automatic exemption. Do
not globally turn off the rule to avoid migrating one file.

### Styling methods and source paths

The default method policy permits `xstyle` and `className`. It rejects `css`,
authored React `style`, and direct StyleX-prop spreading on recognized
components. A stricter project can reject `className` through
`methods.className: false`. Keep component support for consumer `className` even
when app usage is restricted.

`no-restyle` and `enforce-styling-methods` recognize imported components from
these default source prefixes:

```json
[
  "@/components/blocks/",
  "@/components/ui/",
  "@registry/components/blocks/",
  "@registry/components/ui/",
  "@registry/providers/base-ui/components/ui/",
  "@registry/providers/ark-ui/components/ui/",
  "@yopem-ui/ui"
]
```

The last entry is a detection pattern, not a component package to install.
Copied Ark and Base UI components use the same consumer paths and styling
policies. Direct imports from `@ark-ui/react` and its subpaths are not Yopem
components. Use `stylex.props` for these upstream components, not Yopem's
`xstyle` prop.

Default detection includes AspectRatio, Container, List, ListItem, Strong,
Figcaption, Pre, and StyleX block parts. Default detection does not include
registry Link.

For custom aliases or shared packages, set `componentSources` on both rules. The
option replaces defaults. Include every source prefix the project uses. The
`styleComponents` option also replaces its default name list.

For example, merge this option into each rule's existing options:

```json
{
  "componentSources": ["@/components/ui/", "@acme/ui/components/ui/"]
}
```

### Property policy

`no-restyle` defaults to `allow: ["layout"]`. Its layout category matches
`margin`, `inlineSize`, `blockSize`, `width`, and `height` prefixes. It does not
automatically permit `display`, `alignItems`, padding, or gap. Use the
appropriate layout primitive before adding another override.

Allow and deny entries accept exact properties, wildcard patterns, or
categories. Matching deny entries win. An empty allow list rejects all checked
properties. Component contracts use regex `pattern` values; the last matching
contract wins. Unspecified contract fields inherit the global policy.

`no-restyle` checks local styles through arrays, conditional expressions,
logical results, and static string bracket access. It checks both sides of `||`
and `??`. The left side of `&&` is a guard, not a style.

It checks `controlXstyle` on Input, Textarea, and AutocompleteInput, plus
`surfaceXstyle` on SheetPopup. These slots inherit the component policy. Use a
contract pattern such as `^Input\.controlXstyle$` for a separate slot policy.
Escape the backslash in JSON. Put specific slot contracts after broad component
patterns. Slot fields not set keep the component policy values. A slot contract
does not change the primary `xstyle` policy.

Do not assume imported style contents, arbitrary prop spreads, or dynamic member
access receive the same checks as explicit local `xstyle`. A passing lint run
does not prove every override follows policy.

Preserve the intended design and behavior when you repair diagnostics. Compare
each override with component props and defaults. Remove redundant overrides only
when the rendered result stays the same.

A contract mismatch does not prove that the design is wrong. If the default
policy rejects required customization, report the mismatch before you edit.
Propose a narrow contract or a supported composition. Confirm visual changes
before a broad migration. Do not delete styles or change visual test
expectations only to get a clean lint result.

Do not move forbidden styles into imported values, helpers, or `render` props to
avoid a diagnostic.

### Static styles, colors, and unused keys

`static-stylex` permits supported imported StyleX `when` condition keys. It is
not a replacement for the StyleX compiler. Keep theme value spreads in the token
module and use a narrow boundary override when required.

`no-raw-stylex-colors` checks selected color properties and literal formats. It
is not a complete CSS color parser. Use semantic tokens even for values the rule
does not report, including colors inside shadows or gradients.

Enable unused-style checks separately when needed:

```json
{
  "yopem-ui/no-unused-stylex-styles": "warn"
}
```

The unused-style rule is conservative around exported objects, escaping values,
and dynamic access. A passing result does not prove every style reaches the DOM.

### Atoms are optional

Do not install an atoms compiler for ordinary Yopem UI usage. The default
`atoms` mode is `allow`. `disallow` rejects imports from the configured source.
Use `enforce` only when the project already has a compatible atoms workflow.

Install the atoms package and configure StyleX compilation before enforcement.
Set `source` when atoms come from a custom wrapper. Enforcement checks atoms
references, not the validity of every resolved atom. Do not put atoms inside
`stylex.create`.

## Validate repairs

Use the project's existing lint script when available. Otherwise, choose one
installed-binary command:

```sh
bunx oxlint .
npm exec -- oxlint .
pnpm exec oxlint .
yarn exec oxlint .
```

Run the same failing check after repair. Run the project's format, typecheck,
and build commands for source changes. Exercise affected UI behavior with
pointer and keyboard input. A lint result does not establish accessibility or
runtime correctness. Report remaining diagnostics and skipped checks.

See the [lint guide](https://ui.yopem.com/docs/lint.md) for all rule options.
Use the `yopem-ui` skill for component and StyleX composition.
