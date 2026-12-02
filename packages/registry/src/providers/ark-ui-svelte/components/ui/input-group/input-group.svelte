<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["div"] & {
    ref?: HTMLElementTagNameMap["div"] | null
  } & { bordered?: boolean }

  let {
    children,
    ref = $bindable(null),
    bordered = true,
    ...props
  }: Props = $props()
</script>

<div
  data-slot="input-group"
  {...props}
  bind:this={ref}
  data-bordered={bordered}
>
  {@render children?.()}
</div>
