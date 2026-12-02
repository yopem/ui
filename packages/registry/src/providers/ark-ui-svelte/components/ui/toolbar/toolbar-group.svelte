<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["div"] & {
    ref?: HTMLElementTagNameMap["div"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<div
  data-slot="toolbar-group"
  {...props}
  bind:this={ref}
  role={props.role ?? "group"}
>
  {@render children?.()}
</div>
