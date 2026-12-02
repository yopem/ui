<script lang="ts">
  import { Ark } from "@ark-ui/svelte/factory"
  import type { ComponentProps } from "svelte"

  type Props = Omit<ComponentProps<typeof Ark<"button">>, "as" | "size"> & {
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

<Ark
  as="button"
  data-slot="select-button"
  data-size={size}
  type="button"
  {...props}
  {asChild}
  bind:ref
>
  {#if !asChild}
    {@render children?.()}
    <span data-slot="select-icon" aria-hidden="true">⌄</span>
  {/if}
</Ark>
