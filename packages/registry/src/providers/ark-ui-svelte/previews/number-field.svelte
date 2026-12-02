<script lang="ts">
  import { NumberField, NumberFieldGroup, NumberFieldDecrement, NumberFieldIncrement, NumberFieldInput } from "@registry/providers/ark-ui-svelte/components/ui/number-field"
</script>

<NumberField>
<NumberFieldGroup>
<NumberFieldDecrement aria-label="Decrease quantity" />
<NumberFieldInput aria-label="Quantity" />
<NumberFieldIncrement aria-label="Increase quantity" />
</NumberFieldGroup>
</NumberField>
