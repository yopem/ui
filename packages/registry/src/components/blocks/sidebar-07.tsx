"use client"

import type { MouseEvent, ReactNode } from "react"

import { BlockSelect } from "@registry/components/blocks/block-select"
import {
  sidebarLayoutStyles,
  SidebarIdentity,
  SidebarWorkspace,
  sidebarWorkspaceOptions,
} from "@registry/components/blocks/sidebar-workspace"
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
import { GalleryVerticalEndIcon } from "lucide-react"
import {
  ChevronRightIcon,
  BookOpenIcon,
  BotIcon,
  FileTextIcon,
  FrameIcon,
  MapIcon,
  PieChartIcon,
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
