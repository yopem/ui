import { Container } from "@registry/components/ui/container"
import { Grid } from "@registry/components/ui/grid"
import { HStack } from "@registry/components/ui/hstack"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { blockItems } from "@registry/items/blocks"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { ScrollArea } from "@registry/providers/base-ui/components/ui/scroll-area"
import {
  Tabs,
  TabsList,
  TabsTab,
  TabsPanel,
} from "@registry/providers/base-ui/components/ui/tabs"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import {
  useState,
  type ComponentProps,
  type MouseEvent,
  type PointerEvent,
} from "react"
import { z } from "zod"

import { BlockGalleryCode } from "@/catalog/block-gallery-code"
import { blockInstallCommand } from "@/catalog/block-install-command"
import { CopyableCode } from "@/catalog/code-block"
import { DocumentationLayout } from "@/catalog/docs-layout"
import { docsStyles } from "@/catalog/docs-styles"
import { navigateBlockSearch, useBlockSearch } from "@/pages/_lib/block-search"

const category = z.enum([
  "header",
  "footer",
  "login",
  "signup",
  "sidebar",
  "pricing",
  "profile",
  "onboarding",
  "feed",
  "blog-post",
  "account",
  "notification",
  "security",
  "billing",
  "team",
  "member",
  "customer",
  "project",
  "file",
  "integration",
])

const filters = ["all", ...category.options]

const galleryItems = blockItems.map(({ name, description: summary }) => ({
  previewParams: { name },
  summary,
}))

type TabValue = Parameters<
  NonNullable<ComponentProps<typeof Tabs>["onValueChange"]>
>[0]

type BlockType = z.infer<typeof category>

const providerLinks = [
  ["base-ui", "Base UI"],
  ["ark-ui", "Ark UI"],
] as const

function blockGalleryUrl(type: BlockType | undefined, provider: string | null) {
  const query = new URLSearchParams()

  if (type) query.set("type", type)

  if (provider === "ark-ui") query.set("provider", provider)

  return query.size ? `/blocks?${query}` : "/blocks"
}

function selectBlockCategory(value: TabValue) {
  const provider = new URLSearchParams(window.location.search).get("provider")
  navigateBlockSearch(blockGalleryUrl(category.safeParse(value).data, provider))
}

function selectBlockProvider(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.shiftKey
  )
    return

  event.preventDefault()
  navigateBlockSearch(event.currentTarget.pathname + event.currentTarget.search)
}

const categoryScrollbarGutter = "0.625rem"

const styles = stylex.create({
  page: { paddingBlock: `calc(${tokens["--spacing"]} * 8)` },
  pageContent: { gap: `calc(${tokens["--spacing"]} * 7)` },
  intro: { gap: `calc(${tokens["--spacing"]} * 2)` },
  description: { maxInlineSize: "62ch" },
  filters: { gap: `calc(${tokens["--spacing"]} * 6)` },
  controls: {
    alignItems: "center",
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      "@media (min-width: 640px)": "minmax(0, 1fr) auto",
    },
    columnGap: `calc(${tokens["--spacing"]} * 6)`,
    rowGap: `calc(${tokens["--spacing"]} * 3)`,
    paddingBlockEnd: `calc(${tokens["--spacing"]} * 5)`,
    borderBlockEnd: `1px solid ${tokens["--border"]}`,
  },
  categoryScroll: {
    blockSize: "auto",
    minInlineSize: 0,
    paddingBlockEnd: {
      default: null,
      "[data-has-overflow-x]": categoryScrollbarGutter,
    },
    marginBlockEnd: {
      default: null,
      "@media (min-width: 640px)": {
        default: null,
        "[data-has-overflow-x]": `calc(-1 * ${categoryScrollbarGutter})`,
      },
    },
  },
  categoryList: {
    contain: { default: null, "@media (min-width: 640px)": "inline-size" },
    inlineSize: { default: "max-content", "@media (min-width: 640px)": "100%" },
    flexWrap: "nowrap",
    justifyContent: "flex-start",
    "::after": {
      blockSize: "1px",
      content: { default: null, "@media (min-width: 640px)": '""' },
      flexShrink: 0,
      inlineSize: tokens["--spacing"],
    },
  },
  categoryTab: { flexGrow: 0, scrollMarginInlineEnd: tokens["--spacing"] },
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

interface CategoryPress {
  pointerId: number
  tab: HTMLButtonElement
  viewport: HTMLElement
  x: number
  y: number
  scrollLeft: number
  phase: "pressed" | "dragging" | "released" | "blocked"
}

function createCategoryEvents() {
  let press: CategoryPress | null = null

  function startPress(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || event.button !== 0) return

    press = null

    const tab =
      event.target instanceof Element
        ? event.target.closest<HTMLButtonElement>('button[role="tab"]')
        : null

    const viewport = event.currentTarget.closest<HTMLElement>(
      '[data-slot="scroll-area-viewport"]',
    )

    if (!tab || !viewport || viewport.scrollWidth <= viewport.clientWidth)
      return

    event.preventDefault()
    tab.setPointerCapture(event.pointerId)
    press = {
      pointerId: event.pointerId,
      tab,
      viewport,
      x: event.clientX,
      y: event.clientY,
      scrollLeft: viewport.scrollLeft,
      phase: "pressed",
    }
  }

  function movePress(event: PointerEvent<HTMLDivElement>) {
    const current = press

    if (
      current?.pointerId !== event.pointerId ||
      (current.phase !== "pressed" && current.phase !== "dragging")
    )
      return

    const dx = event.clientX - current.x
    const dy = event.clientY - current.y

    if (current.phase === "pressed" && Math.max(Math.abs(dx), Math.abs(dy)) < 5)
      return

    current.phase = "dragging"
    current.viewport.scrollLeft = current.scrollLeft - dx
  }

  function finishPress(event: PointerEvent<HTMLDivElement>) {
    const current = press

    if (
      current?.pointerId !== event.pointerId ||
      (current.phase !== "pressed" && current.phase !== "dragging")
    )
      return

    current.phase =
      event.type === "pointerup" &&
      current.phase === "pressed" &&
      current.tab.contains(
        current.tab.ownerDocument.elementFromPoint(
          event.clientX,
          event.clientY,
        ),
      )
        ? "released"
        : "blocked"
  }

  function finishClick(event: MouseEvent<HTMLDivElement>) {
    const current = press

    if (
      !current ||
      event.detail === 0 ||
      (event.nativeEvent instanceof globalThis.PointerEvent &&
        event.nativeEvent.pointerType !== "mouse") ||
      !(event.target instanceof Node) ||
      !current.tab.contains(event.target)
    )
      return

    press = null

    if (current.phase === "released") {
      current.tab.focus({ preventScroll: true })
    } else {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  return {
    onPointerDownCapture: startPress,
    onPointerMove: movePress,
    onPointerUp: finishPress,
    onPointerCancel: finishPress,
    onLostPointerCapture: finishPress,
    onClickCapture: finishClick,
  }
}

export function BlockCategoryTabs() {
  const [events] = useState(createCategoryEvents)

  return (
    <TabsList
      aria-label="Block type"
      activateOnFocus={false}
      xstyle={styles.categoryList}
      {...events}
    >
      {filters.map((filter) => (
        <TabsTab key={filter} value={filter} xstyle={styles.categoryTab}>
          {filter === "blog-post"
            ? "Blog Post"
            : filter.charAt(0).toUpperCase() + filter.slice(1)}
        </TabsTab>
      ))}
    </TabsList>
  )
}

export function BlockGallery({ description }: { description: string }) {
  const search = useBlockSearch()
  const query = new URLSearchParams(search ?? "")
  const type = category.safeParse(query.get("type")).data
  const provider = query.get("provider") === "ark-ui" ? "ark-ui" : "base-ui"
  const selected = type ?? "all"

  return (
    <DocumentationLayout navigation={false} pathname="/blocks">
      <Container xstyle={styles.page}>
        <Stack xstyle={styles.pageContent}>
          <Stack xstyle={styles.intro}>
            <Heading render={<h1>Blocks</h1>} />
            <Text xstyle={styles.description}>{description}</Text>
          </Stack>
          <Tabs
            xstyle={styles.filters}
            value={selected}
            onValueChange={selectBlockCategory}
          >
            <Grid xstyle={styles.controls}>
              <ScrollArea
                aria-label="Block categories"
                data-block-category-scroll=""
                persistentHorizontalScrollbar
                overscrollContain
                scrollFade
                xstyle={styles.categoryScroll}
              >
                <BlockCategoryTabs />
              </ScrollArea>
              <Box
                render={<nav aria-label="Block provider" />}
                xstyle={styles.provider}
              >
                <HStack>
                  <Box render={<span />} xstyle={styles.providerLabel}>
                    Provider
                  </Box>
                  {providerLinks.map(([id, label]) => (
                    <a
                      key={id}
                      href={blockGalleryUrl(type, id)}
                      onClick={selectBlockProvider}
                      aria-current={provider === id ? "page" : undefined}
                      {...stylex.props(
                        docsStyles.link,
                        provider === id && styles.current,
                      )}
                    >
                      {label}
                    </a>
                  ))}
                </HStack>
              </Box>
            </Grid>
            {filters.map((filter) => (
              <TabsPanel key={filter} value={filter}>
                {selected === filter && (
                  <Stack xstyle={styles.gallery}>
                    {galleryItems
                      .filter(
                        ({ previewParams: { name } }) =>
                          filter === "all" || name.startsWith(`${filter}-`),
                      )
                      .map(({ previewParams, summary }) => {
                        const { name } = previewParams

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
                                previewParams={previewParams}
                                provider={provider}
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
