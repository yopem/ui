<script lang="ts">
  import { Sheet, SheetTrigger, SheetClose, SheetBackdrop, SheetViewport, SheetPopup, SheetTitle, SheetDescription, SheetPortal } from "@registry/providers/ark-ui-svelte/components/ui/sheet"
</script>

<Sheet>
<SheetTrigger>Review changes</SheetTrigger>
<SheetPortal>
<SheetBackdrop />
<SheetViewport>
<SheetPopup>
<SheetTitle>Review changes</SheetTitle>
<SheetDescription>Confirm your preferences before continuing.</SheetDescription>
<SheetClose>Cancel</SheetClose>
</SheetPopup>
</SheetViewport>
</SheetPortal>
</Sheet>
