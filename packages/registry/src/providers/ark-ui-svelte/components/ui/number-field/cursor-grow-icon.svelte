<script lang="ts">
  import type { SVGAttributes } from "svelte/elements"

  let props: SVGAttributes<SVGSVGElement> = $props()
</script>

<svg
  aria-hidden="true"
  fill="currentColor"
  height="14"
  viewBox="0 0 26 14"
  width="26"
  {...props}
>
  <path d="M19.5 5.5H6.5V2L1 7l5.5 5V8.5h13V12L25 7l-5.5-5z" />
</svg>
