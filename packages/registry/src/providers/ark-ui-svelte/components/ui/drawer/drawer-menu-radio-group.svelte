<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { RadioGroup } from "@ark-ui/svelte/radio-group"

  type Props = ComponentProps<typeof RadioGroup.Root>

  let { ref = $bindable(null), value = $bindable(), ...props }: Props = $props()
</script>

<RadioGroup.Root
  data-slot="drawer-menu-radio-group"
  {...props}
  bind:ref
  bind:value
/>
