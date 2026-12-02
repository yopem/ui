<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Tabs } from "@ark-ui/svelte/tabs"

  type Props = ComponentProps<typeof Tabs.Root>

  let { ref = $bindable(null), value = $bindable(), ...props }: Props = $props()
</script>

<Tabs.Root data-slot="tabs" {...props} bind:ref bind:value />
