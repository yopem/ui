<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Avatar } from "@ark-ui/svelte/avatar"

  type Props = ComponentProps<typeof Avatar.Fallback>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Avatar.Fallback data-slot="avatar-fallback" {...props} bind:ref />
