<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Combobox } from "@ark-ui/svelte/combobox"

  type Props = ComponentProps<typeof Combobox.Input>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Combobox.Input data-slot="autocomplete-input" {...props} bind:ref />
