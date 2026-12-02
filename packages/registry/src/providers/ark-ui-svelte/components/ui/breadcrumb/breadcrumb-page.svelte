<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["span"] & {
    ref?: HTMLElementTagNameMap["span"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<span
  data-slot="breadcrumb-page"
  {...props}
  bind:this={ref}
  aria-current="page"
>
  {@render children?.()}
</span>
