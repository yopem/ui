<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Avatar } from "@ark-ui/svelte/avatar"

  type Props = ComponentProps<typeof Avatar.Image>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Avatar.Image data-slot="avatar-image" {...props} bind:ref />
