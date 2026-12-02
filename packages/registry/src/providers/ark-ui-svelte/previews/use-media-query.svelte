<script lang="ts">
  import { useMediaQuery } from "@registry/providers/ark-ui-svelte/hooks/use-media-query.svelte.ts"

  const wide = useMediaQuery("(min-width: 640px)")
</script>

<p>Layout: {wide.current ? "wide" : "compact"}</p>
