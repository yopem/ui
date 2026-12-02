<script lang="ts">
  import { AlertDialog, AlertDialogTrigger, AlertDialogBackdrop, AlertDialogViewport, AlertDialogPopup, AlertDialogTitle, AlertDialogDescription, AlertDialogClose, AlertDialogPortal } from "@registry/providers/ark-ui-svelte/components/ui/alert-dialog"
</script>

<AlertDialog>
<AlertDialogTrigger>Review changes</AlertDialogTrigger>
<AlertDialogPortal>
<AlertDialogBackdrop />
<AlertDialogViewport>
<AlertDialogPopup>
<AlertDialogTitle>Review changes</AlertDialogTitle>
<AlertDialogDescription>Confirm your preferences before continuing.</AlertDialogDescription>
<AlertDialogClose>Cancel</AlertDialogClose>
</AlertDialogPopup>
</AlertDialogViewport>
</AlertDialogPortal>
</AlertDialog>
