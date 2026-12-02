<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Field } from "@ark-ui/svelte/field"

  type Props = ComponentProps<typeof Field.Input>

  let { ref = $bindable(null), value = $bindable(), ...props }: Props = $props()
</script>

<Field.Input data-slot="field-control" {...props} bind:ref bind:value />
