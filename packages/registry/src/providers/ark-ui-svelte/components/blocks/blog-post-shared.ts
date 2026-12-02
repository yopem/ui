import type { Snippet } from "svelte"

export interface BlogPostEntry {
  title: string
  description: string
  author: string
  dateTime: string
  dateLabel: string
  body?: Snippet | string
}

export const styles = {
  article: "yp-block-blog-post-shared-article",
  intro: "yp-block-blog-post-shared-intro",
  title: "yp-block-blog-post-shared-title",
  description: "yp-block-blog-post-shared-description",
  meta: "yp-block-blog-post-shared-meta",
  body: "yp-block-blog-post-shared-body",
}
