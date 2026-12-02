<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Fieldset } from "@ark-ui/svelte/fieldset"

  type Props = ComponentProps<typeof Fieldset.Legend>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Fieldset.Legend data-slot="fieldset-legend" {...props} bind:ref />
