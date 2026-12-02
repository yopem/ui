<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Accordion } from "@ark-ui/svelte/accordion"

  type Props = ComponentProps<typeof Accordion.Item>

  let { ref = $bindable(null), ...props }: Props = $props()
</script>

<Accordion.Item data-slot="accordion-item" {...props} bind:ref />
