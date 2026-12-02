<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Clipboard } from "@ark-ui/svelte/clipboard"

  type Props = ComponentProps<typeof Clipboard.Root> & { label?: string }

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    asChild,
    label = "Copy to clipboard",
    ...props
  }: Props = $props()
</script>

<Clipboard.Root data-slot="clipboard" {...props} bind:ref bind:value {asChild}>
  {#if !asChild}
    <Clipboard.Trigger data-slot="clipboard-trigger" aria-label={label}>
      <Clipboard.Context>
        {#snippet render(api)}
          {#if children}{@render children()}{:else}{api().copied
              ? "Copied"
              : "Copy"}{/if}
        {/snippet}
      </Clipboard.Context>
    </Clipboard.Trigger>
  {/if}
</Clipboard.Root>
