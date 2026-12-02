<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["span"] & {
    ref?: HTMLElementTagNameMap["span"] | null
  } & { variant?: "default" | "added" | "removed" | "highlighted" }

  let {
    children,
    ref = $bindable(null),
    variant = "default",
    ...props
  }: Props = $props()
</script>

<span
  data-slot="codeblock-line"
  {...props}
  bind:this={ref}
  data-variant={variant}
>
  {@render children?.()}
</span>
