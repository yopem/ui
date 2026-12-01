"use client"

import type { ChangeEvent, MouseEvent, ReactNode } from "react"

import {
  sidebarLayoutStyles,
  SidebarWorkspace,
  SidebarIdentity,
} from "@registry/components/blocks/sidebar-workspace"
import { HStack } from "@registry/components/ui/hstack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@registry/providers/base-ui/components/ui/collapsible"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import {
  Menu,
  MenuTrigger,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
} from "@registry/providers/base-ui/components/ui/menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarMenuText,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@registry/providers/base-ui/components/ui/sidebar"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { CommandIcon } from "lucide-react"
import {
  ChevronRightIcon,
  BookOpenIcon,
  BotIcon,
  FileTextIcon,
  FrameIcon,
  LifeBuoyIcon,
  MapIcon,
  PieChartIcon,
  SendIcon,
  Settings2Icon,
  SquareTerminalIcon,
} from "lucide-react"
import { useRef, useId, useState } from "react"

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
            {sections.map((section) => (
              <SidebarGroup key={section.title}>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <Collapsible
                      defaultOpen={section.title === sections[0]?.title}
                    >
                      <CollapsibleTrigger
                        data-block-hover="control"
                        xstyle={sidebarLayoutStyles.row}
                        aria-label={section.title}
                      >
                        {navigationIcons.get(section.title) ?? (
                          <FileTextIcon aria-hidden="true" size={16} />
                        )}
                        <SidebarMenuText>{section.title}</SidebarMenuText>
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
            {groups.map((group) => (
              <SidebarGroup key={group.title}>
                <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
                <SidebarMenu>
                  {group.items.map((label) => (
                    <SidebarMenuItem key={label}>
                      <SidebarMenuButton
                        data-block-hover="control"
                        isActive={label === selected}
                        data-selection={label}
                        onClick={handleSelection}
                      >
                        {navigationIcons.get(label) ?? (
                          <FileTextIcon aria-hidden="true" size={16} />
                        )}
                        <SidebarMenuText>{label}</SidebarMenuText>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>
            ))}
          </SidebarContent>
          <SidebarFooter>
            <Menu>
              <MenuTrigger
                data-block-hover="control"
                xstyle={sidebarLayoutStyles.row}
              >
                Account
              </MenuTrigger>
              <MenuPopup portalProps={sidebarPortalProps}>
                <MenuRadioGroup value={selected}>
                  <MenuRadioItem
                    value="Profile"
                    data-selection="Profile"
                    onClick={handleSelection}
                  >
                    Profile
                  </MenuRadioItem>
                  <MenuRadioItem
                    value="Preferences"
                    data-selection="Preferences"
                    onClick={handleSelection}
                  >
                    Preferences
                  </MenuRadioItem>
                </MenuRadioGroup>
              </MenuPopup>
            </Menu>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <SidebarWorkspace inset />
      </HStack>
    </SidebarProvider>
  )
}
