<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["span"] & {
    ref?: HTMLElementTagNameMap["span"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<span
  data-slot="spinner"
  {...props}
  bind:this={ref}
  role={props.role ?? "status"}
  aria-label={props["aria-label"] ?? "Loading"}
>
  {@render children?.()}
</span>
