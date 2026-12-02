<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Progress } from "@ark-ui/svelte/progress"

  type Props = ComponentProps<typeof Progress.Root>

  let {
    ref = $bindable(null),
    value = $bindable(),
    asChild: renderMeter,
    children,
    ...props
  }: Props = $props()
</script>

<Progress.Root data-slot="meter" {...props} bind:ref bind:value>
  {#snippet asChild(mergeProps)}
    <Progress.Context>
      {#snippet render(api)}
        {@const { min, max, value: current } = api()}
        {@const range = {
          role: current === null ? "progressbar" : "meter",
          "aria-valuemin": min,
          "aria-valuemax": max,
          "aria-valuenow": current ?? undefined,
        }}
        {#if renderMeter}
          {@render renderMeter((attributes) =>
            mergeProps({ ...range, ...attributes }),
          )}
        {:else}
          <div {...mergeProps(range)}>{@render children?.()}</div>
        {/if}
      {/snippet}
    </Progress.Context>
  {/snippet}
</Progress.Root>
