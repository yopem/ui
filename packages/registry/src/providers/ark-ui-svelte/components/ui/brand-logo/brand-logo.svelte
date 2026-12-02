<script lang="ts">
  import type { SVGAttributes } from "svelte/elements"
  import { brandLogoPath } from "@registry/providers/ark-ui-svelte/lib/brand-logo-path"

  let props: SVGAttributes<SVGSVGElement> = $props()
</script>

<svg data-slot="brand-logo" aria-hidden="true" viewBox="0 0 240 240" {...props}>
  <g transform="translate(0 240) scale(.1 -.1)">
    <path d={brandLogoPath} fill="currentColor" />
  </g>
</svg>
