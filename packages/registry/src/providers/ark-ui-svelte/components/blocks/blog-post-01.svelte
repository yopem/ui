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

  const styles = {
    root: "yp-block-blog-post-01-root",
    content: "yp-block-blog-post-01-content",
    byline: "yp-block-blog-post-01-byline",
  }
</script>

<script lang="ts">
  const example: BlogPostEntry = {
    title: "A morning at the print shop",
    description:
      "The work starts long before the first page comes off the press.",
    author: "Mina Park",
    dateTime: "2026-06-18",
    dateLabel: "June 18, 2026",
    body: content1,
  }

  let { post = example }: { post?: BlogPostEntry } = $props()
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

{#snippet content1()}
  <Text>
    The first proof had a crooked line. Jo loosened the frame, moved the type,
    and pulled a second sheet. This time the line sat square against the edge.
  </Text><Text>
    At noon we set the last sheet on the drying rack. The press went quiet, but
    we left the door open to air the room.
  </Text>
{/snippet}

<BlogPostFrame class={styles.root}>
  <Stack class={styles.content}>
    <BlogPostIntro {post} /><BlogPostByline
      {post}
      class={styles.byline}
    /><BlogPostBody>{@render showContent(post.body)}</BlogPostBody>
  </Stack>
</BlogPostFrame>

<style>
  :global(.yp-block-blog-post-01-root) {
    max-inline-size: 42rem;
  }

  :global(.yp-block-blog-post-01-content) {
    gap: calc(var(--spacing) * 6);
  }

  :global(.yp-block-blog-post-01-byline) {
    border-block-end: 1px solid var(--border);
    padding-block-end: calc(var(--spacing) * 4);
  }
</style>
