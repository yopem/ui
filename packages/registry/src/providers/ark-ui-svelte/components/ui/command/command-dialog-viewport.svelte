<script lang="ts">
  import type { ComponentProps } from "svelte"
  import Part from "@registry/providers/ark-ui-svelte/components/ui/dialog/dialog-viewport.svelte"

  let props: ComponentProps<typeof Part> = $props()
</script>

<Part {...props} />
