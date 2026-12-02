<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Dialog } from "@ark-ui/svelte/dialog"

  type Props = ComponentProps<typeof Dialog.Description>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Dialog.Description data-slot="alert-dialog-description" {...props} bind:ref />
