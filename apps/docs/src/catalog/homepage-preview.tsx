"use client"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { blockItems } from "@registry/items/blocks"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import {
  Dialog,
  DialogTrigger,
  DialogPopup,
  DialogTitle,
  DialogPanel,
} from "@registry/providers/base-ui/components/ui/dialog"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@registry/providers/base-ui/components/ui/sidebar"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { Link } from "@tanstack/react-router"
import { BookOpenIcon, PackageIcon } from "lucide-react"

import type { CatalogItem } from "./components"

import { ChartThumbnail } from "./chart-examples/thumbnail"
import { Preview as FileUploadPreview } from "./previews/base-ui/file-upload"
import { Preview as FramePreview } from "./previews/base-ui/frame"
import { Preview as MessageThumbnail } from "./previews/base-ui/message"
import { Preview as ProsePreview } from "./previews/base-ui/prose"

const styles = stylex.create({
  blockPopup: { inlineSize: "min(64rem, 94vw)", maxInlineSize: "94vw" },
  pageHeading: { fontSize: "2.25rem" },
  sectionHeading: { fontSize: "1.5rem" },
  subsectionHeading: { fontSize: "1.25rem" },
  sidebar: { inlineSize: "100%", maxInlineSize: "14rem", minBlockSize: 0 },
  sidebarProvider: {
    inlineSize: "100%",
    justifyContent: "center",
    maxInlineSize: "14rem",
    minBlockSize: 0,
  },
  sidebarTitle: {
    color: tokens["--foreground"],
    fontSize: "0.875rem",
    fontWeight: 500,
    paddingInline: "0.5rem",
  },
})

export function HomepagePreview({ item }: { item: CatalogItem }) {
  if (item.slug === "chart") return <ChartThumbnail />

  if (item.slug === "file-upload") return <FileUploadPreview embedded />

  if (item.slug === "frame") return <FramePreview embedded />

  if (item.slug === "message") return <MessageThumbnail />

  if (item.slug === "prose") return <ProsePreview embedded />

  if (item.slug === "heading") return <HomepageHeadingPreview />

  if (item.slug === "sidebar")
    return (
      <SidebarProvider xstyle={styles.sidebarProvider}>
        <HomepageSidebarPreview />
      </SidebarProvider>
    )

  const Preview = item.preview?.component

  const block = blockItems.find(({ name }) => name === item.slug)

  if (block && Preview)
    return (
      <Stack>
        <Text>{block.description}</Text>
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>
            Open {item.title}
          </DialogTrigger>
          <DialogPopup xstyle={styles.blockPopup}>
            <DialogTitle>{item.title}</DialogTitle>
            <DialogPanel>
              <Preview />
            </DialogPanel>
          </DialogPopup>
        </Dialog>
      </Stack>
    )

  return Preview ? <Preview /> : null
}

export function HomepageHeadingPreview() {
  return (
    <Stack>
      <Heading render={<h4>Field station</h4>} xstyle={styles.pageHeading} />
      <Heading
        render={<h5>Wetland survey</h5>}
        xstyle={styles.sectionHeading}
      />
      <Heading
        render={<h6>Bird observations</h6>}
        xstyle={styles.subsectionHeading}
      />
    </Stack>
  )
}

export function HomepageSidebarPreview() {
  const { isMobile } = useSidebar()

  return (
    <>
      {isMobile ? <SidebarTrigger aria-label="Open example sidebar" /> : null}
      <Sidebar
        collapsible={isMobile ? "offcanvas" : "none"}
        xstyle={isMobile ? undefined : styles.sidebar}
      >
        <SidebarHeader>
          <Text xstyle={styles.sidebarTitle}>Yopem UI</Text>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive render={<Link to="/components" />}>
                  <PackageIcon size={16} aria-hidden="true" />
                  Components
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton render={<Link to="/docs/getting-started" />}>
                  <BookOpenIcon size={16} aria-hidden="true" />
                  Getting started
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </>
  )
}
