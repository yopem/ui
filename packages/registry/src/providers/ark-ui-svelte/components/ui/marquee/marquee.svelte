<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Marquee } from "@ark-ui/svelte/marquee"
  import { Ark } from "@ark-ui/svelte/factory"

  type Props = ComponentProps<typeof Marquee.Root>

  let {
    ref = $bindable(null),
    paused = $bindable(),
    children,
    asChild,
    ...props
  }: Props = $props()
</script>

<Marquee.Root
  data-slot="marquee"
  {...props}
  bind:ref
  bind:paused
  autoFill={props.autoFill ?? true}
  pauseOnInteraction={props.pauseOnInteraction ?? false}
  {asChild}
>
  {#if !asChild}
    <Marquee.Context>
      {#snippet render(api)}
        <Marquee.Viewport data-slot="marquee-viewport">
          {#each Array.from({ length: api().contentCount }) as _, index (index)}
            <Ark
              as="div"
              {...api().getContentProps({ index })}
              data-slot="marquee-content"
              inert={index > 0}
            >
              {@render children?.()}
            </Ark>
          {/each}
        </Marquee.Viewport>
        <button
          type="button"
          data-slot="marquee-pause"
          aria-label={api().paused
            ? "Resume scrolling content"
            : "Pause scrolling content"}
          onclick={() => api().togglePause()}
        >
          {api().paused ? "Resume" : "Pause"}
        </button>
      {/snippet}
    </Marquee.Context>
  {/if}
</Marquee.Root>
