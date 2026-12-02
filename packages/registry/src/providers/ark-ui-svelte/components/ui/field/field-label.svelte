<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Field } from "@ark-ui/svelte/field"

  type Props = ComponentProps<typeof Field.Label>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Field.Label data-slot="field-label" {...props} bind:ref />
