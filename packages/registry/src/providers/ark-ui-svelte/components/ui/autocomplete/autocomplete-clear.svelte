<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Combobox } from "@ark-ui/svelte/combobox"

  type Props = ComponentProps<typeof Combobox.ClearTrigger>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<Combobox.ClearTrigger
  data-slot="autocomplete-clear"
  {...props}
  bind:ref
  aria-label={props["aria-label"] ??
    (children || asChild ? undefined : "Clear")}
  {asChild}
>
  {#if !asChild}
    {#if children}{@render children()}{:else}×{/if}
  {/if}
</Combobox.ClearTrigger>
