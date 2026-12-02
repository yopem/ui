<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Tabs } from "@ark-ui/svelte/tabs"

  type Props = ComponentProps<typeof Tabs.Trigger>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Tabs.Trigger data-slot="tabs-tab" {...props} bind:ref />
