<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Combobox } from "@ark-ui/svelte/combobox"

  type Props = ComponentProps<typeof Combobox.ItemGroupLabel>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Combobox.ItemGroupLabel
  data-slot="autocomplete-group-label"
  {...props}
  bind:ref
/>
