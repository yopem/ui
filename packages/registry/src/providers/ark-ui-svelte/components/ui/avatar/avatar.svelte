<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Avatar } from "@ark-ui/svelte/avatar"

  type Props = ComponentProps<typeof Avatar.Root>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Avatar.Root data-slot="avatar" {...props} bind:ref />
