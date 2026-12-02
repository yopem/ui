import type { FunctionComponent, LazyExoticComponent } from "react"

import { blockItems } from "@registry/items/blocks"
import { lazy } from "react"

import type { ComponentProvider } from "./provider"

export interface CatalogPreview {
  component: LazyExoticComponent<FunctionComponent> & {
    preload: () => Promise<{ default: FunctionComponent }>
  }
  title: string
}

export interface CatalogItem {
  name: string
  preview?: CatalogPreview
  slug: string
  title: string
}

const messagePreviewPath =
  "./previews/provider-shared/message-examples/basic-conversation.tsx"

const modules = import.meta.glob<{ Preview: FunctionComponent }>([
  "./previews/*.tsx",
  "./previews/base-ui/*.tsx",
  "./previews/provider-shared/*.tsx",
  "./previews/provider-shared/message-examples/basic-conversation.tsx",
])

const arkSharedModules = import.meta.glob<{ Preview: FunctionComponent }>(
  [
    "./previews/provider-shared/*.tsx",
    "./previews/provider-shared/message-examples/basic-conversation.tsx",
  ],
  { query: "?ark-preview" },
)

const arkModules = import.meta.glob<{ Preview: FunctionComponent }>(
  "./previews/ark-ui/*.tsx",
)

const baseBlockModules = import.meta.glob<Record<string, FunctionComponent>>(
  "./*-[0-9][0-9].tsx",
  { base: "../../../../packages/registry/src/components/blocks" },
)

const arkBlockModules = import.meta.glob<Record<string, FunctionComponent>>(
  ["./*-[0-9][0-9].tsx", "!./dashboard-*.tsx"],
  { base: "../../../../packages/registry/src/ark-preview-generated" },
)

const compositionOverrides = new Map<
  string,
  Pick<CatalogItem, "name" | "title">
>([
  ["date-picker", { name: "DatePicker", title: "Date Picker" }],
  ["navigation", { name: "SegmentedControl", title: "Segmented Control" }],
  [
    "use-event-callback",
    { name: "useEventCallback", title: "useEventCallback" },
  ],
  [
    "use-highlighted-code",
    { name: "useHighlightedCode", title: "useHighlightedCode" },
  ],
  ["use-media-query", { name: "useMediaQuery", title: "useMediaQuery" }],
])

const previewDescriptionValues = {
  "use-event-callback": "Stable handler reading the latest count",
  "use-highlighted-code":
    "Syntax highlighting with editable source and language selection",
  "use-media-query": "Live viewport breakpoint matches",
  "aspect-ratio": "Default, square, fallback, and custom ratios",
  list: "Unordered and reversed ordered lists",
  strong: "Important text within a paragraph",
  figcaption: "Route diagram with a caption",
  accordion: "Expandable sections",
  "absolute-center": "Centered overlay content",
  bleed: "Full-bleed content within padding",
  blockquote: "Quoted passage",
  codeblock:
    "Syntax-highlighted route with wrapping, download, and copy actions",
  em: "Stress emphasis in text",
  float: "Corner badge over a card",
  highlight: "Search term highlighted in text",
  mark: "Marked text",
  pre: "Preformatted text with preserved whitespace",
  prose: "Readable long-form content",
  wrap: "Wrapping tag list",
  alert: "Informational alert with guidance",
  "alert-dialog": "Confirmation dialog",
  autocomplete: "Searchable equipment selection",
  avatar: "Profile image with initials fallback",
  badge: "Compact status badge",
  box: "Padded semantic section",
  breadcrumb: "Page trail with overflow menu",
  button: "Clickable default action",
  calendar: "Date selection",
  card: "Equipment reservation card",
  chart: "Area, bar, line, pie, radar, and radial charts",
  center: "Centered content block",
  container: "Centered page-width wrapper",
  checkbox: "Checkbox with label",
  checkmark: "Decorative success icon",
  clipboard: "Copy a link with live feedback",
  "checkbox-group": "Multiple choice selection",
  collapsible: "Expandable details list",
  combobox: "Searchable options",
  command: "Keyboard command menu",
  "context-menu": "Right-click actions",
  "date-picker": "Popover calendar selection",
  dialog: "Edit reservation form",
  drawer: "Station updates drawer",
  empty: "Empty field visit schedule",
  field: "Visitor name field with help text",
  fieldset: "Station membership fields",
  "file-upload": "File selection with size and type limits",
  flex: "Aligned items with spacing",
  form: "Email validation form",
  frame: "Section header and content frame",
  grid: "Two-column observation grid",
  group: "Separated file action buttons",
  heading: "Hierarchical page headings",
  hstack: "Station messages with unread count",
  input: "Single-line text entry",
  "input-group": "Search field with icon addon",
  kbd: "Keyboard shortcut keycaps",
  label: "Email field label",
  link: "Link to component catalog",
  marquee: "Pauseable scrolling content",
  menu: "Field recording actions menu",
  message: "Basic conversation",
  meter: "Storage usage meter",
  navigation: "Segmented navigation",
  "native-select": "Native theme selection",
  "number-field": "Quantity stepper",
  "otp-field": "One-time password entry",
  pagination: "Page navigation",
  text: "Constrained reading-width text",
  popover: "Feedback form popover",
  "preview-card": "Link preview card",
  progress: "Upload progress indicator",
  "radio-group": "Single choice selection",
  rating: "Keyboard-accessible star rating",
  "scroll-area": "Scrollable content list",
  select: "Dropdown selection",
  separator: "Section heading and divider",
  sheet: "Edit field visit sheet",
  sidebar: "Collapsible station workspace",
  skeleton: "Loading profile cards",
  slider: "Adjustable range",
  spinner: "Indeterminate loading spinner",
  stat: "Labeled observation count",
  steps: "Equipment loan progress",
  stack: "Vertically stacked status",
  switch: "Labeled on/off switch",
  table: "Equipment reservation table",
  tabs: "Switchable content panels",
  textarea: "Multiline message input",
  toast: "Notification toast",
  toggle: "Toggleable button state",
  "theme-switcher": "Light, dark, and system theme controls",
  "toggle-group": "Rich-text formatting toggles",
  toolbar: "Formatting controls",
  tooltip: "Helpful hint on hover",
  vstack: "Vertical equipment status",
}

const previewDescriptions = new Map([
  ...Object.entries(previewDescriptionValues),
  ...blockItems
    .filter(({ name }) => name.startsWith("header-"))
    .map(
      ({ name, description }) =>
        [name, description.replace(/\.$/, "")] as const,
    ),
])

export function createCatalogPreview(
  load: () => Promise<{ Preview: FunctionComponent }>,
  title: string,
) {
  let pending: Promise<{ default: FunctionComponent }> | undefined

  function preload() {
    return (pending ??= load().then(({ Preview }) => ({ default: Preview })))
  }

  return { component: Object.assign(lazy(preload), { preload }), title }
}

function blockPreviewLoader(
  load: () => Promise<Record<string, FunctionComponent>>,
  slug: string,
) {
  const name = componentIdentifier(slug)

  return async function loadBlockPreview() {
    const Preview = (await load())[name]

    if (!Preview) throw new Error(`Missing block preview export: ${name}`)

    return { Preview }
  }
}

const previewLoaders = new Map([
  ...Object.entries(baseBlockModules).map(([path, load]) => {
    const slug = path.slice(2, -4)

    return [slug, blockPreviewLoader(load, slug)] as const
  }),
  ...Object.entries(modules).map(([path, load]) => {
    const slug =
      path === messagePreviewPath
        ? "message"
        : path.slice(path.lastIndexOf("/") + 1, -4)

    return [slug, load] as const
  }),
])

const previewCatalog = [...previewLoaders]
  .map(([slug, load]): CatalogItem => {
    const override = compositionOverrides.get(slug)
    const title = override?.title ?? titleCase(slug)

    return {
      name: override?.name ?? componentIdentifier(slug),
      preview: createCatalogPreview(
        load,
        previewDescriptions.get(slug) ?? `${title} in use`,
      ),
      slug,
      title,
    }
  })
  .toSorted((left, right) => left.title.localeCompare(right.title))

const blockSlugs = new Set(blockItems.map(({ name }) => name))

export const blockCatalog = previewCatalog.filter(({ slug }) =>
  blockSlugs.has(slug),
)

export const catalog = previewCatalog.filter(
  ({ slug }) => !blockSlugs.has(slug),
)

function withArkPreview(item: CatalogItem) {
  const { slug } = item
  const blockModule = arkBlockModules[`./${slug}.tsx`]

  const load =
    arkModules[`./previews/ark-ui/${slug}.tsx`] ??
    arkSharedModules[
      slug === "message"
        ? messagePreviewPath
        : `./previews/provider-shared/${slug}.tsx`
    ] ??
    (blockModule && blockPreviewLoader(blockModule, slug))

  return {
    ...item,
    preview: load
      ? createCatalogPreview(
          load,
          item.preview?.title ?? `${item.title} in use`,
        )
      : item.preview,
  }
}

const arkCatalog = catalog.map(withArkPreview)

const arkBlockCatalog = blockCatalog.map(withArkPreview)

export function getBlockPreview(slug: string, provider?: ComponentProvider) {
  const blocks = provider === "ark-ui" ? arkBlockCatalog : blockCatalog

  return blocks.find((block) => block.slug === slug)?.preview
}

export function getCatalog(provider: ComponentProvider) {
  return provider === "ark-ui" ? arkCatalog : catalog
}

export function getCatalogItem(
  slug: string,
  provider: ComponentProvider = "base-ui",
) {
  return getCatalog(provider).find((item) => item.slug === slug)
}

function titleCase(value: string) {
  if (value === "hstack") return "HStack"

  if (value === "vstack") return "VStack"

  return value
    .replaceAll("-", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function componentIdentifier(value: string) {
  return titleCase(value).replaceAll(" ", "")
}
