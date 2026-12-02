<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Toggle } from "@ark-ui/svelte/toggle"

  type Props = ComponentProps<typeof Toggle.Root> & {
    variant?: string
    size?: string
  }

  let {
    ref = $bindable(null),
    pressed = $bindable(),
    variant,
    size,
    ...props
  }: Props = $props()
</script>

<Toggle.Root
  data-slot="toggle"
  {...props}
  bind:ref
  bind:pressed
  data-variant={variant}
  data-size={size}
/>
