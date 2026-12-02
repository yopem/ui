<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Slider } from "@ark-ui/svelte/slider"

  type Props = ComponentProps<typeof Slider.Root>

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    asChild,
    ...props
  }: Props = $props()
</script>

<Slider.Root data-slot="slider" {...props} bind:ref bind:value {asChild}>
  {#if !asChild}
    {#if children}{@render children()}{:else}
      <Slider.Control data-slot="slider-control">
        <Slider.Track data-slot="slider-track">
          <Slider.Range data-slot="slider-range" />
        </Slider.Track>
        <Slider.Context>
          {#snippet render(api)}
            {#each api().value as _, index (index)}
              <Slider.Thumb {index} data-slot="slider-thumb">
                <Slider.HiddenInput />
              </Slider.Thumb>
            {/each}
          {/snippet}
        </Slider.Context>
      </Slider.Control>
    {/if}
  {/if}
</Slider.Root>
