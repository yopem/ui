<script module lang="ts">
  import type { Snippet } from "svelte"
  import { Figcaption } from "@registry/providers/ark-ui-svelte/components/ui/figcaption/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import type { BlogPostEntry } from "./blog-post-shared"
  import "./blog-post-shared.css"
  import BlogPostBody from "./blog-post-body.svelte"
  import BlogPostByline from "./blog-post-byline.svelte"
  import BlogPostFrame from "./blog-post-frame.svelte"
  import BlogPostIntro from "./blog-post-intro.svelte"

  type CoverPost = BlogPostEntry & {
    cover?: Snippet | string
    caption?: string
  }

  const styles = {
    content: "yp-block-blog-post-02-content",
    intro: "yp-block-blog-post-02-intro",
    byline: "yp-block-blog-post-02-byline",
    figure: "yp-block-blog-post-02-figure",
    artwork: "yp-block-blog-post-02-artwork",
    river: "yp-block-blog-post-02-river",
    route: "yp-block-blog-post-02-route",
    stop: "yp-block-blog-post-02-stop",
    caption: "yp-block-blog-post-02-caption",
  }
</script>

<script lang="ts">
  const example: CoverPost = {
    title: "Follow the river to the ferry",
    description:
      "Three stops on a walk from the rail bridge to the east landing.",
    author: "Nadia Moss",
    dateTime: "2026-06-19",
    dateLabel: "June 19, 2026",
    cover: content1,
    caption: "Map sketch of the path along the river.",
    body: content2,
  }

  let { post = example }: { post?: CoverPost } = $props()
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

{#snippet content1()}
  <svg aria-hidden="true" viewBox="0 0 720 250" class={styles.artwork}>
    <path
      d="M0 150C100 148 158 78 245 81S399 211 499 211 633 116 720 111V64C613 70 569 157 491 156S339 29 246 25 83 106 0 104Z"
      class={styles.river}
    /><path
      d="M110 179C168 158 205 126 262 130S402 235 492 232 594 203 622 181"
      class={styles.route}
    /><circle cx="110" cy="179" r="8" class={styles.stop} /><circle
      cx="317"
      cy="149"
      r="8"
      class={styles.stop}
    /><circle cx="622" cy="181" r="8" class={styles.stop} />
  </svg>
{/snippet}

{#snippet content2()}
  <Text>
    Start at the rail bridge and follow the path past the boat sheds. The first
    bench faces the water. At low tide you can see the stone steps of the old
    landing.
  </Text><Text>
    Keep to the river after the boat sheds. The path turns east at the last
    bench and ends at the ferry gate.
  </Text>
{/snippet}

<BlogPostFrame>
  <Stack class={styles.content}>
    <BlogPostIntro {post} class={styles.intro} /><BlogPostByline
      {post}
      class={styles.byline}
    />{#if post.cover != null}<figure class={styles.figure}>
        {@render showContent(post.cover)}{#if post.caption}<Figcaption
            class={styles.caption}
          >
            {post.caption}
          </Figcaption>{/if}
      </figure>{/if}<BlogPostBody>
      {@render showContent(post.body)}
    </BlogPostBody>
  </Stack>
</BlogPostFrame>

<style>
  :global(.yp-block-blog-post-02-content) {
    align-items: center;
    gap: calc(var(--spacing) * 6);
  }

  :global(.yp-block-blog-post-02-intro) {
    align-items: center;
    text-align: center;
  }

  :global(.yp-block-blog-post-02-byline) {
    justify-content: center;
  }

  :global(.yp-block-blog-post-02-figure) {
    inline-size: 100%;
    min-inline-size: 0;
    margin: 0;
  }

  :global(.yp-block-blog-post-02-artwork) {
    display: block;
    inline-size: 100%;
    block-size: auto;
    border-radius: var(--radius);
    background-color: var(--muted);
  }

  :global(.yp-block-blog-post-02-river) {
    fill: var(--border);
  }

  :global(.yp-block-blog-post-02-route) {
    fill: none;
    stroke: var(--accent-solid);
    stroke-width: 4px;
  }

  :global(.yp-block-blog-post-02-stop) {
    fill: var(--background);
    stroke: var(--accent-solid);
    stroke-width: 4px;
  }

  :global(.yp-block-blog-post-02-caption) {
    margin-block-start: calc(var(--spacing) * 2);
  }
</style>
