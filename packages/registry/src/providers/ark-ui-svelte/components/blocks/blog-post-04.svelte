<script module lang="ts">
  import type { Snippet } from "svelte"
  import { Blockquote } from "@registry/providers/ark-ui-svelte/components/ui/blockquote/index"
  import { Figcaption } from "@registry/providers/ark-ui-svelte/components/ui/figcaption/index"
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { BlogPostEntry } from "./blog-post-shared"
  import "./blog-post-shared.css"
  import BlogPostBody from "./blog-post-body.svelte"
  import BlogPostByline from "./blog-post-byline.svelte"
  import BlogPostFrame from "./blog-post-frame.svelte"
  import BlogPostIntro from "./blog-post-intro.svelte"

  type InterviewPost = BlogPostEntry & {
    quote?: { text: string; attribution?: string }
  }

  const styles = {
    content: "yp-block-blog-post-04-content",
    columns: "yp-block-blog-post-04-columns",
    body: "yp-block-blog-post-04-body",
    figure: "yp-block-blog-post-04-figure",
    quote: "yp-block-blog-post-04-quote",
    attribution: "yp-block-blog-post-04-attribution",
  }
</script>

<script lang="ts">
  const example: InterviewPost = {
    title: "Bring the broken lamp",
    description:
      "A repair volunteer explains what happens at the Saturday table.",
    author: "Tari Okafor",
    dateTime: "2026-06-16",
    dateLabel: "June 16, 2026",
    quote: {
      text: "We show you what we check, so you know where to start next time.",
      attribution: "Jo Sato, repair volunteer",
    },
    body: content1,
  }

  let { post = example }: { post?: InterviewPost } = $props()
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

{#snippet content1()}
  <Text>
    Jo works at the first table inside the hall. There is a tray for small parts
    and a second chair for the person who brought the item.
  </Text><Text>
    Tell the volunteer when the item last worked and what changed. If you have
    the manual or a loose part, bring it with you.
  </Text>
{/snippet}

<BlogPostFrame>
  <Stack class={styles.content}>
    <Stack><BlogPostIntro {post} /><BlogPostByline {post} /></Stack><Flex
      class={styles.columns}
    >
      {#if post.body != null}<Stack class={styles.body}>
          <BlogPostBody>{@render showContent(post.body)}</BlogPostBody>
        </Stack>{/if}{#if post.quote}<figure class={styles.figure}>
          <Blockquote class={styles.quote}>
            {post.quote.text}
          </Blockquote>{#if post.quote.attribution}<Figcaption
              class={styles.attribution}
            >
              {post.quote.attribution}
            </Figcaption>{/if}
        </figure>{/if}
    </Flex>
  </Stack>
</BlogPostFrame>

<style>
  :global(.yp-block-blog-post-04-content) {
    gap: calc(var(--spacing) * 7);
  }

  :global(.yp-block-blog-post-04-columns) {
    flex-wrap: wrap;
    align-items: start;
    gap: calc(var(--spacing) * 6);
  }

  :global(.yp-block-blog-post-04-body) {
    flex: 2 1 24rem;
    min-inline-size: 0;
  }

  :global(.yp-block-blog-post-04-figure) {
    flex: 1 1 14rem;
    margin: 0;
    min-inline-size: 0;
  }

  :global(.yp-block-blog-post-04-quote) {
    font-size: 1.375rem;
    line-height: 1.4;
    margin-block: 0;
  }

  :global(.yp-block-blog-post-04-attribution) {
    margin-block-start: calc(var(--spacing) * 2);
  }
</style>
