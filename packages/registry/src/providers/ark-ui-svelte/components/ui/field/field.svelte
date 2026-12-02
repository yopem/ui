<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Field } from "@ark-ui/svelte/field"

  type Props = ComponentProps<typeof Field.Root>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Field.Root data-slot="field" {...props} bind:ref />
