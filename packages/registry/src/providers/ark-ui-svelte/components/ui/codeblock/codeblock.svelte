<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"
  import CodeblockContent from "./codeblock-content.svelte"
  import CodeblockCopyButton from "./codeblock-copy-button.svelte"

  type Props = SvelteHTMLElements["div"] & {
    ref?: HTMLElementTagNameMap["div"] | null
  } & {
    source?: string
    size?: "default" | "sm"
    variant?: "default" | "destructive"
  }

  let {
    children,
    ref = $bindable(null),
    source,
    size = "default",
    variant = "default",
    ...props
  }: Props = $props()
</script>

<div
  data-slot="codeblock"
  {...props}
  bind:this={ref}
  data-size={size}
  data-variant={variant}
>
  {#if source !== undefined}
    <div data-slot="codeblock-header">
      <CodeblockCopyButton value={source} />
    </div>
    <CodeblockContent>{source}</CodeblockContent>
  {:else}
    {@render children?.()}
  {/if}
</div>
