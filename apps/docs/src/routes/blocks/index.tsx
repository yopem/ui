import { Container } from "@registry/components/ui/container"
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

import { BlockGalleryCode } from "@/catalog/block-gallery-code"
import { DocumentationLayout } from "@/catalog/docs-layout"
import { SidebarGalleryPreview } from "@/catalog/sidebar-gallery-preview"
import { createSeo } from "@/lib/seo"

const category = z.enum(["login", "signup", "sidebar"])

const filters = ["all", ...category.options]

const description =
  "Browse live login, signup, and sidebar layouts. Open a preview or view its source and installation instructions."

export const Route = createFileRoute("/blocks/")({
  validateSearch: z.object({ type: category.optional().catch(undefined) }),
  head: () =>
    createSeo({ title: "Blocks · Yopem UI", path: "/blocks", description }),
  component: BlocksPage,
})

const styles = stylex.create({
  page: { paddingBlock: "3rem" },
  gallery: { gap: "3rem" },
  preview: {
    display: "block",
    inlineSize: "100%",
    blockSize: "min(44rem, 78svh)",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: tokens["--card-border"],
    borderRadius: tokens["--radius"],
    backgroundColor: tokens["--background"],
  },
  links: { gap: "1rem" },
})

function BlocksPage() {
  const { type } = Route.useSearch()
  const navigate = Route.useNavigate()

  const selected = type ?? "all"

  return (
    <DocumentationLayout navigation={false}>
      <Container xstyle={styles.page}>
        <Stack>
          <Heading render={<h1>Blocks</h1>} />
          <Text>{description}</Text>
          <Tabs
            value={selected}
            onValueChange={(value) => {
              void navigate({
                search: { type: category.safeParse(value).data },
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
                      .map(({ name, description: summary }) => (
                        <Box
                          key={name}
                          render={<section aria-labelledby={`block-${name}`} />}
                        >
                          <Stack>
                            <Heading id={`block-${name}`}>{name}</Heading>
                            <Text>{summary}</Text>
                            {name.startsWith("sidebar-") ? (
                              <SidebarGalleryPreview name={name} />
                            ) : (
                              <iframe
                                title={`${name} preview`}
                                src={`/blocks/${name}`}
                                loading="lazy"
                                {...stylex.props(styles.preview)}
                              />
                            )}
                            <BlockGalleryCode name={name} />
                            <Wrap xstyle={styles.links}>
                              <Link to="/blocks/$name" params={{ name }}>
                                Open {name} preview
                              </Link>
                              <Link to="/components/$name" params={{ name }}>
                                Source and installation
                              </Link>
                              <Link
                                to="/components/ark-ui/$name"
                                params={{ name }}
                              >
                                Ark UI source
                              </Link>
                            </Wrap>
                          </Stack>
                        </Box>
                      ))}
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
