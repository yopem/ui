<script lang="ts">
  import { Combobox } from "@ark-ui/svelte/combobox"
  import type { ComponentProps } from "svelte"

  let {
    ref = $bindable(null),
    ...props
  }: ComponentProps<typeof Combobox.Input> = $props()
</script>

<Combobox.Input data-slot="combobox-chips-input" {...props} bind:ref />
