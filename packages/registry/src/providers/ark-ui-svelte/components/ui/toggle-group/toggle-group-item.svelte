<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { ToggleGroup } from "@ark-ui/svelte/toggle-group"

  type Props = ComponentProps<typeof ToggleGroup.Item> & {
    variant?: string
    size?: string
  }

  let { ref = $bindable(null), variant, size, ...props }: Props = $props()
</script>

<ToggleGroup.Item
  data-slot="toggle-group-item"
  {...props}
  bind:ref
  data-variant={variant}
  data-size={size}
/>
