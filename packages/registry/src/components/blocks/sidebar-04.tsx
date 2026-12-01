"use client"

import type { MouseEvent } from "react"

import {
  SidebarWorkspace,
  SidebarIdentity,
} from "@registry/components/blocks/sidebar-workspace"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@registry/providers/base-ui/components/ui/sidebar"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { GalleryVerticalEndIcon } from "lucide-react"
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
    "--sidebar-width": "19rem",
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

export function Sidebar04() {
  const contentId = useId()
  const [selected, setSelected] = useState("TanStack Query")

  function selectItem(event: MouseEvent<HTMLElement>) {
    const selection = event.currentTarget.dataset.selection

    if (selection !== undefined) setSelected(selection)
  }

  const handleSelection = useEventCallback(selectItem)

  return (
    <SidebarProvider xstyle={styles.frame}>
      <Sidebar variant="floating" xstyle={styles.panel}>
        <SidebarHeader>
          <SidebarIdentity
            name="Documentation"
            detail="v1.0.0"
            icon={<GalleryVerticalEndIcon size={16} />}
          />
        </SidebarHeader>
        <SidebarContent>
          {sections.map((section) => (
            <SidebarGroup key={section.title}>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarGroupLabel>{section.title}</SidebarGroupLabel>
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
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarWorkspace
        title={
          <Heading xstyle={styles.pageTitle} id={contentId}>
            {selected}
          </Heading>
        }
        trigger={<SidebarTrigger data-block-hover="control" />}
        trail="Build Your Application"
      />
    </SidebarProvider>
  )
}
