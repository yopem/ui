<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["button"] & {
    ref?: HTMLElementTagNameMap["button"] | null
  }

  let { children, ref = $bindable(null), ...props }: Props = $props()
</script>

<button
  data-slot="sidebar-menu-action"
  {...props}
  bind:this={ref}
  type={props.type ?? "button"}
>
  {@render children?.()}
</button>
