<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Progress } from "@ark-ui/svelte/progress"

  type Props = ComponentProps<typeof Progress.Root>

  let { ref = $bindable(null), value = $bindable(), ...props }: Props = $props()
</script>

<Progress.Root data-slot="meter" {...props} bind:ref bind:value role="meter" />
