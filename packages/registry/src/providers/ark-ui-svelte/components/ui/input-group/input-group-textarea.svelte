<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Field } from "@ark-ui/svelte/field"

  type Props = ComponentProps<typeof Field.Textarea> & {
    size?: "sm" | "default" | "lg"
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

<Field.Textarea
  data-slot="input-group-textarea"
  {...props}
  bind:ref
  bind:value
  data-size={size}
  data-bordered={bordered}
/>
