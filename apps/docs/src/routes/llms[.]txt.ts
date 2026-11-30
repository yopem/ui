import { createFileRoute } from "@tanstack/react-router"

import { catalog } from "@/catalog/components"
import { guidePages } from "@/catalog/docs-data"
import { createLlms, textResponse } from "@/lib/plain-text"
import { siteOrigin } from "@/lib/seo"

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () =>
        textResponse(`${createLlms(siteOrigin, guidePages, catalog)}
## Media, lists, and semantic text

AspectRatio renders a div with CSS aspectRatio. Its optional numeric ratio defaults to 16 / 9.
Nonpositive and nonfinite ratios use the default. AspectRatio does not clip or automatically size children.
List renders ul by default. For ordered lists, use List render={<ol />} with Base UI.
With Ark UI, use List asChild with one ol child.
Put native start and reversed attributes on the ol.
Import List and ListItem from @/components/ui/list. ListItem renders li.
Strong renders semantic strong with weight 600 and inherits surrounding typography.
Figcaption renders semantic figcaption with muted text, 0.875rem font size, and 1.5 line height.
Place Figcaption inside a figure. Compose Box with render={<figure />} for Base UI or asChild for Ark UI.
There is no Figure primitive.
These components accept StyleX xstyle, className, native attributes, events, and refs.
These component recommendations do not expand the lint rule's supported native tags.
`),
    },
  },
})
