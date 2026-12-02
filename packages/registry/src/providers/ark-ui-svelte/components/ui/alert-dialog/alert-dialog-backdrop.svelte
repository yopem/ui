<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Dialog } from "@ark-ui/svelte/dialog"

  type Props = ComponentProps<typeof Dialog.Backdrop>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Dialog.Backdrop data-slot="alert-dialog-backdrop" {...props} bind:ref />
