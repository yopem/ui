<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Field } from "@ark-ui/svelte/field"

  type Props = ComponentProps<typeof Field.HelperText>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Field.HelperText data-slot="field-description" {...props} bind:ref />
