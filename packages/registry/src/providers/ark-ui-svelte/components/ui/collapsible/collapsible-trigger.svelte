<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Collapsible } from "@ark-ui/svelte/collapsible"

  type Props = ComponentProps<typeof Collapsible.Trigger>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Collapsible.Trigger data-slot="collapsible-trigger" {...props} bind:ref />
