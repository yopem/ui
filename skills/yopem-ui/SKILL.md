---
name: yopem-ui
description: >-
  Build React and native Ark UI Svelte interfaces with Yopem UI source-owned
  components. Use for component composition, forms, dialogs, selection controls,
  responsive layout, spacing, typography, headings, text, code blocks, themes,
  or component accessibility. Applies to projects with ui.json or imports from
  copied Yopem UI source.
---

# Yopem UI

## Native Ark UI Svelte

Check `ui.json`. If `provider` is `ark-ui-svelte`, read the installed Svelte
source. Use named exports from `components/ui/<name>/index.ts`. Use the props,
events, and composition in the installed `.svelte` files. Do not use React
examples or APIs as substitutes.

`CardContent`, `ButtonGroup` parts, `RadioGroupItem`, and `DropdownMenu` parts
use the same Svelte parts as their canonical names. `PopoverContent`,
`HoverCardContent`, `SelectContent`, and `TooltipContent` use their native popup
parts. Keep the Svelte props and snippets when you use these names. Use
`SidebarMobileContent` inside an Ark Dialog positioner. Give it an accessible
name.

Call `useAutocompleteFilter` or `useComboboxFilter` in a component script. Call
the returned accessor to read the locale-aware filter methods. Primitive
namespace exports contain Ark Svelte parts. Use `Ark` from `@ark-ui/svelte` for
unstyled HTML tags. Use named `Toolbar` parts when you need built-in focus
management.

Use the `class` prop, `data-slot` selectors, and CSS custom properties to change
styles. Do not import React StyleX helper exports. Use the native `variant`,
`size`, or `orientation` prop when the part supplies it. For a component without
a named prop type, use Svelte's `ComponentProps`.

For SvelteKit or Astro with Svelte, find the matching guide in the
[documentation index](https://ui.yopem.com/llms.txt). If the index has no Svelte
section, do not assume published support. In Astro, hydrate interactive Svelte
examples with a client directive.

The remaining component examples in this skill apply to React.

## Blocks

Install login, signup, and sidebar blocks by their numbered registry names. The
CLI puts blocks in the `blocks` directory under the configured components
directory. Connect authentication forms to your authentication service before
use. Authentication blocks with social buttons install
components/icons/social.tsx. Reuse AppleIcon, FacebookIcon, GitHubIcon, and
GoogleIcon from this file. Give icon-only buttons an accessible name. Sidebar
blocks share the installed sidebar-workspace.tsx file. Sidebar10 and Sidebar13
open their panels by default. Set defaultOpen to false to start with the panel
closed.

Use `header-01` through `header-10` for responsive site navigation. Replace the
example links with your site destinations. Keep accessible names and keyboard
operation for desktop and mobile navigation controls.

Use `footer-01` through `footer-10` for site footers. Replace the example links
with your site destinations. Give icon-only links an accessible name.

Use numbered pricing, profile, onboarding, feed, and blog-post blocks for page
sections. Each family has five layouts, from `01` through `05`. For example,
install `pricing-01` for pricing or `blog-post-05` for an article.

Use account, notification, security, billing, and team blocks for settings. Use
member, customer, project, file, and integration blocks for directories. Each
family has five layouts. Connect actions to your application before use.

## Primitive provider

Read `provider` in the `ui.json` for the package that owns the copied source. A
missing value selects `base-ui`. The `ark-ui` value selects Ark UI React. Check
the copied source for part names, props, and callbacks. Do not import Base UI
primitives into an Ark UI installation.

The `render` examples below apply to Base UI. Do not pass `render` to Ark
components. For Ark composition, pass `asChild` and one child element to a part
that supports it:

```tsx
<DialogTrigger asChild>
  <Button variant="outline">Open details</Button>
</DialogTrigger>
```

The trigger props and ref go to the button. A custom child must forward both to
its host.

## Read the project first

1. Read the project's agent instructions, `package.json`, and `ui.json` when
   present.
2. Find the installed component source, token file, and root stylesheet.
3. Read the required component's exports, props, and usage example before
   editing.
4. Check the Oxlint configuration before choosing style overrides.

Yopem UI copies source into the project. It does not provide a component npm
package. Do not install `@yopem-ui/ui` or substitute other component APIs.

The examples use the default `@/` alias. Shared workspaces use their UI package
name instead. Follow the project's installed import paths.

Use `yopem-ui-cli` for setup and source updates with Bun, npm, pnpm, or Yarn 2
and later. Use `yopem-ui-oxlint` for rule setup and diagnostic repairs.

## Find the correct API

Use installed source as the version-specific API reference. Read only the
required component documentation:

- [Documentation index](https://ui.yopem.com/llms.txt)
- Base UI: [component index](https://ui.yopem.com/components.md),
  [Button documentation](https://ui.yopem.com/components/button.md),
  [Button API JSON](https://ui.yopem.com/r/docs/button.json),
  [registry inventory](https://ui.yopem.com/r/registry.json).
- Ark UI: [component index](https://ui.yopem.com/components/ark-ui.md),
  [Button documentation](https://ui.yopem.com/components/ark-ui/button.md),
  [Button API JSON](https://ui.yopem.com/r/ark-ui/docs/button.json),
  [registry inventory](https://ui.yopem.com/r/ark-ui/registry.json).

Replace `button` with the required item name. Install each component before
importing it; init installs only base files. Import from the copied file, such
as `@/components/ui/button`. Do not infer props from another UI library.

## Prefer components before custom styles

Use existing UI, layout, and typography components before writing custom StyleX.
Check their documented props, variants, sizes, and composition options first.

Use HStack for centered rows, Text for paragraphs, and Button variants for
actions. Do not recreate their defaults with custom styles on generic elements.

Use custom StyleX only when no existing component or supported composition meets
the requirement. Keep the closest matching component. Customize only the missing
part through `xstyle`. Preserve its semantics, behavior, and style contracts.

## Choose components by task

These are registry item names, not a promise that every file exports a root with
the same spelling. Read the required item's exports and compound parts.

| Task                                          | Items                                                                              |
| --------------------------------------------- | ---------------------------------------------------------------------------------- |
| Actions, copying, and grouped commands        | `button`, `clipboard`, `toggle`, `toggle-group`, `toolbar`                         |
| Text entry and form structure                 | `input`, `textarea`, `input-group`, `label`, `field`, `fieldset`, `form`           |
| File selection                                | `file-upload`                                                                      |
| Independent choices and settings              | `checkbox`, `checkbox-group`, `switch`                                             |
| One option or popup selection                 | `radio-group`, `native-select`, `select`                                           |
| Searchable values or text suggestions         | `combobox`, `autocomplete`                                                         |
| Quantities, ratings, codes, and dates         | `number-field`, `slider`, `rating`, `otp-field`, `calendar`                        |
| Modal tasks and critical confirmations        | `dialog`, `alert-dialog`                                                           |
| Edge panels and swipe gestures                | `sheet`, `drawer`                                                                  |
| Anchored content and descriptions             | `popover`, `tooltip`, `preview-card`                                               |
| Action menus                                  | `menu`, `context-menu`                                                             |
| Content disclosure and views                  | `accordion`, `collapsible`, `tabs`                                                 |
| Navigation and process steps                  | `breadcrumb`, `pagination`, `sidebar`, `steps`, `link`                             |
| Search and command selection                  | `command`                                                                          |
| Status, loading, completion, and measurements | `alert`, `toast`, `empty`, `spinner`, `skeleton`, `progress`, `meter`, `checkmark` |
| Identity, metadata, and data                  | `avatar`, `badge`, `chart`, `stat`, `table`, `kbd`                                 |
| Conversation messages                         | `message`, `avatar`, `card`                                                        |
| Content and control structure                 | `card`, `frame`, `group`, `separator`, `scroll-area`                               |
| Media proportions, lists, and captions        | `aspect-ratio`, `list`, `figcaption`                                               |
| Semantic importance                           | `strong`                                                                           |
| Moving content                                | `marquee`                                                                          |

Use Card with CardHeader, CardPanel, and CardFooter for card content. Set
`bordered={false}` to remove the Card border. CardFrame adds an outer frame.

Use framework links for application navigation. Native anchors remain valid.
`variant="link"` changes Button appearance, not its element or navigation
behavior.

Install the `chart` item for data charts. Use `ChartContainer` with `Chart`.
Pass a TanStack Charts definition and an `ariaLabel`. Build native marks with
`@tanstack/charts`. Match native color ranges to config colors. Config does not
change marks. Pass the native context from `renderTooltipBody` to
`ChartTooltipContent`. Use `ChartLegendContent` for series labels and
indicators. Use `defaultIndex` only for initial tooltip focus. Keep persistent
selection in caller state. Compose a Table or CSV export for underlying values.
Use `--chart-1` through `--chart-5` for colors. Keep series labels available
without color. Keep the colorful blue, cyan, indigo, teal, and violet palette
with neutral surfaces. Keep series colors identical in both themes. The palette
starts with blue `#2563eb`. Keep chart SVG focus indicators on `--ring`. Use
`--chart-1-foreground` through `--chart-5-foreground` for text inside matching
filled marks. See the
[Chart documentation](https://ui.yopem.com/components/chart.md).

Install the `message` item for conversation rows. Import `Message`,
`MessageGroup`, `MessageAvatar`, `MessageContent`, `MessageHeader`, and
`MessageFooter` from `@/components/ui/message`. Message defaults to logical
`align="start"`; use `align="end"` for the other side. Put the header and footer
inside MessageContent. MessageAvatar is an optional wrapper for Avatar. Use an
empty MessageAvatar wrapper to align grouped rows without an avatar. Compose a
surface with Box or Card when needed; Message has no built-in bubble. All slots
accept `xstyle`, `className`, and native div props. Keep accessible names for
avatars and controls. Announce progress with a status when needed. See the
[Message documentation](https://ui.yopem.com/components/message.md).

Use `Progress` for task completion and `Meter` for bounded measurements. `Table`
does not supply sorting or data loading. Set `rowBorders` for body row dividers;
the default is false. `Pagination` does not calculate page ranges. `Kbd`
displays shortcuts; it does not register keyboard handlers.

Use `SidebarProvider` around Sidebar parts. Use `ToastProvider` and
`toastManager` for toast notifications. Do not invent a `Toast` root. Install
`menu`, not a separate dropdown-menu item. Compose date pickers from `calendar`
and a suitable popup; there is no separate date-picker item.

### Buttons and controls

Button variants are `default`, `secondary`, `outline`, `ghost`, `link`,
`destructive`, and `destructive-outline`. Text sizes are `xs`, `sm`, `default`,
`lg`, and `xl`. Icon sizes are `icon-xs`, `icon-sm`, `icon`, `icon-lg`, and
`icon-xl`.

Use a normal size for text with an icon. Use an icon size for icon-only buttons.
Give icon-only buttons an accessible name. Hide decorative icons from assistive
technology. Set Lucide dimensions explicitly; Button does not size arbitrary
SVGs.

An uncomposed Button defaults to `type="button"`. Set the type on a composed
native button. Use `type="submit"` for submission. `loading` shows a spinner,
keeps the children, and disables native interaction. Retain meaningful action
text.

A rendered anchor does not support native button `disabled`. Prevent its
navigation when disabled. Keep coarse-pointer targets at least 44px. Do not clip
the extended targets.

### Forms and validation

Compose `Form`, `Field`, `FieldLabel`, a control, and optional description/error
parts. Do not wrap Input in another `FieldControl`. Use `Fieldset` with
`FieldsetLegend` for related controls. Keep individual labels. A standalone
`Label` needs matching `htmlFor` and control `id` values.

Input visual sizes are `sm`, `default`, and `lg`. Numeric `size` controls native
input width. Use `rows` for Textarea height. `controlXstyle` targets the outer
Input/Textarea wrapper; `xstyle` targets the native control. AutocompleteInput
also accepts `controlXstyle` for its outer Input wrapper. NumberField is compact
by default. Set `fullWidth` to fill its parent.

This example delegates the accepted value to the caller. Validate submitted data
on the server too. Use `Form errors` for server errors keyed by field name.

```tsx
"use client"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Form } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Stack } from "@/components/ui/stack"

export function EmailForm({ onSubmit }: { onSubmit: (email: string) => void }) {
  return (
    <Form
      onSubmit={(event) => {
        event.preventDefault()
        const email = new FormData(event.currentTarget).get("email")
        if (typeof email === "string") onSubmit(email)
      }}
    >
      <Stack>
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input name="email" type="email" autoComplete="email" required />
          <FieldDescription>Use your account email.</FieldDescription>
          <FieldError>Enter a valid email.</FieldError>
        </Field>
        <Button type="submit">Continue</Button>
      </Stack>
    </Form>
  )
}
```

### File selection

Use FileUpload to select files, not to send them. Multiple selection appends;
single selection replaces. Invalid batches keep the previous selection. Use
`value` and `onValueChange` for controlled state. Append selected files to
FormData manually; FileUpload does not submit a named form control. Validate
files on the server.

### Selection state

Controlled callbacks must update the supplied state. `default*` props set only
initial state. Selection and popup `open` state are separate.

These selection contracts apply to Base UI. For Ark UI, use the installed
component's parts and callback detail objects. For example, Ark Checkbox passes
one details object to `onCheckedChange`. Read its `checked` property.

| Component        | State contract                                                                       |
| ---------------- | ------------------------------------------------------------------------------------ |
| Checkbox, Switch | Boolean `checked` and `onCheckedChange`; initial `defaultChecked`.                   |
| CheckboxGroup    | Array `value` and `onValueChange`; each Checkbox needs a distinct `value`.           |
| RadioGroup       | One `value` and `onValueChange`; use `Radio` for each option.                        |
| Toggle           | Boolean `pressed` and `onPressedChange`, not checkbox form data.                     |
| ToggleGroup      | Array `value`, even for single selection. Use `multiple`, not `type="multiple"`.     |
| Select, Combobox | Selected `value` and `onValueChange`; `multiple` changes the value to an array.      |
| Autocomplete     | `value` and `onValueChange` describe input text, not a selected option.              |
| Combobox search  | Separate `inputValue` and `onInputValueChange` from the selected value.              |
| NativeSelect     | Native `value` and `onChange`; handle selected options for multiple selection.       |
| Rating, Slider   | Numeric `value` and `onValueChange`; Slider also accepts arrays for multiple thumbs. |
| Calendar         | `selected` and `onSelect`; match the `single`, `multiple`, or `range` mode.          |

Use `SelectTrigger` with `SelectValue`, and `SelectPopup` with `SelectItem`.
`SelectButton` supplies styling, not popup trigger behavior. Read the installed
Combobox/Autocomplete item-rendering contract before building a searchable
control. For object values, check label, submitted-value, and equality
callbacks.

### Dialog composition

Compose triggers and close controls with `render` for Base UI. Use `asChild`
with one button child for Ark UI. Do not nest buttons. `DialogPopup` includes
its portal, backdrop, viewport, and default close button. Do not add another
portal or backdrop around it.

Use `DialogPanel` for scrollable body content. Keep focus management, Escape
handling, dismissal, and focus return. Give dialogs an accessible title and an
appropriate description. `frameTitle` supplies a visual caption, not the
accessible title. Dialog, AlertDialog, Sheet, Drawer, and Command popups accept
it. AlertDialog shows its close button by default. It cancels, not confirms.
Drawer hides its close button by default. Its frame, content, and footer share
the sidebar surface. CommandDialogPopup includes the Dialog close button. Use
`SheetPopup.surfaceXstyle` to style its inner surface. Mobile Sidebar uses this
slot for one flat surface.

```tsx
"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export function MaintenanceNotice() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Read notice
      </DialogTrigger>
      <DialogPopup>
        <DialogHeader>
          <DialogTitle>Scheduled maintenance</DialogTitle>
          <DialogDescription>
            Service will pause tonight at midnight.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button />}>Understood</DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  )
}
```

`DialogContent` remains an alias for `DialogPopup`. Do not assume every overlay
uses that alias pattern: `DrawerContent` is not `DrawerPopup`.

## Build layouts with primitives

All layout primitives accept native attributes, events, refs, `className`, and
`xstyle`. Compose Box and List with Base UI `render` or Ark UI `asChild`. Other
layout primitives render fixed div elements. There are no `gap`, `direction`,
`align`, `columns`, or `as` props. Choose the closest layout primitive first.
Use StyleX through `xstyle` only for layout requirements that its defaults and
supported composition cannot meet.

| Primitive      | Default and purpose                                                                                                     |
| -------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Box            | Generic div. Compose it with sections, landmarks, figures, or inline spans.                                             |
| Flex           | Flex row; no gap or wrapping. Use for custom alignment and direction.                                                   |
| Stack          | Flex column; children stretch; gap four spacing units.                                                                  |
| VStack         | Flex column; children center across the column; gap four spacing units.                                                 |
| HStack         | Flex row; children center across the row; gap four spacing units; no wrapping.                                          |
| Grid           | CSS grid; no explicit columns or gap. Set tracks through `xstyle`.                                                      |
| Center         | Flex layout centered on both axes; no gap.                                                                              |
| Container      | Full width, centered, maximum `90rem`, inline padding four spacing units. `fluid` removes the maximum, not the padding. |
| AbsoluteCenter | Absolute placement in a positioned parent. `axis` accepts `both` (default), `horizontal`, or `vertical`.                |
| Bleed          | Negative inline margins of four spacing units. Cancels matching parent inline padding, not block padding.               |
| Float          | Absolute corner/edge placement in a positioned parent. Default `placement="top-end"`; z-index 1.                        |
| Wrap           | Flex row with wrapping, centered cross-axis alignment, and a two-unit gap.                                              |

AspectRatio renders a div with CSS `aspectRatio`. Its optional numeric `ratio`
defaults to `16 / 9`. Nonpositive and nonfinite values use the default. It does
not clip or automatically size children. Set child dimensions through their own
attributes or styles when needed.

Import List and ListItem from `@/components/ui/list`. List renders ul by
default. Use `List render={<ol start={3} reversed />}` for ordered lists with
Base UI. For Ark UI, use `List asChild` with one `ol` child. Put native `start`
and `reversed` attributes on `ol`. ListItem renders li. Neither component has an
`ordered` or `as` prop.

Float placements combine `top`, `middle`, or `bottom` with `start`, `center`, or
`end`, such as `bottom-start`. Start/end follow text direction. Float does not
move badges halfway outside the parent automatically.

AbsoluteCenter and Float reserve no space in normal flow. Give the containing
parent suitable positioning and size. Single-axis AbsoluteCenter placement
leaves the other axis unspecified.

Preserve semantic HTML with Box around fixed layout elements. Put labels,
landmark attributes, and tag-specific refs on the correct rendered element. Keep
native controls, tables, metadata, SVG, custom elements, and inline `code` where
no equivalent applies. Do not wrap primitive internals recursively.

### Spacing and responsive layout

The spacing unit is `tokens["--spacing"]`, default `0.25rem`. Common multipliers
are 1 = 4px, 2 = 8px, 4 = 16px, 6 = 24px, and 8 = 32px at default settings. Use
`calc()` with the token, not copied pixel literals.

Use property-level StyleX conditions when responsive requirements need custom
styles. Primitives do not have breakpoint props. Keep DOM order meaningful when
columns change. Grid has no column prop; this example customizes only tracks and
gap on the existing primitive.

The example needs a project-approved Grid contract permitting `gap` and
`gridTemplateColumns`. The default `no-restyle` layout category does not include
these properties. Preserve existing restrictions; do not disable the rule.

Merge this contract into the existing rule options only when the project's
layout policy permits it. Retain existing contracts and deny entries.

```json
{
  "rules": {
    "yopem-ui/no-restyle": [
      "error",
      {
        "contracts": [
          {
            "pattern": "^Grid$",
            "allow": ["layout", "gap", "gridTemplateColumns"]
          }
        ]
      }
    ]
  }
}
```

```tsx
import * as stylex from "@stylexjs/stylex"

import { Box } from "@/components/ui/box"
import { Container } from "@/components/ui/container"
import { Grid } from "@/components/ui/grid"
import { Heading } from "@/components/ui/heading"
import { Stack } from "@/components/ui/stack"
import { Text } from "@/components/ui/text"
import { tokens } from "@/styles/tokens.stylex"

const styles = stylex.create({
  columns: {
    gap: `calc(${tokens["--spacing"]} * 6)`,
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      "@media (min-width: 48rem)": "repeat(2, minmax(0, 1fr))",
    },
  },
})

export function ProjectsPage() {
  return (
    <Box render={<main />}>
      <Container>
        <Stack>
          <Heading render={<h1 />}>Projects</Heading>
          <Grid xstyle={styles.columns}>
            <Box render={<section aria-labelledby="active-title" />}>
              <Heading id="active-title">Active</Heading>
              <Text>Current projects appear here.</Text>
            </Box>
            <Box render={<section aria-labelledby="archived-title" />}>
              <Heading id="archived-title">Archived</Heading>
              <Text>Completed projects appear here.</Text>
            </Box>
          </Grid>
        </Stack>
      </Container>
    </Box>
  )
}
```

## Set typography with semantic components

Typography uses Geist Sans for body text and headings, and Geist Mono for code.
Load both fonts in the application; font tokens do not download fonts.

These components accept native attributes, refs, `className`, and `xstyle`.
Compose Heading with Base UI `render` or Ark UI `asChild`. Heading size follows
its native heading level. Do not invent `size`, `weight`, `level`, or `as`
props.

| Component  | Semantics and defaults                                                                                                          |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Text       | Fixed paragraph; `1rem`, line height `1.5`, weight 400, zero margin.                                                            |
| Heading    | h2 by default; line height `1.25`, weight 400, zero margin. Compose it with h1 through h6.                                      |
| Blockquote | Block quotation; italic, muted foreground, line height `1.65`, inline-start border. Native `cite` does not display attribution. |
| Em         | Inline semantic stress with italic text; inherits font size, weight, and line height.                                           |
| Strong     | Semantic strong; weight 600; inherits surrounding font family, size, line height, and color.                                    |
| Figcaption | Semantic figcaption; muted text, `0.875rem` font size, line height `1.5`.                                                       |
| Mark       | Inline marked text; accent surface/foreground pair and small radius.                                                            |
| Highlight  | Inline span; required string `query`; wraps matching text with Mark.                                                            |
| Prose      | Div with maximum width `68ch` and line height `1.7`; no automatic descendant styling or content spacing.                        |
| Pre        | Native pre with mono text, preserved whitespace, and horizontal scrolling. No toolbar or copy button.                           |
| Codeblock  | Div with copy toolbar and internal pre/code; mono text `0.875rem`, preserved whitespace, horizontal scrolling.                  |

| Heading level | Default font size |
| ------------- | ----------------- |
| h1            | `2.25rem`         |
| h2            | `1.5rem`          |
| h3            | `1.25rem`         |
| h4            | `1.125rem`        |
| h5            | `1rem`            |
| h6            | `0.875rem`        |

Choose heading levels from document structure, not visual size. A Text paragraph
must not contain headings, other paragraphs, layout containers, or Codeblock.
Keep block content inside Prose or layout primitives. Use Strong for semantic
importance. Native inline `code` remains valid. Text inside Prose keeps its own
typography defaults.

Place Figcaption inside a figure with its associated content. Compose Box with
`render={<figure />}` for Base UI or one `figure` child with Ark UI `asChild`.
There is no Figure primitive. Strong and Figcaption accept native attributes,
refs, `className`, and `xstyle`. They do not support `render` or `asChild`.

Highlight matches literal substrings without case sensitivity, including within
supplied child elements. It does not split the query into terms or match across
separate text nodes. Empty queries leave the content readable without marks. Its
`xstyle` targets the outer span, not generated Mark elements.

Pass source children to Codeblock for the automatic toolbar, copy button, and
content. For a custom layout, compose CodeblockHeader, CodeblockTitle,
CodeblockActions, CodeblockCopyButton, CodeblockContent, CodeblockLine, and
CodeblockFooter. Actions float at the root and stay inline in the header. Pass
the original source string to CodeblockCopyButton as `value`. Content accepts
`wrap`, `lineNumbers`, `startLine`, and native pre props. Keep custom wrap
action state in the application. Line accepts highlighted React nodes and
`default`, `added`, `removed`, or `highlighted` variants. Codeblock has
`default` and `sm` sizes and `default` and `destructive` variants. Install the
separate `use-highlighted-code` hook for syntax highlighting. Pass source and
language to `useHighlightedCode`. Render each returned node inside
CodeblockLine. Unknown languages return plain text. All parts accept `xstyle`,
`className`, refs, and native props. The root ref, events, and `xstyle` target
the outer div. Use Pre for generic preformatted content. Native attributes,
events, refs, `className`, and `xstyle` target its pre element.

```tsx
"use client"

import { Blockquote } from "@/components/ui/blockquote"
import { Codeblock } from "@/components/ui/codeblock"
import { Em } from "@/components/ui/em"
import { Heading } from "@/components/ui/heading"
import { Highlight } from "@/components/ui/highlight"
import { Mark } from "@/components/ui/mark"
import { Prose } from "@/components/ui/prose"
import { Stack } from "@/components/ui/stack"
import { Text } from "@/components/ui/text"

export function ContentGuide() {
  return (
    <Prose>
      <Stack>
        <Heading render={<h1 />}>Content guide</Heading>
        <Text>
          Use <Em>clear instructions</Em>. Mark <Mark>required steps</Mark>.
        </Text>
        <Heading>Search results</Heading>
        <Text>
          <Highlight query="read">
            Read the guide before reading examples.
          </Highlight>
        </Text>
        <Blockquote cite="https://www.w3.org/WAI/">
          The power of the Web is in its universality.
        </Blockquote>
        <Text>— Tim Berners-Lee</Text>
        <Heading>TypeScript example</Heading>
        <Codeblock>{'const greeting = "Hello, Ada!"'}</Codeblock>
      </Stack>
    </Prose>
  )
}
```

## Use StyleX for unmet requirements

Confirm that no existing UI, layout, or typography component, prop, or
composition fits before adding styles. Define only the missing styles with
`stylex.create`. Pass component styles through `xstyle`. Later entries override
earlier entries. Components merge consumer styles after defaults and variants.

- Use `stylex.props` on native or framework elements, not on Yopem components.
- Keep `className` support for external CSS integration. Do not add utility
  classes, Tailwind, `cva`, authored JSX `style` props, or embedded style
  blocks.
- Prefer logical properties such as `marginInline` and `inlineSize`.
- Use semantic tokens for colors, spacing, typography, and radius.
- Use `--radius` (12px) for standard controls and surfaces. Use `--radius-sm`
  (8px) for compact details. Other radius tokens are explicit overrides. Use
  xstyle to change corners. Use controlXstyle for Input and Textarea wrappers.
  Keep functional circles and compact indicators intact.
- Use neutral inverse primary actions. Keep links and hover surfaces neutral,
  including on hover. Keep accent and sidebar-accent pairs neutral. Use the blue
  accent-solid pair for checked and selected indicators, `--ring` for focus,
  info tokens for status, and sidebar-primary for occasional actions.
- Use `--overlay-shell` for the outer Dialog, AlertDialog, Sheet, and Drawer
  frame. Use the card pair for the inner surface and footer. Use the popover
  pair for floating menus, Popover, Select, and Toast. Use
  `--control-background` for field surfaces and `--overlay-backdrop` for
  backdrops.
- Input, InputGroup, and Card have borders by default. Set `bordered={false}` to
  remove them. Field and Fieldset are borderless by default. Set `bordered` to
  add a border and padding to the wrapper only.
- Use shadow tokens for subtle depth.
- Keep StyleX object shapes static. Do not add spreads or computed keys except
  supported StyleX `when` conditions.
- Style owned slots explicitly. Do not add broad SVG or descendant selectors.
- Use Lucide icons unless existing code requires another supported icon set.

The default `no-restyle` policy permits only its narrow layout category. Prefer
`variant` and `size` props before changing a component's appearance. Typography
and structural overrides must follow the project's component contracts too. Do
not disable rules to force an override through.

When changing copied components, preserve named exports, props, refs,
`className`, and `data-slot`. Keep `"use client"` where required. Reuse copied
StyleX helpers when merging consumer classes and styles.

## Keep themes consistent

Keep the root stylesheet loaded, including `@stylex;` and its CSS layer order.
Keep root styles and the theme marker intact. The reset supplies border-box
sizing and minimum inline size zero; Box does not add these locally.

Change global semantic values in the copied `tokens.stylex.ts`. Keep light and
dark values complete. Change surface and foreground pairs together. Keep StyleX
theme object spreads in that module.

Fixed themes do not need a provider or script. For user-selectable themes,
install the `theme` item through the CLI. Then wire `getRootThemeProps`,
`ThemeScript`, and `ThemeProvider` into the framework root. Install
[theme-switcher](https://ui.yopem.com/components/theme-switcher) to add controls
inside `ThemeProvider`. Use `ThemeToggle` to change between light and dark. Use
`ThemeSwitcher` for Light, Dark, and System options.

Use identical theme configuration across all three. Keep `defaultTheme` and
`storageKey` identical in the script and provider. Run the script before
hydration. Pass the permitted per-request CSP nonce when required. Keep
`theme.tsx` server-safe; only `theme-provider.tsx` is a client entry.

See [theming](https://ui.yopem.com/docs/theming.md),
[styling](https://ui.yopem.com/docs/styling.md), and
[layout](https://ui.yopem.com/docs/layout.md) for details.

## Verify the result

Run the project's lint, format, typecheck, and production build commands.
Exercise the affected workflow with pointer and keyboard input. Check focus
restoration, labels, disabled states, open/close behavior, and visible focus
indicators. Check light and dark states, reduced motion, coarse-pointer targets,
responsive columns, semantic heading order, and code-copy output. Save a
reproducible browser report, trace, or screenshot for UI changes. Report checks
that could not run.
