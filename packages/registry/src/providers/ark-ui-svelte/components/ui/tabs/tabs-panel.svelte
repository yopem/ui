<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Tabs } from "@ark-ui/svelte/tabs"

  type Props = ComponentProps<typeof Tabs.Content>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Tabs.Content data-slot="tabs-panel" {...props} bind:ref />
