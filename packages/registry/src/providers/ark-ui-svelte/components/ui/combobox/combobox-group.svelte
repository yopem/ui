<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Combobox } from "@ark-ui/svelte/combobox"

  type Props = ComponentProps<typeof Combobox.ItemGroup>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Combobox.ItemGroup data-slot="combobox-group" {...props} bind:ref />
