export interface FeedItem {
  id: string
  title: string
  summary: string
  author: string
  dateTime: string
  dateLabel: string
  href?: string
}

export interface FeedProps {
  title?: string
  items?: readonly FeedItem[]
}

export const feedStyles = {
  list: "yp-block-feed-shared-feed-styles-list",
  surface: "yp-block-feed-shared-feed-styles-surface",
  tight: "yp-block-feed-shared-feed-styles-tight",
  meta: "yp-block-feed-shared-feed-styles-meta",
}

export const styles = {
  root: "yp-block-feed-shared-root",
  title: "yp-block-feed-shared-title",
  link: "yp-block-feed-shared-link",
}
