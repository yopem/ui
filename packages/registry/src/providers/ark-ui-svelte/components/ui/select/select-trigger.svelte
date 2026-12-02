<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Select } from "@ark-ui/svelte/select"

  type Props = ComponentProps<typeof Select.Trigger> & {
    size?: "sm" | "default" | "lg"
  }

  let {
    ref = $bindable(null),
    children,
    asChild,
    size = "default",
    ...props
  }: Props = $props()
</script>

<Select.Trigger
  data-slot="select-trigger"
  data-size={size}
  {...props}
  bind:ref
  aria-label={props["aria-label"] ??
    (children || asChild ? undefined : "Select option")}
  {asChild}
>
  {#if !asChild}
    {@render children?.()}
    <Select.Indicator data-slot="select-icon" aria-hidden="true">
      ⌄
    </Select.Indicator>
  {/if}
</Select.Trigger>
