"use client"

import type { ComponentProps, MouseEvent, ReactNode } from "react"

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
  Popover,
  PopoverTrigger,
  PopoverPopup,
} from "@registry/providers/base-ui/components/ui/popover"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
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
import { EllipsisIcon } from "lucide-react"
import {
  ChevronRightIcon,
  BlocksIcon,
  CalendarIcon,
  FileTextIcon,
  HomeIcon,
  InboxIcon,
  MessageCircleQuestionIcon,
  SearchIcon,
  Settings2Icon,
  SparklesIcon,
  Trash2Icon,
} from "lucide-react"
import { useState } from "react"

const workspaces = [
  {
    name: "Personal Life Management",
    pages: [
      "Daily Journal & Reflection",
      "Health & Wellness Tracker",
      "Personal Growth & Learning Goals",
    ],
  },
  {
    name: "Professional Development",
    pages: [
      "Career Objectives & Milestones",
      "Skill Acquisition & Training Log",
      "Networking Contacts & Events",
    ],
  },
  {
    name: "Creative Projects",
    pages: [
      "Writing Ideas & Story Outlines",
      "Art & Design Portfolio",
      "Music Composition & Practice Log",
    ],
  },
  {
    name: "Home Management",
    pages: [
      "Household Budget & Expense Tracking",
      "Home Maintenance Schedule & Tasks",
      "Family Calendar & Event Planning",
    ],
  },
  {
    name: "Travel & Adventure",
    pages: [
      "Trip Planning & Itineraries",
      "Travel Bucket List & Inspiration",
      "Travel Journal & Photo Gallery",
    ],
  },
]

const groups = [
  { title: "Workspace", items: ["Search", "Ask AI", "Home", "Inbox"] },
  {
    title: "Favorites",
    items: [
      "Project Management & Task Tracking",
      "Family Recipe Collection & Meal Planning",
      "Fitness Tracker & Workout Routines",
      "Book Notes & Reading List",
      "Sustainable Gardening Tips & Plant Care",
      "Language Learning Progress & Resources",
      "Home Renovation Ideas & Budget Tracker",
      "Personal Finance & Investment Portfolio",
      "Movie & TV Show Watchlist with Reviews",
      "Daily Habit Tracker & Goal Setting",
    ],
  },
  {
    title: "Support",
    items: ["Calendar", "Settings", "Templates", "Trash", "Help"],
  },
]

const navigationIcons = new Map<string, ReactNode>(
  Object.entries({
    Search: <SearchIcon aria-hidden="true" size={16} />,
    "Ask AI": <SparklesIcon aria-hidden="true" size={16} />,
    Home: <HomeIcon aria-hidden="true" size={16} />,
    Inbox: <InboxIcon aria-hidden="true" size={16} />,
    Calendar: <CalendarIcon aria-hidden="true" size={16} />,
    Settings: <Settings2Icon aria-hidden="true" size={16} />,
    Templates: <BlocksIcon aria-hidden="true" size={16} />,
    Trash: <Trash2Icon aria-hidden="true" size={16} />,
    Help: <MessageCircleQuestionIcon aria-hidden="true" size={16} />,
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

export function Sidebar10({
  defaultOpen = true,
  popupProps,
}: {
  defaultOpen?: boolean
  popupProps?: ComponentProps<typeof PopoverPopup>
} = {}) {
  const [selected, setSelected] = useState("Project Management & Task Tracking")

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
            name="Workspace"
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
          <SidebarGroup>
            <SidebarGroupLabel>Workspaces</SidebarGroupLabel>
            {workspaces.map((workspace) => (
              <Collapsible key={workspace.name}>
                <CollapsibleTrigger
                  data-block-hover="control"
                  xstyle={sidebarLayoutStyles.row}
                >
                  {workspace.name}
                  <ChevronRightIcon
                    aria-hidden="true"
                    size={14}
                    {...stylex.props(sidebarLayoutStyles.chevron)}
                  />
                </CollapsibleTrigger>
                <CollapsiblePanel>
                  <SidebarMenu>
                    {workspace.pages.map((label) => (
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
                </CollapsiblePanel>
              </Collapsible>
            ))}
          </SidebarGroup>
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
        <SidebarRail />
      </Sidebar>
      <SidebarWorkspace
        title={<Heading xstyle={styles.pageTitle}>{selected}</Heading>}
        trigger={<SidebarTrigger data-block-hover="control" />}
        layout="document"
        actions={
          <Popover defaultOpen={defaultOpen}>
            <PopoverTrigger
              data-block-hover="control"
              aria-label="Page actions"
            >
              <EllipsisIcon aria-hidden="true" size={18} />
            </PopoverTrigger>
            <PopoverPopup {...popupProps}>
              <Sidebar collapsible="none">
                <SidebarContent>
                  <SidebarMenu>
                    {[
                      "Customize Page",
                      "Turn into wiki",
                      "Copy Link",
                      "Duplicate",
                      "Move to",
                      "Move to Trash",
                      "Undo",
                      "View analytics",
                      "Version History",
                      "Show delete pages",
                      "Notifications",
                      "Import",
                      "Export",
                    ].map((action) => (
                      <SidebarMenuItem key={action}>
                        <SidebarMenuButton
                          data-block-hover="control"
                          data-selection={action}
                          onClick={handleSelection}
                        >
                          {action}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarContent>
              </Sidebar>
            </PopoverPopup>
          </Popover>
        }
      />
    </SidebarProvider>
  )
}
