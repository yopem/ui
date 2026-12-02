<script module lang="ts">
  import type { Snippet } from "svelte"
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { BlogPostEntry } from "./blog-post-shared"
  import "./blog-post-shared.css"
  import BlogPostBody from "./blog-post-body.svelte"
  import BlogPostByline from "./blog-post-byline.svelte"
  import BlogPostFrame from "./blog-post-frame.svelte"
  import BlogPostIntro from "./blog-post-intro.svelte"

  type FieldNotePost = BlogPostEntry & { label?: string }

  const styles = {
    columns: "yp-block-blog-post-03-columns",
    header: "yp-block-blog-post-03-header",
    label: "yp-block-blog-post-03-label",
    byline: "yp-block-blog-post-03-byline",
    body: "yp-block-blog-post-03-body",
  }
</script>

<script lang="ts">
  const example: FieldNotePost = {
    label: "Field notes",
    title: "Count birds before the park opens",
    description: "Use the same route and count from the same stops each week.",
    author: "Lea Ortiz",
    dateTime: "2026-06-20",
    dateLabel: "June 20, 2026",
    body: content1,
  }

  let { post = example }: { post?: FieldNotePost } = $props()
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

{#snippet content1()}
  <Text>
    We start at the pond just after sunrise. At each stop, we record every bird
    we can identify in five minutes.
  </Text><Text>
    Listen before you turn to look. A bird in the reeds may call more than once
    without moving. Record it once unless you hear a second bird call at the
    same time.
  </Text><Text>
    Note the weather and start time. This gives the next team a record of the
    conditions during the count.
  </Text>
{/snippet}

<BlogPostFrame>
  <Flex class={styles.columns}>
    <Stack class={styles.header}>
      {#if post.label}<Text class={styles.label}>
          {post.label}
        </Text>{/if}<BlogPostIntro {post} /><BlogPostByline
        {post}
        class={styles.byline}
      />
    </Stack>{#if post.body != null}<Stack class={styles.body}>
        <BlogPostBody>{@render showContent(post.body)}</BlogPostBody>
      </Stack>{/if}
  </Flex>
</BlogPostFrame>

<style>
  :global(.yp-block-blog-post-03-columns) {
    flex-wrap: wrap;
    align-items: start;
    gap: calc(var(--spacing) * 6);
  }

  :global(.yp-block-blog-post-03-header) {
    box-sizing: border-box;
    flex: 1 1 16rem;
    min-inline-size: 0;
    background-color: var(--muted);
    border-radius: var(--radius);
    padding: calc(var(--spacing) * 6);
  }

  :global(.yp-block-blog-post-03-label) {
    color: var(--muted-foreground);
    font-size: 0.875rem;
  }

  :global(.yp-block-blog-post-03-byline) {
    flex-direction: column;
    align-items: start;
  }

  :global(.yp-block-blog-post-03-body) {
    flex: 2 1 25rem;
    min-inline-size: 0;
  }
</style>
