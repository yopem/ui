"use client"

import type { MouseEvent } from "react"

import { SidebarWorkspace } from "@registry/components/blocks/sidebar-workspace"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@registry/providers/base-ui/components/ui/sidebar"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useId, useState } from "react"

const sections = [
  { title: "Getting Started", items: ["Installation", "Project Structure"] },
  {
    title: "Build Your Application",
    items: [
      "TanStack Router",
      "TanStack Query",
      "TanStack Start",
      "Query Invalidation",
      "TanStack Table",
      "TanStack Virtual",
      "TanStack Form",
      "Testing",
      "Authentication",
      "Deploying",
      "Upgrading",
      "Examples",
    ],
  },
  {
    title: "API Reference",
    items: [
      "Components",
      "File Conventions",
      "Functions",
      "Router Options",
      "CLI",
      "Server Functions",
    ],
  },
  {
    title: "Architecture",
    items: [
      "Accessibility",
      "Route Preloading",
      "File-Based Routing",
      "Supported Browsers",
      "TanStack Devtools",
    ],
  },
  { title: "Community", items: ["Contribution Guide"] },
]

const styles = stylex.create({
  frame: {
    position: "relative",
    blockSize: "100svh",
    minBlockSize: 0,
    overflow: "hidden",
    backgroundColor: tokens["--background"],
  },
  panel: {
    "@media (min-width: 800px)": { position: "absolute", blockSize: "auto" },
  },
  pageTitle: {
    fontSize: "0.875rem",
    fontWeight: 500,
    overflowWrap: "anywhere",
  },
})

export function Sidebar14() {
  const contentId = useId()
  const [selected, setSelected] = useState("TanStack Query")

  function selectItem(event: MouseEvent<HTMLElement>) {
    const selection = event.currentTarget.dataset.selection

    if (selection !== undefined) setSelected(selection)
  }

  const handleSelection = useEventCallback(selectItem)

  return (
    <SidebarProvider xstyle={styles.frame}>
      <SidebarWorkspace
        title={<Heading xstyle={styles.pageTitle}>{selected}</Heading>}
        actions={<SidebarTrigger data-block-hover="control" />}
        trail="Build Your Application"
      />
      <Sidebar side="right" xstyle={styles.panel}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Table of Contents</SidebarGroupLabel>
            <SidebarMenu>
              {sections.map((section) => (
                <SidebarMenuItem key={section.title}>
                  <SidebarMenuButton
                    data-block-hover="control"
                    data-selection={section.title}
                    onClick={handleSelection}
                  >
                    {section.title}
                  </SidebarMenuButton>
                  <SidebarMenuSub>
                    {section.items.map((label) => (
                      <SidebarMenuSubItem key={label}>
                        <SidebarMenuSubButton
                          data-block-hover="control"
                          href={`#${contentId}`}
                          isActive={selected === label}
                          data-selection={label}
                          onClick={handleSelection}
                        >
                          {label}
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
    </SidebarProvider>
  )
}
