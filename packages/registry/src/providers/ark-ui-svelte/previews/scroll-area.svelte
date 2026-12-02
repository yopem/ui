<script lang="ts">
  import { ScrollArea } from "@registry/providers/ark-ui-svelte/components/ui/scroll-area"

  const sundayId = $props.id()
</script>

<ScrollArea
  role="region"
  aria-label="Days of the week"
  style="max-block-size: 6rem"
>
  <a href={`#${sundayId}`}>Jump to Sunday</a>
  <p>Monday</p>
  <p>Tuesday</p>
  <p>Wednesday</p>
  <p>Thursday</p>
  <p>Friday</p>
  <p>Saturday</p>
  <p id={sundayId}>Sunday</p>
</ScrollArea>
