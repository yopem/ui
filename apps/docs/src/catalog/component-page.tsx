import type { FunctionComponent, SyntheticEvent } from "react"

import { Box } from "@registry/components/ui/box"
import { Heading } from "@registry/components/ui/heading"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { Link, notFound } from "@tanstack/react-router"
import { useState } from "react"

import { ApiReference } from "@/catalog/api-reference"
import { PreviewPanel } from "@/catalog/catalog-ui"
import { CopyableCode } from "@/catalog/code-block"
import { createCatalogPreview, getCatalogItem } from "@/catalog/components"
import { DocumentationLayout } from "@/catalog/docs-layout"
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from "@/catalog/docs-page"
import { docsStyles } from "@/catalog/docs-styles"
import { getDocumentation } from "@/catalog/docs.functions"
import { messageExampleDetails } from "@/catalog/message-example-details"
import { createSeo } from "@/lib/seo"

import type { ComponentProvider } from "./provider"

import { componentPath, initCommand } from "./provider"
import { ProviderNavigation } from "./provider-navigation"

const styles = stylex.create({
  h2: {
    fontFamily: tokens["--font-heading"],
    fontSize: "1.5rem",
    fontWeight: 650,
    letterSpacing: "-0.025em",
    lineHeight: 1.3,
    marginBlockStart: "3rem",
    marginBlockEnd: "1rem",
    scrollMarginBlockStart: "6rem",
  },
  paragraph: { fontSize: "inherit", marginBlock: "1rem", lineHeight: 1.8 },
  h22: {
    fontFamily: tokens["--font-heading"],
    fontSize: "1.5rem",
    fontWeight: 650,
    letterSpacing: "-0.025em",
    lineHeight: 1.3,
    marginBlockStart: "3rem",
    marginBlockEnd: "1rem",
    scrollMarginBlockStart: "6rem",
  },
  paragraph2: { fontSize: "inherit", marginBlock: "1rem", lineHeight: 1.8 },
  paragraph3: { fontSize: "inherit", marginBlock: "1rem", lineHeight: 1.8 },
  h23: {
    fontFamily: tokens["--font-heading"],
    fontSize: "1.5rem",
    fontWeight: 650,
    letterSpacing: "-0.025em",
    lineHeight: 1.3,
    marginBlockStart: "3rem",
    marginBlockEnd: "1rem",
    scrollMarginBlockStart: "6rem",
  },
  paragraph6: { fontSize: "inherit", marginBlock: "1rem", lineHeight: 1.8 },
  h24: {
    fontFamily: tokens["--font-heading"],
    fontSize: "1.5rem",
    fontWeight: 650,
    letterSpacing: "-0.025em",
    lineHeight: 1.3,
    marginBlockStart: "3rem",
    marginBlockEnd: "1rem",
    scrollMarginBlockStart: "6rem",
  },
  paragraph7: { fontSize: "inherit", marginBlock: "1rem", lineHeight: 1.8 },
  paragraph8: { fontSize: "inherit", marginBlock: "1rem", lineHeight: 1.8 },
  h25: {
    fontFamily: tokens["--font-heading"],
    fontSize: "1.5rem",
    fontWeight: 650,
    letterSpacing: "-0.025em",
    lineHeight: 1.3,
    marginBlockStart: "3rem",
    marginBlockEnd: "1rem",
    scrollMarginBlockStart: "6rem",
  },
  paragraph9: { fontSize: "inherit", marginBlock: "1rem", lineHeight: 1.8 },
  details: {
    borderColor: tokens["--border"],
    borderStyle: "solid",
    borderWidth: 1,
    borderRadius: tokens["--radius-md"],
    paddingBlock: "1rem",
    paddingInline: "1rem",
    marginBlock: "1rem",
  },
  summary: {
    cursor: "pointer",
    fontWeight: 600,
    borderRadius: tokens["--radius-md"],
    outlineColor: {
      ":is(:focus-visible, [data-focus-visible])": tokens["--ring"],
    },
    outlineStyle: { ":is(:focus-visible, [data-focus-visible])": "solid" },
    outlineWidth: { ":is(:focus-visible, [data-focus-visible])": 2 },
    outlineOffset: { ":is(:focus-visible, [data-focus-visible])": 4 },
  },
})

const exampleModules = import.meta.glob<{ Preview: FunctionComponent }>([
  "./message-examples/*.tsx",
  "./ark-message-examples/*.tsx",
])

const examplePreviews = new Map(
  Object.entries(exampleModules).flatMap(([path, load]) => {
    const example = messageExampleDetails.find(({ id }) =>
      path.endsWith(`/${id}.tsx`),
    )

    return example
      ? [[path, createCatalogPreview(load, example.title)] as const]
      : []
  }),
)

function getExamplePreview(id: string, provider: ComponentProvider) {
  const directory =
    provider === "ark-ui" ? "ark-message-examples" : "message-examples"

  const preview = examplePreviews.get(`./${directory}/${id}.tsx`)

  if (!preview) throw new Error(`Missing live example: ${id}`)

  return preview
}

export async function loadComponent(name: string, provider: ComponentProvider) {
  const item = getCatalogItem(name, provider)

  if (!item) throw notFound()

  const [documentation] = await Promise.all([
    getDocumentation({ data: name, provider }),
    item.preview?.component.preload?.(),
  ])

  await Promise.all(
    documentation.examples
      .map(({ id }) => getExamplePreview(id, provider).component.preload?.())
      .filter((pending) => pending !== undefined),
  )

  return documentation
}

export function componentHead(name: string, provider: ComponentProvider) {
  const title = getCatalogItem(name)?.title ?? "Component"
  const suffix = provider === "ark-ui" ? " · Ark UI" : ""

  return createSeo({
    description: `${title} source, preview, usage, and API reference for React and StyleX${suffix}.`,
    path: componentPath(`/components/${name}`, provider),
    title: `${title}${suffix} · Yopem UI`,
  })
}

const introToc = [
  { title: "Overview", url: "#overview", depth: 2 },
  { title: "Preview", url: "#preview", depth: 2 },
  { title: "Installation", url: "#installation", depth: 2 },
  { title: "Usage", url: "#usage", depth: 2 },
]

const apiToc = { title: "API reference", url: "#api-reference", depth: 2 }

const toc = [...introToc, apiToc]

const messageToc = [
  ...introToc,
  { title: "Examples", url: "#examples", depth: 2 },
  ...messageExampleDetails.map(({ id, title }) => ({
    title,
    url: `#${id}`,
    depth: 3,
  })),
  apiToc,
]

export function ComponentPage({
  data,
  name,
  provider,
}: {
  data: Awaited<ReturnType<typeof loadComponent>>
  name: string
  provider: ComponentProvider
}) {
  const item = getCatalogItem(name, provider)

  if (!item) return <MissingComponent />

  return (
    <DocumentationLayout>
      <DocsPage toc={data.examples.length ? messageToc : toc}>
        <DocsTitle>{item.title}</DocsTitle>
        <DocsDescription>{data.description}</DocsDescription>
        <DocsBody>
          <ProviderNavigation name={name} provider={provider} />
          <Heading
            render={<h2>Overview</h2>}
            xstyle={styles.h2}
            id="overview"
          />
          <Text xstyle={styles.paragraph}>
            Copy the source into your project. Import the parts that you need.
            Styles use local StyleX declarations and shared theme tokens. You
            can change the source without a wrapper or replacement package.
          </Text>
          <Heading render={<h2>Preview</h2>} xstyle={styles.h23} id="preview" />
          {item.preview && data.previewSource ? (
            <PreviewPanel preview={item.preview} source={data.previewSource} />
          ) : (
            <Text xstyle={styles.paragraph6}>
              {data.usage
                ? `Start with the ${item.title} example in Usage below.`
                : "No live preview is available."}
            </Text>
          )}
          <Heading
            render={<h2>Installation</h2>}
            xstyle={styles.h22}
            id="installation"
          />
          <Text xstyle={styles.paragraph2}>
            Run the init command from your project root first. The CLI
            configures StyleX and installs shared files and dependencies.
          </Text>
          <CopyableCode
            language="shellscript"
            code={initCommand(provider)}
            title="Initialize StyleX project with CLI"
          />
          <CopyableCode
            language="shellscript"
            code={data.installNames
              .map(
                (installName) => `bunx --bun @yopem-ui/cli add ${installName}`,
              )
              .join("\n")}
            title={`Install ${item.title} with CLI`}
          />
          <Text xstyle={styles.paragraph3}>
            Run from your project root. The CLI installs required components,
            shared files, and packages. Previews may need additional components.
            The CLI keeps existing files.
          </Text>

          <Heading render={<h2>Usage</h2>} xstyle={styles.h24} id="usage" />
          {data.notes.map((note) => (
            <Text xstyle={styles.paragraph7} key={note}>
              {note}
            </Text>
          ))}
          <Text xstyle={styles.paragraph8}>
            Import from the local file installed by the CLI.
          </Text>
          {provider === "ark-ui" && data.previewSource ? (
            <Text xstyle={styles.paragraph8}>
              Open the <a href="#preview">preview source</a> for a copyable
              example.
            </Text>
          ) : data.usage ? (
            <CopyableCode code={data.usage} title={`${item.title} usage`} />
          ) : (
            <Text xstyle={styles.paragraph8}>
              Open the API reference to see available parts and props.
            </Text>
          )}
          {data.examples.length ? (
            <>
              <Heading
                render={<h2>Examples</h2>}
                xstyle={styles.h24}
                id="examples"
              />
              {data.sharedExampleSource ? (
                <Text xstyle={styles.paragraph8}>
                  Copy the example you want to use. Copy the{" "}
                  <a href="#shared-example-source">shared source</a> into the
                  same directory.
                </Text>
              ) : null}
              {data.examples.map((example) => (
                <PreviewPanel
                  key={example.id}
                  id={example.id}
                  description={example.description}
                  preview={getExamplePreview(example.id, provider)}
                  source={example.source}
                />
              ))}
              {data.sharedExampleSource ? (
                <>
                  <Heading
                    render={<h3>Shared example source</h3>}
                    id="shared-example-source"
                  />
                  <Text xstyle={styles.paragraph8}>
                    Save this file as <code>message-demo-parts.tsx</code>.
                  </Text>
                  <CopyableCode
                    code={data.sharedExampleSource}
                    title="message-demo-parts.tsx"
                  />
                </>
              ) : null}
            </>
          ) : null}
          <Heading
            render={<h2>API reference</h2>}
            xstyle={styles.h25}
            id="api-reference"
          />
          <Text xstyle={styles.paragraph9}>
            The generator reads the component TypeScript source. Only component
            and {provider === "ark-ui" ? "Ark UI" : "Base UI"} props appear
            below. The Required column shows whether you must supply a property.
            It does not mean you must use the component.
          </Text>
          <ComponentApi key={`${provider}:${name}`} parts={data.api} />
        </DocsBody>
      </DocsPage>
    </DocumentationLayout>
  )
}

function ComponentApi({
  parts,
}: {
  parts: Parameters<typeof ApiReference>[0]["parts"]
}) {
  const [open, setOpen] = useState(false)

  const handleToggle = useEventCallback(
    (event: SyntheticEvent<HTMLDetailsElement>) => {
      return setOpen(event.currentTarget.open)
    },
  )

  return (
    <Box render={<details onToggle={handleToggle} />} xstyle={styles.details}>
      <Box
        render={<summary>View API reference</summary>}
        xstyle={styles.summary}
      />
      {open ? <ApiReference parts={parts} /> : null}
    </Box>
  )
}

export function MissingComponent() {
  return (
    <DocumentationLayout>
      <DocsPage>
        <DocsTitle>Component not found</DocsTitle>
        <DocsBody>
          <Link {...stylex.props(docsStyles.link)} to="/components">
            Browse components
          </Link>
        </DocsBody>
      </DocsPage>
    </DocumentationLayout>
  )
}
