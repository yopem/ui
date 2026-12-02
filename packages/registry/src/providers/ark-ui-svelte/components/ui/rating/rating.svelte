<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { RatingGroup } from "@ark-ui/svelte/rating-group"

  type Props = ComponentProps<typeof RatingGroup.Root>

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    asChild,
    ...props
  }: Props = $props()
</script>

<RatingGroup.Root data-slot="rating" {...props} bind:ref bind:value {asChild}>
  {#if !asChild}
    <RatingGroup.Control
      data-slot="rating-control"
      aria-label={props["aria-label"] ?? "Rating"}
    >
      <RatingGroup.Context>
        {#snippet render(api)}
          {#each api().items as index (index)}
            <RatingGroup.Item {index} data-slot="rating-item">
              <RatingGroup.ItemContext>
                {#snippet render(item)}
                  {#if children}{@render children()}{:else}<span
                      aria-hidden="true"
                    >
                      {item().half ? "◐" : item().highlighted ? "★" : "☆"}
                    </span>{/if}
                {/snippet}
              </RatingGroup.ItemContext>
            </RatingGroup.Item>
          {/each}
        {/snippet}
      </RatingGroup.Context>
    </RatingGroup.Control>
    <RatingGroup.HiddenInput />
  {/if}
</RatingGroup.Root>
