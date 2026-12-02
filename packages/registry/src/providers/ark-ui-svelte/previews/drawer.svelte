<script lang="ts">
  import { Drawer, DrawerTrigger, DrawerClose, DrawerBackdrop, DrawerViewport, DrawerPopup, DrawerTitle, DrawerDescription, DrawerPortal } from "@registry/providers/ark-ui-svelte/components/ui/drawer"
</script>

<Drawer>
<DrawerTrigger>Review changes</DrawerTrigger>
<DrawerPortal>
<DrawerBackdrop />
<DrawerViewport>
<DrawerPopup>
<DrawerTitle>Review changes</DrawerTitle>
<DrawerDescription>Confirm your preferences before continuing.</DrawerDescription>
<DrawerClose>Cancel</DrawerClose>
</DrawerPopup>
</DrawerViewport>
</DrawerPortal>
</Drawer>
