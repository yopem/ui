import { Box } from "@registry/providers/base-ui/components/ui/box"
import * as stylex from "@stylexjs/stylex"
import { createContext, useContext } from "react"

import type { GuideName } from "@/pages/_lib/guide-metadata"

import { CopyableCode } from "@/catalog/code-block"
import { GuidePage } from "@/catalog/guide-content"
import { LayoutExamples } from "@/catalog/layout-examples"
import CliContent from "@/content/cli.mdx"
import CliSource from "@/content/cli.mdx?raw"
import GettingStartedContent from "@/content/getting-started.mdx"
import GettingStartedSource from "@/content/getting-started.mdx?raw"
import InstallationContent from "@/content/installation.mdx"
import InstallationSource from "@/content/installation.mdx?raw"
import LayoutContent from "@/content/layout.mdx"
import LayoutSource from "@/content/layout.mdx?raw"
import LintContent from "@/content/lint.mdx"
import LintSource from "@/content/lint.mdx?raw"
import StylingContent from "@/content/styling.mdx"
import StylingSource from "@/content/styling.mdx?raw"
import ThemingContent from "@/content/theming.mdx"
import ThemingSource from "@/content/theming.mdx?raw"

interface ThemeFile {
  path: string
  content: string
  target: string
}

const ThemeSources = createContext<ThemeFile[]>([])

const styles = stylex.create({
  box: { marginBlock: "2rem", minInlineSize: "calc(var(--spacing) * 0)" },
})

export function ThemeFiles() {
  const themeFiles = useContext(ThemeSources)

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

const layoutComponents = { LayoutExamples }

const guides = {
  cli: {
    title: "CLI",
    description:
      "Use CLI commands and options. Preview changes before you overwrite source.",
    Content: CliContent,
    source: CliSource,
  },
  "getting-started": {
    title: "Add your first component",
    description:
      "Set up your project, choose a component, and use it in your app.",
    Content: GettingStartedContent,
    source: GettingStartedSource,
  },
  installation: {
    title: "Installation",
    description:
      "Configure StyleX once, check your build, then add your first component.",
    Content: InstallationContent,
    source: InstallationSource,
  },
  layout: {
    title: "Layout and typography",
    description:
      "Choose a layout or text component. Use its native semantics to build a readable page.",
    Content: LayoutContent,
    source: LayoutSource,
    components: layoutComponents,
  },
  lint: {
    title: "Lint rules",
    description:
      "Check component usage and StyleX styles. Compare examples that pass or fail each rule. Choose its configuration options.",
    Content: LintContent,
    source: LintSource,
  },
  styling: {
    title: "Styling with StyleX",
    description:
      "Create styles with StyleX. Apply them through xstyle after component defaults.",
    Content: StylingContent,
    source: StylingSource,
  },
  theming: {
    title: "Theming",
    description:
      "For most apps, changes to shared tokens are enough. Use xstyle to change styles for individual components. Add the theme runtime only if users need to switch between light, dark, and system modes.",
    Content: ThemingContent,
    source: ThemingSource,
    components: themingComponents,
  },
}

export function Guide({
  name,
  themeFiles,
}: {
  name: GuideName
  themeFiles: ThemeFile[]
}) {
  return (
    <ThemeSources.Provider value={themeFiles}>
      <GuidePage {...guides[name]} pathname={`/docs/${name}`} />
    </ThemeSources.Provider>
  )
}
