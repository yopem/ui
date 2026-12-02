<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Accordion } from "@ark-ui/svelte/accordion"

  type Props = ComponentProps<typeof Accordion.ItemTrigger>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<h3 data-slot="accordion-header">
  <Accordion.ItemTrigger
    data-slot="accordion-trigger"
    {...props}
    bind:ref
    {asChild}
  >
    {#if !asChild}
      {@render children?.()}
      <Accordion.ItemIndicator aria-hidden="true">⌄</Accordion.ItemIndicator>
    {/if}
  </Accordion.ItemTrigger>
</h3>
