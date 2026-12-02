<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["div"] & {
    ref?: HTMLElementTagNameMap["div"] | null
  } & { ratio?: number }

  let {
    children,
    ref = $bindable(null),
    ratio = 16 / 9,
    ...props
  }: Props = $props()
</script>

<div
  data-slot="aspect-ratio"
  {...props}
  bind:this={ref}
  style:aspect-ratio={Number.isFinite(ratio) && ratio > 0 ? ratio : 16 / 9}
>
  {@render children?.()}
</div>
