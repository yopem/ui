"use client"

import type { ChangeEvent, MouseEvent, ReactNode } from "react"

import { HStack } from "@registry/components/ui/hstack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInput,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@registry/providers/base-ui/components/ui/sidebar"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { CommandIcon } from "lucide-react"
import {
  BookOpenIcon,
  BotIcon,
  FrameIcon,
  LifeBuoyIcon,
  MapIcon,
  PieChartIcon,
  SendIcon,
  Settings2Icon,
  SquareTerminalIcon,
} from "lucide-react"
import { useRef, useId, useState } from "react"

import { SidebarAccount } from "./sidebar-account"
import { SidebarCollapsibleSections } from "./sidebar-disclosures"
import {
  SidebarNavigationGroups,
  SidebarWorkspace,
  SidebarIdentity,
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
  { title: "Support", items: ["Support", "Feedback"] },
]

const navigationIcons = new Map<string, ReactNode>(
  Object.entries({
    Playground: <SquareTerminalIcon aria-hidden="true" size={16} />,
    Models: <BotIcon aria-hidden="true" size={16} />,
    Documentation: <BookOpenIcon aria-hidden="true" size={16} />,
    Settings: <Settings2Icon aria-hidden="true" size={16} />,
    Support: <LifeBuoyIcon aria-hidden="true" size={16} />,
    Feedback: <SendIcon aria-hidden="true" size={16} />,
    "Design Engineering": <FrameIcon aria-hidden="true" size={16} />,
    "Sales & Marketing": <PieChartIcon aria-hidden="true" size={16} />,
    Travel: <MapIcon aria-hidden="true" size={16} />,
  }),
)

const styles = stylex.create({
  row: {
    minBlockSize: 0,
    position: "relative",
    alignItems: "stretch",
    flexGrow: 1,
    gap: 0,
  },
  frame: {
    flexDirection: "column",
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
  trail: {
    whiteSpace: "nowrap",
    display: { default: "none", "@media (min-width: 640px)": "block" },
    fontSize: "0.875rem",
  },
  search: { marginInlineStart: "auto", maxInlineSize: "18rem" },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    minBlockSize: "3.5rem",
    paddingInline: "1rem",
    borderBlockEnd: `1px solid ${tokens["--border"]}`,
    flexShrink: 0,
    position: "sticky",
    top: 0,
    zIndex: 1,
    backgroundColor: tokens["--background"],
  },
})

export function Sidebar16() {
  const sidebarRef = useRef<HTMLDivElement>(null)
  const [sidebarPortalProps] = useState(() => ({ container: sidebarRef }))

  const contentId = useId()
  const [selected, setSelected] = useState("Data Fetching")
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
      <section aria-label="Site header" {...stylex.props(styles.header)}>
        <SidebarTrigger data-block-hover="control" />
        <Text xstyle={styles.trail}>Build Your Application /</Text>
        <Heading xstyle={styles.pageTitle} id={contentId}>
          {selected}
        </Heading>
        <SidebarInput
          controlXstyle={styles.search}
          type="search"
          aria-label="Search navigation"
          placeholder="Type to search…"
          value={search}
          onChange={handleSearchChange}
        />
      </section>
      <HStack xstyle={styles.row}>
        <Sidebar ref={sidebarRef} variant="inset" xstyle={styles.panel}>
          <SidebarHeader>
            <SidebarIdentity
              name="Acme Inc."
              detail="Enterprise"
              icon={<CommandIcon size={16} />}
            />
          </SidebarHeader>
          <SidebarContent>
            <SidebarCollapsibleSections
              sections={sections}
              navigationIcons={navigationIcons}
              selected={selected}
              handleSelection={handleSelection}
              contentId={contentId}
              search={search}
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
        <SidebarWorkspace inset />
      </HStack>
    </SidebarProvider>
  )
}
