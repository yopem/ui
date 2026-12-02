<script lang="ts">
  import { Dialog, DialogTrigger, DialogClose, DialogBackdrop, DialogViewport, DialogPopup, DialogTitle, DialogDescription, DialogPortal } from "@registry/providers/ark-ui-svelte/components/ui/dialog"
</script>

<Dialog>
<DialogTrigger>Review changes</DialogTrigger>
<DialogPortal>
<DialogBackdrop />
<DialogViewport>
<DialogPopup>
<DialogTitle>Review changes</DialogTitle>
<DialogDescription>Confirm your preferences before continuing.</DialogDescription>
<DialogClose>Cancel</DialogClose>
</DialogPopup>
</DialogViewport>
</DialogPortal>
</Dialog>
