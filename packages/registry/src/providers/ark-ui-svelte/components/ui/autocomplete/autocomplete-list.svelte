<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Combobox } from "@ark-ui/svelte/combobox"

  type Props = ComponentProps<typeof Combobox.List>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Combobox.List data-slot="autocomplete-list" {...props} bind:ref />
