<script lang="ts">
  import { CheckboxGroup } from "@registry/providers/ark-ui-svelte/components/ui/checkbox-group"
  import { Checkbox } from "@registry/providers/ark-ui-svelte/components/ui/checkbox"
</script>

<CheckboxGroup aria-label="Updates">
<Checkbox value="shipping">Shipping</Checkbox>
<Checkbox value="billing">Billing</Checkbox>
</CheckboxGroup>
