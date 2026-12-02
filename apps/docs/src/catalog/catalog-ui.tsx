"use client"

import { Flex } from "@registry/components/ui/flex"
import { Text } from "@registry/components/ui/text"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { ScrollArea } from "@registry/providers/base-ui/components/ui/scroll-area"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { Suspense } from "react"

import type { CatalogPreview } from "./components"

import { CopyableCode } from "./code-block"

const styles = stylex.create({
  section: { marginBlock: "2rem", minInlineSize: "calc(var(--spacing) * 0)" },
  h3: { marginBlock: "0 0.75rem", scrollMarginBlockStart: "6rem" },
  description: { marginBlockEnd: "1rem" },
  scrollArea: {
    backgroundColor: tokens["--sidebar"],
    borderColor: tokens["--border"],
    borderRadius: tokens["--radius"],
    borderStyle: "solid",
    borderWidth: 1,
    minBlockSize: "12rem",
    borderEndStartRadius: 0,
    borderEndEndRadius: 0,
  },
  flex: {
    alignItems: "center",
    display: "flex",
    gap: "1rem",
    justifyContent: "center",
    minBlockSize: "14rem",
    paddingBlock: "2rem",
    paddingInline: "1.5rem",
  },
})

const previewHelpers = Object.entries(
  import.meta.glob<string>("../hooks/*.ts", {
    query: "?raw",
    import: "default",
    eager: true,
  }),
).map(([path, content]) => ({
  name: path.replace("../hooks/", "@/hooks/").replace(/\.ts$/, ""),
  path: path.replace("../hooks/", "src/hooks/"),
  content,
}))

export function PreviewPanel({
  description,
  id,
  preview,
  source,
}: {
  description?: string
  id?: string
  preview: CatalogPreview
  source: string
}) {
  const Preview = preview.component

  return (
    <Box render={<section />} xstyle={styles.section}>
      <Heading render={<h3>{preview.title}</h3>} id={id} xstyle={styles.h3} />
      {description ? (
        <Text xstyle={styles.description}>{description}</Text>
      ) : null}
      <ScrollArea
        xstyle={styles.scrollArea}
        aria-label={`${preview.title} live preview`}
        clampContentMinWidth={false}
        overscrollContain
      >
        <Flex xstyle={styles.flex}>
          <Suspense fallback={null}>
            <Preview />
          </Suspense>
        </Flex>
      </ScrollArea>
      <PreviewSource name={preview.title} source={source} />
    </Box>
  )
}

export function PreviewSource({
  name,
  source,
}: {
  name: string
  source: string
}) {
  return (
    <>
      <CopyableCode code={source} preview title={`${name} source`} />
      {previewHelpers.map((helper) =>
        source.includes(helper.name) ? (
          <CopyableCode
            key={helper.path}
            code={helper.content}
            preview
            title={helper.path}
          />
        ) : null,
      )}
    </>
  )
}
