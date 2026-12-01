"use client"

import type { ChangeEvent, MouseEvent } from "react"

import {
  sidebarLayoutStyles,
  SidebarIdentity,
  SidebarWorkspace,
} from "@registry/components/blocks/sidebar-workspace"
import { NativeSelect } from "@registry/components/ui/native-select"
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
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuText,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@registry/providers/base-ui/components/ui/sidebar"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { GalleryVerticalEndIcon } from "lucide-react"
import { ChevronRightIcon } from "lucide-react"
import { useState } from "react"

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

export function Sidebar02() {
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
            icon={<GalleryVerticalEndIcon size={16} />}
            detail={
              <NativeSelect
                xstyle={sidebarLayoutStyles.picker}
                aria-label="Version"
              >
                {["1.0.1", "1.1.0-alpha", "2.0.0-beta1"].map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </NativeSelect>
            }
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
              <Collapsible defaultOpen>
                <CollapsibleTrigger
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
                  <SidebarMenu>
                    {section.items.map((label) =>
                      !label
                        .toLowerCase()
                        .includes(search.toLowerCase()) ? null : (
                        <SidebarMenuItem key={label}>
                          <SidebarMenuButton
                            isActive={selected === label}
                            data-selection={label}
                            onClick={handleSelection}
                          >
                            <SidebarMenuText>{label}</SidebarMenuText>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ),
                    )}
                  </SidebarMenu>
                </CollapsiblePanel>
              </Collapsible>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarWorkspace
        title={<Heading xstyle={styles.pageTitle}>{selected}</Heading>}
        trigger={<SidebarTrigger />}
        trail="Build Your Application"
        layout="feed"
      />
    </SidebarProvider>
  )
}
