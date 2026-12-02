<script lang="ts">
  import type { SVGAttributes } from "svelte/elements"

  let props: SVGAttributes<SVGSVGElement> = $props()
</script>

<svg
  aria-hidden="true"
  focusable="false"
  width="16"
  height="16"
  viewBox="0 0 24 24"
  fill="currentColor"
  {...props}
>
  <path
    d="M24 12a12 12 0 1 0-13.875 11.855v-8.386H7.078V12h3.047V9.356c0-3.007 1.792-4.669 4.533-4.669 1.313 0 2.686.235 2.686.235v2.953h-1.513c-1.491 0-1.956.925-1.956 1.874V12h3.328l-.532 3.469h-2.796v8.386A12.003 12.003 0 0 0 24 12Z"
  />
</svg>
