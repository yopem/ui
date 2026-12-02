<script lang="ts">
  import {
    Dialog,
    DialogTrigger,
    DialogClose,
    DialogBackdrop,
    DialogViewport,
    DialogPopup,
    DialogTitle,
    DialogDescription,
    DialogPortal,
  } from "@registry/providers/ark-ui-svelte/components/ui/dialog"

  let open = $state(false)
</script>

<Dialog bind:open>
  <DialogTrigger tabindex={open ? -1 : undefined}>Review changes</DialogTrigger>
  <DialogPortal>
    <DialogBackdrop />
    <DialogViewport>
      <DialogPopup>
        <DialogTitle>Review changes</DialogTitle>
        <DialogDescription>
          Confirm your preferences before continuing.
        </DialogDescription>
        <DialogClose>Cancel</DialogClose>
      </DialogPopup>
    </DialogViewport>
  </DialogPortal>
</Dialog>
