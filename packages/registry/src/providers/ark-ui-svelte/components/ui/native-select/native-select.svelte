<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Field } from "@ark-ui/svelte/field"

  type Props = ComponentProps<typeof Field.Select> & { bordered?: boolean }

  let {
    ref = $bindable(null),
    value = $bindable(),
    bordered = true,
    ...props
  }: Props = $props()
</script>

<Field.Select
  data-slot="native-select"
  {...props}
  bind:ref
  bind:value
  data-bordered={bordered}
/>
