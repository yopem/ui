<script lang="ts">
  import {
    Drawer,
    DrawerTrigger,
    DrawerClose,
    DrawerBackdrop,
    DrawerViewport,
    DrawerPopup,
    DrawerTitle,
    DrawerDescription,
    DrawerPortal,
  } from "@registry/providers/ark-ui-svelte/components/ui/drawer"

  let open = $state(false)
</script>

<Drawer bind:open>
  <DrawerTrigger tabindex={open ? -1 : undefined}>Review changes</DrawerTrigger>
  <DrawerPortal>
    <DrawerBackdrop />
    <DrawerViewport>
      <DrawerPopup>
        <DrawerTitle>Review changes</DrawerTitle>
        <DrawerDescription>
          Confirm your preferences before continuing.
        </DrawerDescription>
        <DrawerClose>Cancel</DrawerClose>
      </DrawerPopup>
    </DrawerViewport>
  </DrawerPortal>
</Drawer>
