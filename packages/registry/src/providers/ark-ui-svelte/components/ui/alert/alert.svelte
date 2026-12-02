<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["div"] & {
    ref?: HTMLElementTagNameMap["div"] | null
  } & { variant?: "default" | "destructive" | "success" | "warning" | "info" }

  let {
    children,
    ref = $bindable(null),
    role = "alert",
    variant = "default",
    ...props
  }: Props = $props()
</script>

<div data-slot="alert" {...props} bind:this={ref} {role} data-variant={variant}>
  {@render children?.()}
</div>
