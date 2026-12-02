"use client"

import type { MouseEvent, ReactNode } from "react"

import { BlockSelect } from "@registry/components/blocks/block-select"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@registry/providers/base-ui/components/ui/sidebar"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { GalleryVerticalEndIcon } from "lucide-react"
import {
  BookOpenIcon,
  BotIcon,
  FrameIcon,
  MapIcon,
  PieChartIcon,
  Settings2Icon,
  SquareTerminalIcon,
} from "lucide-react"
import { useRef, useId, useState } from "react"

import { SidebarAccount } from "./sidebar-account"
import { SidebarCollapsibleSections } from "./sidebar-disclosures"
import {
  SidebarNavigationGroups,
  SidebarIdentity,
  SidebarWorkspace,
  sidebarWorkspaceOptions,
} from "./sidebar-workspace"

const sections = [
  { title: "Playground", items: ["History", "Starred", "Settings"] },
  { title: "Models", items: ["Genesis", "Explorer", "Quantum"] },
  {
    title: "Documentation",
    items: ["Introduction", "Get Started", "Tutorials", "Changelog"],
  },
  { title: "Settings", items: ["General", "Team", "Billing", "Limits"] },
]

const groups = [
  {
    title: "Projects",
    items: ["Design Engineering", "Sales & Marketing", "Travel"],
  },
]

const navigationIcons = new Map<string, ReactNode>(
  Object.entries({
    Playground: <SquareTerminalIcon aria-hidden="true" size={16} />,
    Models: <BotIcon aria-hidden="true" size={16} />,
    Documentation: <BookOpenIcon aria-hidden="true" size={16} />,
    Settings: <Settings2Icon aria-hidden="true" size={16} />,
    "Design Engineering": <FrameIcon aria-hidden="true" size={16} />,
    "Sales & Marketing": <PieChartIcon aria-hidden="true" size={16} />,
    Travel: <MapIcon aria-hidden="true" size={16} />,
  }),
)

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

export function Sidebar07() {
  const sidebarRef = useRef<HTMLDivElement>(null)
  const [sidebarPortalProps] = useState(() => ({ container: sidebarRef }))

  const contentId = useId()
  const [selected, setSelected] = useState("Data Fetching")

  function selectItem(event: MouseEvent<HTMLElement>) {
    const selection = event.currentTarget.dataset.selection

    if (selection !== undefined) setSelected(selection)
  }

  const handleSelection = useEventCallback(selectItem)

  return (
    <SidebarProvider xstyle={styles.frame}>
      <Sidebar ref={sidebarRef} collapsible="icon" xstyle={styles.panel}>
        <SidebarHeader>
          <SidebarIdentity
            name="Acme Inc."
            icon={<GalleryVerticalEndIcon size={16} />}
            detail={
              <BlockSelect
                aria-label="Workspace"
                options={sidebarWorkspaceOptions}
              />
            }
          />
        </SidebarHeader>
        <SidebarContent>
          <SidebarCollapsibleSections
            sections={sections}
            navigationIcons={navigationIcons}
            selected={selected}
            handleSelection={handleSelection}
            contentId={contentId}
          />
          <SidebarNavigationGroups
            groups={groups}
            navigationIcons={navigationIcons}
            selected={selected}
            handleSelection={handleSelection}
          />
        </SidebarContent>
        <SidebarAccount
          selected={selected}
          portalProps={sidebarPortalProps}
          handleSelection={handleSelection}
        />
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
