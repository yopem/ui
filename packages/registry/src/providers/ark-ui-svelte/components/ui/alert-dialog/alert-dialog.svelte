<script lang="ts">
  import { setContext, type ComponentProps } from "svelte"
  import { Dialog } from "@ark-ui/svelte/dialog"

  type Props = ComponentProps<typeof Dialog.Root>

  let {
    open = $bindable(),
    triggerValue = $bindable(),
    ...props
  }: Props = $props()

  setContext("yopem-alert-dialog-viewport", false)
</script>

<Dialog.Root {...props} bind:open bind:triggerValue role="alertdialog" />
