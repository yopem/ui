<script lang="ts">
  import { setContext, type ComponentProps } from "svelte"
  import { Dialog } from "@ark-ui/svelte/dialog"

  type Props = ComponentProps<typeof Dialog.Positioner>

  let { ref = $bindable(null), ...props }: Props = $props()

  setContext("yopem-alert-dialog-viewport", true)
</script>

<Dialog.Positioner data-slot="alert-dialog-viewport" {...props} bind:ref />
