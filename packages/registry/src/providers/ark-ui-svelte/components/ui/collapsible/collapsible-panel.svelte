<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Collapsible } from "@ark-ui/svelte/collapsible"

  type Props = ComponentProps<typeof Collapsible.Content>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Collapsible.Content data-slot="collapsible-panel" {...props} bind:ref />
