"use client"

import type { ChangeEvent, MouseEvent } from "react"

import {
  sidebarLayoutStyles,
  SidebarWorkspace,
  SidebarIdentity,
} from "@registry/components/blocks/sidebar-workspace"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsiblePanel,
} from "@registry/providers/base-ui/components/ui/collapsible"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarInput,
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
import { ChevronRightIcon } from "lucide-react"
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

export function Sidebar05() {
  const contentId = useId()
  const [selected, setSelected] = useState("TanStack Query")
  const [search, setSearch] = useState("")

  function searchChange(event: ChangeEvent<HTMLInputElement>) {
    setSearch(event.currentTarget.value)
  }

  const handleSearchChange = useEventCallback(searchChange)

  function selectItem(event: MouseEvent<HTMLElement>) {
    const selection = event.currentTarget.dataset.selection

    if (selection !== undefined) setSelected(selection)
  }

  const handleSelection = useEventCallback(selectItem)

  return (
    <SidebarProvider xstyle={styles.frame}>
      <Sidebar xstyle={styles.panel}>
        <SidebarHeader>
          <SidebarIdentity
            name="Documentation"
            detail="v1.0.0"
            icon={<GalleryVerticalEndIcon size={16} />}
          />
          <SidebarInput
            type="search"
            aria-label="Search navigation"
            placeholder="Search the docs…"
            value={search}
            onChange={handleSearchChange}
          />
        </SidebarHeader>
        <SidebarContent>
          {sections.map((section) => (
            <SidebarGroup key={section.title}>
              <SidebarMenu>
                <SidebarMenuItem>
                  <Collapsible
                    defaultOpen={section.title === sections[1]?.title}
                  >
                    <CollapsibleTrigger
                      data-block-hover="control"
                      xstyle={sidebarLayoutStyles.row}
                      aria-label={section.title}
                    >
                      {section.title}
                      <ChevronRightIcon
                        aria-hidden="true"
                        size={14}
                        {...stylex.props(sidebarLayoutStyles.chevron)}
                      />
                    </CollapsibleTrigger>
                    <CollapsiblePanel>
                      <SidebarMenuSub>
                        {section.items.map((label) =>
                          !label
                            .toLowerCase()
                            .includes(search.toLowerCase()) ? null : (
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
                          ),
                        )}
                      </SidebarMenuSub>
                    </CollapsiblePanel>
                  </Collapsible>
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
