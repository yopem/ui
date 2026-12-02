<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Dialog } from "@ark-ui/svelte/dialog"

  type Props = ComponentProps<typeof Dialog.Trigger>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Dialog.Trigger data-slot="alert-dialog-trigger" {...props} bind:ref />
