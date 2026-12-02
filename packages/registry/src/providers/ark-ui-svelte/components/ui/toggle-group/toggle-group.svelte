<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { ToggleGroup } from "@ark-ui/svelte/toggle-group"

  type Props = ComponentProps<typeof ToggleGroup.Root>

  let { ref = $bindable(null), value = $bindable(), ...props }: Props = $props()
</script>

<ToggleGroup.Root data-slot="toggle-group" {...props} bind:ref bind:value />
