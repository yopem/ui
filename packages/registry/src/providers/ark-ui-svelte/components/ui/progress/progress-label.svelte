<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Progress } from "@ark-ui/svelte/progress"

  type Props = ComponentProps<typeof Progress.Label>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Progress.Label data-slot="progress-label" {...props} bind:ref />
