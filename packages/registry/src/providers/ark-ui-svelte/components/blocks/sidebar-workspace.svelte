<script module lang="ts">
  import { clsx } from "clsx"
  import type { Snippet } from "svelte"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { styles } from "./sidebar-workspace"
  import "./sidebar-workspace.css"

  type Layout = "overview" | "feed" | "calendar" | "document" | "settings"

  const counts = {
    overview: 3,
    feed: 24,
    calendar: 20,
    document: 1,
    settings: 10,
  }
</script>

<script lang="ts">
  let {
    layout = "overview",
    title,
    trail,
    trigger,
    actions,
    children,
    inset = false,
  }: {
    layout?: Layout
    title?: Snippet | string
    trail?: string
    trigger?: Snippet | string
    actions?: Snippet | string
    children?: Snippet | string
    inset?: boolean
  } = $props()

  const grid = $derived(layout === "overview" || layout === "calendar")
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

<section
  aria-label="Workspace"
  class={clsx(styles.workspace, inset && styles.inset)}
>
  {#if title}<Stack class={styles.header}>
      {@render showContent(trigger)}{#if trail}<Text class={styles.trail}>
          {trail} /
        </Text>{/if}{@render showContent(title)}{#if actions}<Stack
          class={styles.actions}
        >
          {@render showContent(actions)}
        </Stack>{/if}
    </Stack>{/if}<Stack
    tabindex={0}
    class={clsx(styles.content, layout === "document" && styles.document)}
  >
    {#if children != null}{@render showContent(children)}{:else}<Stack
        aria-hidden="true"
        class={clsx(
          grid && styles.panels,
          layout === "calendar" && styles.calendar,
        )}
      >
        {#each Array(counts[layout]) as _, index (index)}
          <Stack
            class={clsx(
              styles.tile,
              layout === "overview" || layout === "settings"
                ? styles.card
                : layout === "calendar"
                  ? styles.square
                  : layout === "document"
                    ? styles.lead
                    : styles.row,
            )}
          />
        {/each}
      </Stack>{#if layout === "overview" || layout === "document"}<Stack
          aria-hidden="true"
          class={clsx(styles.tile, styles.canvas)}
        />{/if}{/if}
  </Stack>
</section>
