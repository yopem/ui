<script lang="ts">
  import type { ComponentProps } from "svelte"
  import Dialog from "@registry/providers/ark-ui-svelte/components/ui/dialog/dialog.svelte"

  let { open = $bindable(), ...props }: ComponentProps<typeof Dialog> = $props()
</script>

<Dialog {...props} bind:open />
