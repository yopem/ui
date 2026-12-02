<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Progress } from "@ark-ui/svelte/progress"

  type Props = ComponentProps<typeof Progress.Range>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Progress.Range data-slot="progress-indicator" {...props} bind:ref />
