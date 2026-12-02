<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Field } from "@ark-ui/svelte/field"

  type Props = ComponentProps<typeof Field.ErrorText>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Field.ErrorText data-slot="field-error" {...props} bind:ref />
