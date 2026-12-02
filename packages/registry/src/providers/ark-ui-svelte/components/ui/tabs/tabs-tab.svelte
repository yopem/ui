<script lang="ts">
  import { getContext, type ComponentProps } from "svelte"
  import { Tabs } from "@ark-ui/svelte/tabs"

  import { tabsSizeContext, type TabsSize } from "./types"

  type Props = ComponentProps<typeof Tabs.Trigger> & { size?: TabsSize }

  let { ref = $bindable(null), size, ...props }: Props = $props()

  const listSize = getContext<(() => TabsSize) | undefined>(tabsSizeContext)
</script>

<Tabs.Trigger data-slot="tabs-tab" {...props} bind:ref data-size={size ?? listSize?.() ?? "default"} />
