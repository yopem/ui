<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Dialog } from "@ark-ui/svelte/dialog"

  type Props = ComponentProps<typeof Dialog.Content>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Dialog.Content
  data-slot="sidebar-mobile"
  aria-label="Sidebar"
  {...props}
  bind:ref
/>
