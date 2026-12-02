<script lang="ts">
  import { ContextMenu, ContextMenuTrigger, ContextMenuPopup, ContextMenuItem } from "@registry/providers/ark-ui-svelte/components/ui/context-menu"
</script>

<ContextMenu>
<ContextMenuTrigger>Project actions</ContextMenuTrigger>
<ContextMenuPopup>
<ContextMenuItem value="archive">Archive project</ContextMenuItem>
</ContextMenuPopup>
</ContextMenu>
