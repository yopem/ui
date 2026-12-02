<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Checkbox } from "@ark-ui/svelte/checkbox"

  type Props = ComponentProps<typeof Checkbox.Group>

  let { ref = $bindable(null), value = $bindable(), ...props }: Props = $props()
</script>

<Checkbox.Group data-slot="checkbox-group" {...props} bind:ref bind:value />
