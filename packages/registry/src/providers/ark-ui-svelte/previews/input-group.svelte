<script lang="ts">
  import { InputGroup, InputGroupAddon, InputGroupText, InputGroupInput } from "@registry/providers/ark-ui-svelte/components/ui/input-group"
</script>

<InputGroup>
<InputGroupAddon>
<InputGroupText>USD</InputGroupText>
</InputGroupAddon>
<InputGroupInput aria-label="Amount" inputmode="decimal" />
</InputGroup>
