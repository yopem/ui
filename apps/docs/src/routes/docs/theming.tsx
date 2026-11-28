import { Box } from "@registry/providers/base-ui/components/ui/box"
import * as stylex from "@stylexjs/stylex"
import { createFileRoute } from "@tanstack/react-router"

import { CopyableCode } from "@/catalog/code-block"
import { getDocumentation } from "@/catalog/docs.functions"
import { GuidePage } from "@/catalog/guide-content"
import Content from "@/content/theming.mdx"
import source from "@/content/theming.mdx?raw"
import { createSeo } from "@/lib/seo"

const styles = stylex.create({
  box: { marginBlock: "2rem", minInlineSize: "calc(var(--spacing) * 0)" },
})

export const Route = createFileRoute("/docs/theming")({
  loader: () => getDocumentation({ data: "theme" }),
  head: () =>
    createSeo({
      description:
        "Customize Yopem UI tokens, individual components, and optional light and dark modes.",
      path: "/docs/theming",
      title: "Theming · Yopem UI",
    }),
  component: Theming,
})

function ThemeFiles() {
  const data = Route.useLoaderData()
  const themeFiles = data.files.filter((file) => file.path.startsWith("theme/"))

  return (
    <Box xstyle={styles.box}>
      {themeFiles.map((file) => (
        <CopyableCode
          key={file.path}
          code={file.content}
          header={file.target}
          preview
          title={file.target}
        />
      ))}
    </Box>
  )
}

const themingComponents = { ThemeFiles }

function Theming() {
  return (
    <GuidePage
      title="Theming"
      description="For most apps, changes to shared tokens are enough. Use xstyle to change styles for individual components. Add the theme runtime only if users need to switch between light, dark, and system modes."
      source={source}
      Content={Content}
      components={themingComponents}
    />
  )
}
