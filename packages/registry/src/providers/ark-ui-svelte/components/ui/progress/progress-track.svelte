<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Progress } from "@ark-ui/svelte/progress"

  type Props = ComponentProps<typeof Progress.Track>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Progress.Track data-slot="progress-track" {...props} bind:ref />
