import type { ComponentProps } from "svelte"

import type CodeblockActions from "./codeblock-actions.svelte"
import type CodeblockContent from "./codeblock-content.svelte"
import type CodeblockCopyButton from "./codeblock-copy-button.svelte"
import type CodeblockFooter from "./codeblock-footer.svelte"
import type CodeblockHeader from "./codeblock-header.svelte"
import type CodeblockLine from "./codeblock-line.svelte"
import type CodeblockTitle from "./codeblock-title.svelte"
import type Codeblock from "./codeblock.svelte"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as CodeblockHeader } from "./codeblock-header.svelte"

export { default as CodeblockTitle } from "./codeblock-title.svelte"

export { default as CodeblockActions } from "./codeblock-actions.svelte"

export { default as CodeblockFooter } from "./codeblock-footer.svelte"

export { default as CodeblockContent } from "./codeblock-content.svelte"

export { default as CodeblockLine } from "./codeblock-line.svelte"

export { default as CodeblockCopyButton } from "./codeblock-copy-button.svelte"

export { default as CodeblockCopyControl } from "./codeblock-copy-control.svelte"

export { default as Codeblock } from "./codeblock.svelte"

type CodeblockProps = ComponentProps<typeof Codeblock>

type CodeblockActionsProps = ComponentProps<typeof CodeblockActions>

type CodeblockContentProps = ComponentProps<typeof CodeblockContent>

type CodeblockCopyButtonProps = ComponentProps<typeof CodeblockCopyButton>

type CodeblockFooterProps = ComponentProps<typeof CodeblockFooter>

type CodeblockHeaderProps = ComponentProps<typeof CodeblockHeader>

type CodeblockLineProps = ComponentProps<typeof CodeblockLine>

type CodeblockTitleProps = ComponentProps<typeof CodeblockTitle>

export type {
  CodeblockProps,
  CodeblockActionsProps,
  CodeblockContentProps,
  CodeblockCopyButtonProps,
  CodeblockFooterProps,
  CodeblockHeaderProps,
  CodeblockLineProps,
  CodeblockTitleProps,
}
