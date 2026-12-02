<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["button"] & {
    ref?: HTMLElementTagNameMap["button"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<button
  data-slot="toolbar-button"
  {...props}
  bind:this={ref}
  type={props.type ?? "button"}
>
  {@render children?.()}
</button>
