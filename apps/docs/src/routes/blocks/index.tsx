import { Container } from "@registry/components/ui/container"
import { HStack } from "@registry/components/ui/hstack"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { blockItems } from "@registry/items/blocks"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import {
  Tabs,
  TabsList,
  TabsTab,
  TabsPanel,
} from "@registry/providers/base-ui/components/ui/tabs"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { createFileRoute, Link } from "@tanstack/react-router"
import { z } from "zod"

import {
  BlockGalleryCode,
  blockInstallCommand,
} from "@/catalog/block-gallery-code"
import { CopyableCode } from "@/catalog/code-block"
import { DocumentationLayout } from "@/catalog/docs-layout"
import { docsStyles } from "@/catalog/docs-styles"
import { createSeo } from "@/lib/seo"

const category = z.enum(["login", "signup", "sidebar"])

const filters = ["all", ...category.options]

const description =
  "Browse live login, signup, and sidebar layouts. Open a preview or view its source and installation instructions."

export const Route = createFileRoute("/blocks/")({
  validateSearch: z.object({
    type: category.optional().catch(undefined),
    provider: z.literal("ark-ui").optional().catch(undefined),
  }),
  head: () =>
    createSeo({ title: "Blocks · Yopem UI", path: "/blocks", description }),
  component: BlocksPage,
})

const styles = stylex.create({
  page: { paddingBlock: `calc(${tokens["--spacing"]} * 8)` },
  intro: { gap: `calc(${tokens["--spacing"]} * 2)` },
  current: { fontWeight: 600, color: tokens["--foreground"] },
  filters: { gap: `calc(${tokens["--spacing"]} * 6)` },
  gallery: { gap: `calc(${tokens["--spacing"]} * 12)` },
  blockIntro: { gap: tokens["--spacing"] },
})

function BlocksPage() {
  const { type, provider: queryProvider } = Route.useSearch()
  const provider = queryProvider ?? "base-ui"
  const navigate = Route.useNavigate()

  const selected = type ?? "all"

  return (
    <DocumentationLayout navigation={false}>
      <Container xstyle={styles.page}>
        <Stack>
          <Stack xstyle={styles.intro}>
            <Heading render={<h1>Blocks</h1>} />
            <Text>{description}</Text>
          </Stack>
          <Box render={<nav aria-label="Block provider" />}>
            <HStack>
              {(
                [
                  ["base-ui", "Base UI"],
                  ["ark-ui", "Ark UI"],
                ] as const
              ).map(([id, label]) => (
                <Link
                  key={id}
                  to="/blocks"
                  search={{ type, provider: id === "ark-ui" ? id : undefined }}
                  resetScroll={false}
                  aria-current={provider === id ? "page" : undefined}
                  {...stylex.props(
                    docsStyles.link,
                    provider === id && styles.current,
                  )}
                >
                  {label}
                </Link>
              ))}
            </HStack>
          </Box>
          <Tabs
            xstyle={styles.filters}
            value={selected}
            onValueChange={(value) => {
              void navigate({
                search: {
                  provider: queryProvider,
                  type: category.safeParse(value).data,
                },
                resetScroll: false,
              })
            }}
          >
            <TabsList aria-label="Block type">
              {filters.map((filter) => (
                <TabsTab key={filter} value={filter}>
                  {filter.charAt(0).toUpperCase() + filter.slice(1)}
                </TabsTab>
              ))}
            </TabsList>
            {filters.map((filter) => (
              <TabsPanel key={filter} value={filter}>
                {selected === filter && (
                  <Stack xstyle={styles.gallery}>
                    {blockItems
                      .filter(
                        ({ name }) =>
                          filter === "all" || name.startsWith(`${filter}-`),
                      )
                      .map(({ name, description: summary }) => {
                        const previewUrl = `/blocks/${name}${queryProvider ? "?provider=ark-ui" : ""}`

                        return (
                          <Box
                            key={name}
                            render={
                              <section aria-labelledby={`block-${name}`} />
                            }
                          >
                            <Stack>
                              <Stack xstyle={styles.blockIntro}>
                                <Heading id={`block-${name}`}>{name}</Heading>
                                <Text>{summary}</Text>
                              </Stack>
                              <BlockGalleryCode
                                name={name}
                                provider={provider}
                                previewUrl={previewUrl}
                              />

                              <CopyableCode
                                code={blockInstallCommand(name, provider)}
                                title="install command"
                                language="sh"
                              />
                            </Stack>
                          </Box>
                        )
                      })}
                  </Stack>
                )}
              </TabsPanel>
            ))}
          </Tabs>
        </Stack>
      </Container>
    </DocumentationLayout>
  )
}
