<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Accordion } from "@ark-ui/svelte/accordion"

  type Props = ComponentProps<typeof Accordion.Root>

  let { ref = $bindable(null), value = $bindable(), ...props }: Props = $props()
</script>

<Accordion.Root data-slot="accordion" {...props} bind:ref bind:value />
