<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["span"] & {
    ref?: HTMLElementTagNameMap["span"] | null
  } & {
    variant?:
      | "default"
      | "secondary"
      | "outline"
      | "destructive"
      | "success"
      | "warning"
      | "info"
  }

  let {
    children,
    ref = $bindable(null),
    variant = "default",
    ...props
  }: Props = $props()
</script>

<span data-slot="badge" {...props} bind:this={ref} data-variant={variant}>
  {@render children?.()}
</span>
