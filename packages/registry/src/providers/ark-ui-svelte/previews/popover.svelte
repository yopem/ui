<script lang="ts">
  import { Popover, PopoverTrigger, PopoverPopup, PopoverClose, PopoverTitle, PopoverDescription } from "@registry/providers/ark-ui-svelte/components/ui/popover"
</script>

<Popover>
<PopoverTrigger>Delivery estimate</PopoverTrigger>
<PopoverPopup>
<PopoverTitle>Delivery</PopoverTitle>
<PopoverDescription>Three working days.</PopoverDescription>
<PopoverClose>Close</PopoverClose>
</PopoverPopup>
</Popover>
