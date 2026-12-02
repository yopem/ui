<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Accordion } from "@ark-ui/svelte/accordion"

  type Props = ComponentProps<typeof Accordion.ItemContent>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Accordion.ItemContent data-slot="accordion-panel" {...props} bind:ref />
