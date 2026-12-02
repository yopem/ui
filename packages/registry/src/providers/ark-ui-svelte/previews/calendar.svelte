<script lang="ts">
  import { Calendar } from "@registry/providers/ark-ui-svelte/components/ui/calendar"

  let selectedDate = $state("")
</script>

<Calendar
  inline
  onValueChange={({ valueAsString }) => (selectedDate = valueAsString[0] ?? "")}
/>
<p role="status">{selectedDate ? `Selected date: ${selectedDate}` : ""}</p>
