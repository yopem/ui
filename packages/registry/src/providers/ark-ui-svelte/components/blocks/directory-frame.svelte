<script lang="ts">
  import type { Snippet } from "svelte"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { directoryStyles, styles } from "./member-directory-shared"
  import "./member-directory-shared.css"

  let {
    title,
    description,
    children,
  }: {
    title: string
    description: string
    children: Snippet | string
  } = $props()

  const titleId = $props.id()
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

<section aria-labelledby={titleId} class={styles.root}>
  <Stack>
    <Stack class={directoryStyles.tight}>
      <Heading id={titleId}>{title}</Heading><Text class={directoryStyles.meta}>
        {description}
      </Text>
    </Stack>{@render showContent(children)}
  </Stack>
</section>
