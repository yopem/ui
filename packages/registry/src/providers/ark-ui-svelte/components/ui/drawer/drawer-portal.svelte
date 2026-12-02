<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Portal } from "@ark-ui/svelte/portal"

  type Props = ComponentProps<typeof Portal>

  let { ...props }: Props = $props()
</script>

<Portal {...props} />
