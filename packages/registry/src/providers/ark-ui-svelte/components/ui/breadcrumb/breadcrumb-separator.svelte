<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["li"] & {
    ref?: HTMLElementTagNameMap["li"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<li
  data-slot="breadcrumb-separator"
  {...props}
  bind:this={ref}
  aria-hidden="true"
>
  {#if children}{@render children()}{:else}/{/if}
</li>
