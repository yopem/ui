<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Combobox } from "@ark-ui/svelte/combobox"

  type Props = ComponentProps<typeof Combobox.Content>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Combobox.Content data-slot="command-list" {...props} bind:ref />
