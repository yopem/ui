<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Collapsible } from "@ark-ui/svelte/collapsible"

  type Props = ComponentProps<typeof Collapsible.Root>

  let { ref = $bindable(null), open = $bindable(), ...props }: Props = $props()
</script>

<Collapsible.Root data-slot="collapsible" {...props} bind:ref bind:open />
