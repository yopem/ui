<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["nav"] & {
    ref?: HTMLElementTagNameMap["nav"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<nav
  data-slot="breadcrumb"
  {...props}
  bind:this={ref}
  aria-label={props["aria-label"] ?? "Breadcrumb"}
>
  {@render children?.()}
</nav>
