<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Progress } from "@ark-ui/svelte/progress"

  type Props = ComponentProps<typeof Progress.ValueText>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Progress.ValueText data-slot="progress-value" {...props} bind:ref />
