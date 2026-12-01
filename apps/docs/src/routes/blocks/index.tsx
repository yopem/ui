import { Container } from "@registry/components/ui/container"
import { HStack } from "@registry/components/ui/hstack"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Wrap } from "@registry/components/ui/wrap"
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

const category = z.enum(["header", "footer", "login", "signup", "sidebar"])

const filters = ["all", ...category.options]

const description =
  "Browse live header, footer, login, signup, and sidebar layouts. Open a preview or view its source and installation instructions."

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
  pageContent: { gap: `calc(${tokens["--spacing"]} * 7)` },
  intro: { gap: `calc(${tokens["--spacing"]} * 2)` },
  description: { maxInlineSize: "62ch" },
  filters: { gap: `calc(${tokens["--spacing"]} * 6)` },
  controls: {
    alignItems: "center",
    columnGap: `calc(${tokens["--spacing"]} * 6)`,
    rowGap: `calc(${tokens["--spacing"]} * 3)`,
    paddingBlockEnd: `calc(${tokens["--spacing"]} * 5)`,
    borderBlockEnd: `1px solid ${tokens["--border"]}`,
  },
  provider: {
    borderInlineStart: {
      default: null,
      "@media (min-width: 640px)": `1px solid ${tokens["--border"]}`,
    },
    paddingInlineStart: {
      default: null,
      "@media (min-width: 640px)": `calc(${tokens["--spacing"]} * 6)`,
    },
  },
  providerLabel: { color: tokens["--muted-foreground"], fontSize: "0.875rem" },
  current: { fontWeight: 600, color: tokens["--foreground"] },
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
        <Stack xstyle={styles.pageContent}>
          <Stack xstyle={styles.intro}>
            <Heading render={<h1>Blocks</h1>} />
            <Text xstyle={styles.description}>{description}</Text>
          </Stack>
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
            <Wrap xstyle={styles.controls}>
              <TabsList aria-label="Block type">
                {filters.map((filter) => (
                  <TabsTab key={filter} value={filter}>
                    {filter.charAt(0).toUpperCase() + filter.slice(1)}
                  </TabsTab>
                ))}
              </TabsList>
              <Box
                render={<nav aria-label="Block provider" />}
                xstyle={styles.provider}
              >
                <HStack>
                  <Box render={<span />} xstyle={styles.providerLabel}>
                    Provider
                  </Box>
                  {(
                    [
                      ["base-ui", "Base UI"],
                      ["ark-ui", "Ark UI"],
                    ] as const
                  ).map(([id, label]) => (
                    <Link
                      key={id}
                      to="/blocks"
                      search={{
                        type,
                        provider: id === "ark-ui" ? id : undefined,
                      }}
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
            </Wrap>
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
