<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Field } from "@ark-ui/svelte/field"

  type Props = Omit<ComponentProps<typeof Field.Input>, "size"> & {
    size?: number | "sm" | "default" | "lg"
    bordered?: boolean
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    size = "default",
    bordered = true,
    ...props
  }: Props = $props()
</script>

<Field.Input
  data-slot="input-group-input"
  {...props}
  bind:ref
  bind:value
  data-size={size}
  data-bordered={bordered}
  size={typeof size === "number" ? size : undefined}
/>
