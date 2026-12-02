<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Dialog } from "@ark-ui/svelte/dialog"

  type Props = ComponentProps<typeof Dialog.Title>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Dialog.Title data-slot="alert-dialog-title" {...props} bind:ref />
