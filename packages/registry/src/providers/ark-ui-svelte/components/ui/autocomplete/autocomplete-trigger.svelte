<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Combobox } from "@ark-ui/svelte/combobox"

  type Props = ComponentProps<typeof Combobox.Trigger>

  let { ref = $bindable(null), children, asChild, ...props }: Props = $props()
</script>

<Combobox.Trigger
  data-slot="autocomplete-trigger"
  {...props}
  bind:ref
  aria-label={props["aria-label"] ??
    (children || asChild ? undefined : "Show suggestions")}
  {asChild}
>
  {#if !asChild}
    {#if children}{@render children()}{:else}⌄{/if}
  {/if}
</Combobox.Trigger>
