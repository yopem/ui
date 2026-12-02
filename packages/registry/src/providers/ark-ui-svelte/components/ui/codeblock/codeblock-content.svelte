<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["pre"] & {
    ref?: HTMLElementTagNameMap["pre"] | null
  } & { wrap?: boolean; lineNumbers?: boolean; startLine?: number }

  let {
    children,
    ref = $bindable(null),
    wrap = false,
    lineNumbers = false,
    startLine = 1,
    ...props
  }: Props = $props()
</script>

<pre
  data-slot="codeblock-content"
  {...props}
  bind:this={ref}
  data-wrap={wrap}
  data-line-numbers={lineNumbers}
  style:--code-start={Number.isFinite(startLine)
    ? Math.trunc(startLine) - 1
    : 0}>
  {@render children?.()}
</pre>
