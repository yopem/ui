"use client"

import type { MouseEventHandler, ReactNode } from "react"

import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@registry/providers/base-ui/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuText,
} from "@registry/providers/base-ui/components/ui/sidebar"
import * as stylex from "@stylexjs/stylex"
import { ChevronRightIcon, FileTextIcon } from "lucide-react"

import {
  sidebarLayoutStyles,
  SidebarMenuLinks,
  SidebarNavigationItems,
} from "./sidebar-workspace"

interface SidebarSelection {
  selected: string
  handleSelection: MouseEventHandler<HTMLElement>
  navigationIcons: ReadonlyMap<string, ReactNode>
}

export function SidebarCollapsibleSections({
  sections,
  navigationIcons,
  selected,
  handleSelection,
  contentId,
  search,
}: SidebarSelection & {
  sections: { title: string; items: string[] }[]
  contentId: string
  search?: string
}) {
  return sections.map((section) => (
    <SidebarGroup key={section.title}>
      <SidebarMenu>
        <SidebarMenuItem>
          <Collapsible defaultOpen={section.title === sections[0]?.title}>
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
              <SidebarMenuLinks
                items={section.items}
                search={search}
                contentId={contentId}
                selected={selected}
                handleSelection={handleSelection}
              />
            </CollapsiblePanel>
          </Collapsible>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarGroup>
  ))
}

export function SidebarWorkspaceSections({
  workspaces,
  navigationIcons,
  selected,
  handleSelection,
}: SidebarSelection & { workspaces: { name: string; pages: string[] }[] }) {
  return (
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
            <SidebarNavigationItems
              items={workspace.pages}
              navigationIcons={navigationIcons}
              selected={selected}
              handleSelection={handleSelection}
            />
          </CollapsiblePanel>
        </Collapsible>
      ))}
    </SidebarGroup>
  )
}
