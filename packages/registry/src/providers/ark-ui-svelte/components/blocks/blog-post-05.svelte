<script module lang="ts">
  import type { Snippet } from "svelte"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { BlogPostEntry } from "./blog-post-shared"
  import "./blog-post-shared.css"
  import BlogPostBody from "./blog-post-body.svelte"
  import BlogPostByline from "./blog-post-byline.svelte"
  import BlogPostFrame from "./blog-post-frame.svelte"
  import BlogPostIntro from "./blog-post-intro.svelte"

  type ReleasePost = BlogPostEntry & {
    version?: string
    changes?: readonly { id: string; title: string; description: string }[]
  }

  const styles = {
    root: "yp-block-blog-post-05-root",
    banner: "yp-block-blog-post-05-banner",
    content: "yp-block-blog-post-05-content",
    list: "yp-block-blog-post-05-list",
    change: "yp-block-blog-post-05-change",
    changeTitle: "yp-block-blog-post-05-change-title",
    changeDescription: "yp-block-blog-post-05-change-description",
  }
</script>

<script lang="ts">
  const example: ReleasePost = {
    title: "The map works without a signal",
    description: "Save the current route before you leave home.",
    author: "Map team",
    dateTime: "2026-06-22",
    dateLabel: "June 22, 2026",
    version: "Version 1.4",
    changes: [
      {
        id: "offline",
        title: "Offline routes",
        description:
          "Open a saved route and its stop list without a network connection.",
      },
      {
        id: "print",
        title: "Print view",
        description:
          "Print one route per sheet with the stop names below the map.",
      },
      {
        id: "names",
        title: "New stop names",
        description: "Three stops now use the names printed on their signs.",
      },
    ],
    body: content1,
  }

  let { post = example }: { post?: ReleasePost } = $props()
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

{#snippet content1()}
  <Text>
    Download a fresh copy if you saved a route before this release. The new copy
    includes the stop list.
  </Text>
{/snippet}

<BlogPostFrame class={styles.root}>
  <Stack class={styles.content}>
    {#if post.version}<Text class={styles.banner}>
        {post.version}
      </Text>{/if}<BlogPostIntro {post} /><BlogPostByline
      {post}
    /><BlogPostBody>
      {@render showContent(post.body)}
    </BlogPostBody>{#if post.changes && post.changes.length > 0}<ul
        class={styles.list}
      >
        {#each post.changes as change (change.id)}
          <li class={styles.change}>
            <Text class={styles.changeTitle}>{change.title}</Text><Text
              class={styles.changeDescription}
            >
              {change.description}
            </Text>
          </li>
        {/each}
      </ul>{/if}
  </Stack>
</BlogPostFrame>

<style>
  :global(.yp-block-blog-post-05-root) {
    max-inline-size: 50rem;
  }

  :global(.yp-block-blog-post-05-banner) {
    background-color: var(--primary);
    color: var(--primary-foreground);
    border-radius: var(--radius);
    padding-block: calc(var(--spacing) * 3);
    padding-inline: calc(var(--spacing) * 4);
    font-family: var(--font-mono, "Geist Mono", monospace);
    font-size: 0.875rem;
  }

  :global(.yp-block-blog-post-05-content) {
    gap: calc(var(--spacing) * 5);
  }

  :global(.yp-block-blog-post-05-list) {
    margin: 0;
    padding-inline-start: calc(var(--spacing) * 5);
  }

  :global(.yp-block-blog-post-05-change) {
    border-block-start: 1px solid var(--border);
    padding-block: calc(var(--spacing) * 3);
    padding-inline-start: var(--spacing);
  }

  :global(.yp-block-blog-post-05-change-title) {
    font-weight: 600;
  }

  :global(.yp-block-blog-post-05-change-description) {
    color: var(--muted-foreground);
  }
</style>
