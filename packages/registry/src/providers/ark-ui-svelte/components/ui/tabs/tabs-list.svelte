<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Tabs } from "@ark-ui/svelte/tabs"

  type Props = ComponentProps<typeof Tabs.List> & {
    variant?: string
    size?: string
  }

  let { ref = $bindable(null), variant, size, ...props }: Props = $props()
</script>

<Tabs.List
  data-slot="tabs-list"
  {...props}
  bind:ref
  data-variant={variant}
  data-size={size}
/>
