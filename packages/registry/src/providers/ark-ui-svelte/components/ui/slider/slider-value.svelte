<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Slider } from "@ark-ui/svelte/slider"

  type Props = ComponentProps<typeof Slider.ValueText>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Slider.ValueText data-slot="slider-value" {...props} bind:ref />
