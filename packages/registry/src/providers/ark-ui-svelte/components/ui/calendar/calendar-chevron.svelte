<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"

  type Props = SvelteHTMLElements["span"] & {
    ref?: HTMLElementTagNameMap["span"] | null
  } & { orientation?: "left" | "right" | "up" | "down" }

  let {
    children,
    ref = $bindable(null),
    orientation = "down",
    ...props
  }: Props = $props()
</script>

<span
  data-slot="calendar-chevron"
  {...props}
  bind:this={ref}
  aria-hidden="true"
>
  {{ left: "‹", right: "›", up: "⌃", down: "⌄" }[orientation]}
</span>
