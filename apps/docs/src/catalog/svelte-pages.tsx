import type { ReactNode } from "react"

import { Text } from "@registry/components/ui/text"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { List, ListItem } from "@registry/providers/base-ui/components/ui/list"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { SvelteCatalogItem, SvelteSetupPage } from "./svelte-catalog"
import type { getSvelteDocumentation } from "./svelte-documentation"

import { CopyableCode } from "./code-block"
import { DocumentationLayout } from "./docs-layout"
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "./docs-page"
import { docsStyles } from "./docs-styles"
import { ProviderNavigation } from "./provider-navigation"
import {
  svelteCatalogPath,
  svelteInstall,
  svelteRegistryPath,
  svelteSetupCommand,
} from "./svelte-catalog"

const styles = stylex.create({
  preview: {
    borderStyle: "solid",
    borderWidth: 1,
    borderColor: tokens["--card-border"],
    borderRadius: tokens["--radius"],
    padding: "calc(6 * var(--spacing))",
  },
})

export function SvelteComponentPage({
  item,
  data,
  children,
}: {
  item: SvelteCatalogItem
  data: ReturnType<typeof getSvelteDocumentation>
  children: ReactNode
}) {
  const { name, title, description } = item
  const path = `${svelteCatalogPath}/${name}`

  return (
    <DocumentationLayout pathname={path}>
      <DocsPage>
        <DocsTitle>{title}</DocsTitle>
        <DocsDescription>{description}</DocsDescription>
        <DocsBody>
          <ProviderNavigation provider="ark-ui-svelte" name={name} />
          <Heading>Live preview</Heading>
          <Box
            render={<section />}
            aria-label="Live preview"
            xstyle={styles.preview}
          >
            {children}
          </Box>
          <Heading>Installation</Heading>
          <CopyableCode
            code={svelteInstall(data.install)}
            language="sh"
            title={`Install ${title}`}
          />
          <Heading>Usage</Heading>
          <Text>
            Save this example next to the <code>ui</code> directory. Adjust the
            import path if you use a different location.
          </Text>
          <CopyableCode
            code={data.source}
            language="svelte"
            title={`${title} Svelte source`}
          />
          {data.notes.map((note) => (
            <Text key={note}>{note}</Text>
          ))}
          <Heading>API reference</Heading>
          {data.exports.map((part) => (
            <Box key={part.name} render={<section />}>
              <Heading render={<h3>{part.name}</h3>} />
              <Text>{part.description}</Text>
              {part.props.length ? (
                <List>
                  {part.props.map((prop) => (
                    <ListItem key={prop.name}>
                      <code>
                        {prop.name}: {prop.type}
                      </code>{" "}
                      — {prop.description}
                    </ListItem>
                  ))}
                </List>
              ) : null}
            </Box>
          ))}
          <Text>
            <a {...stylex.props(docsStyles.link)} href={`${path}.md`}>
              Markdown
            </a>
            {" · "}
            <a
              {...stylex.props(docsStyles.link)}
              href={`${svelteRegistryPath}/${name}.json`}
            >
              Registry item
            </a>
          </Text>
        </DocsBody>
      </DocsPage>
    </DocumentationLayout>
  )
}

export function SvelteSetupGuide({ guide }: { guide: SvelteSetupPage }) {
  const command = svelteSetupCommand(guide)

  return (
    <DocumentationLayout pathname={guide.url}>
      <DocsPage>
        <DocsTitle>{guide.title}</DocsTitle>
        <DocsDescription>{guide.description}</DocsDescription>
        <DocsBody>
          <Text>{guide.prerequisite}</Text>
          <Heading>Initialize the project</Heading>
          <Text>
            Preview the changes. Then run init without <code>--dry-run</code>.
          </Text>
          <CopyableCode
            code={`${command} --dry-run`}
            language="sh"
            title="Preview setup"
          />
          <CopyableCode
            code={command}
            language="sh"
            title="Initialize Ark UI Svelte"
          />
          <Text>
            Init loads the base CSS in the root layout. It does not add React or
            StyleX.
          </Text>
          <Heading>Add a component</Heading>
          <Text>
            Select an item in the{" "}
            <a {...stylex.props(docsStyles.link)} href={svelteCatalogPath}>
              Ark UI Svelte catalog
            </a>
            . Run the install command on its page.
          </Text>
          <Text>
            Use named imports from the installed{" "}
            <code>components/ui/&lt;name&gt;/index.ts</code> file.
          </Text>
          {guide.name === "astro" ? (
            <>
              <Text>
                Use the Svelte integration. Render the example inside your
                layout. Add a client directive for an interactive example.
              </Text>
              <CopyableCode
                code={
                  '---\nimport Example from "../components/example.svelte"\nimport Layout from "../layouts/layout.astro"\n---\n\n<Layout>\n  <Example client:load />\n</Layout>'
                }
                language="astro"
                title="Astro Svelte example"
              />
            </>
          ) : (
            <Text>
              Import your example in a SvelteKit page. Render it in{" "}
              <code>+page.svelte</code>.
            </Text>
          )}
        </DocsBody>
      </DocsPage>
    </DocumentationLayout>
  )
}
