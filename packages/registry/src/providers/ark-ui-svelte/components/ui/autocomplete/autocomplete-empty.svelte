<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Combobox } from "@ark-ui/svelte/combobox"

  type Props = ComponentProps<typeof Combobox.Empty>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Combobox.Empty data-slot="autocomplete-empty" {...props} bind:ref />
