<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { RadioGroup } from "@ark-ui/svelte/radio-group"

  type Props = ComponentProps<typeof RadioGroup.Item>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<RadioGroup.Item
  data-slot="drawer-menu-radio-item"
  {...props}
  bind:ref
  {asChild}
>
  {#if !asChild}
    <RadioGroup.ItemControl data-slot="radio-control" />
    <RadioGroup.ItemHiddenInput />
    <RadioGroup.ItemText>{@render children?.()}</RadioGroup.ItemText>
  {/if}
</RadioGroup.Item>
