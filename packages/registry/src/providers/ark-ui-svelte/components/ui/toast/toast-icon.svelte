<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["span"] & {
    ref?: HTMLElementTagNameMap["span"] | null
  } & { type?: string }

  let { children, ref = $bindable(null), type, ...props }: Props = $props()
</script>

<span data-slot="toast-icon" {...props} bind:this={ref} aria-hidden="true">
  {type === "success"
    ? "✓"
    : type === "error" || type === "warning"
      ? "!"
      : "ⓘ"}
</span>
