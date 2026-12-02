<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Fieldset } from "@ark-ui/svelte/fieldset"

  type Props = ComponentProps<typeof Fieldset.Root>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Fieldset.Root data-slot="fieldset" {...props} bind:ref />
