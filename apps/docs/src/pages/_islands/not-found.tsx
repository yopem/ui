import { Wrap } from "@registry/components/ui/wrap"
import * as stylex from "@stylexjs/stylex"

import { DocumentationLayout } from "@/catalog/docs-layout"
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from "@/catalog/docs-page"
import { docsStyles } from "@/catalog/docs-styles"

export function NotFound({ description }: { description: string }) {
  return (
    <DocumentationLayout pathname="/404">
      <DocsPage>
        <DocsTitle>Page not found</DocsTitle>
        <DocsDescription>{description}</DocsDescription>
        <DocsBody>
          <Wrap>
            <a href="/components" {...stylex.props(docsStyles.link)}>
              Browse components
            </a>
            <a href="/" {...stylex.props(docsStyles.link)}>
              Return to documentation home
            </a>
          </Wrap>
        </DocsBody>
      </DocsPage>
    </DocumentationLayout>
  )
}
