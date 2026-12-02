"use client"

import { HStack } from "@registry/components/ui/hstack"
import { Text } from "@registry/components/ui/text"
import { Checkbox } from "@registry/providers/base-ui/components/ui/checkbox"
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsiblePanel,
} from "@registry/providers/base-ui/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
} from "@registry/providers/base-ui/components/ui/sidebar"
import * as stylex from "@stylexjs/stylex"
import { ChevronRightIcon } from "lucide-react"

import { sidebarLayoutStyles } from "./sidebar-workspace"

const calendars = [
  { name: "My Calendars", items: ["Personal", "Work", "Family"] },
  { name: "Favorites", items: ["Holidays", "Birthdays"] },
  { name: "Other", items: ["Travel", "Reminders", "Deadlines"] },
]

export function SidebarCalendars() {
  return calendars.map((calendar, index) => (
    <SidebarGroup key={calendar.name}>
      <Collapsible defaultOpen={index === 0}>
        <CollapsibleTrigger
          data-block-hover="control"
          xstyle={sidebarLayoutStyles.row}
        >
          {calendar.name}
          <ChevronRightIcon
            aria-hidden="true"
            size={14}
            {...stylex.props(sidebarLayoutStyles.chevron)}
          />
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <SidebarMenu>
            {calendar.items.map((label) => (
              <SidebarMenuItem key={label}>
                <HStack>
                  <Checkbox
                    data-block-hover="control"
                    aria-label={label}
                    defaultChecked
                  />
                  <Text>{label}</Text>
                </HStack>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </CollapsiblePanel>
      </Collapsible>
    </SidebarGroup>
  ))
}
