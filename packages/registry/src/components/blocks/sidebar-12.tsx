"use client"

import type { MouseEvent } from "react"

import {
  sidebarLayoutStyles,
  SidebarWorkspace,
} from "@registry/components/blocks/sidebar-workspace"
import { Calendar } from "@registry/components/ui/calendar"
import { HStack } from "@registry/components/ui/hstack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Checkbox } from "@registry/providers/base-ui/components/ui/checkbox"
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsiblePanel,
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
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@registry/providers/base-ui/components/ui/sidebar"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { ChevronRightIcon } from "lucide-react"
import { useRef, useState } from "react"

const calendars = [
  { name: "My Calendars", items: ["Personal", "Work", "Family"] },
  { name: "Favorites", items: ["Holidays", "Birthdays"] },
  { name: "Other", items: ["Travel", "Reminders", "Deadlines"] },
]

const styles = stylex.create({
  frame: {
    position: "relative",
    blockSize: "100svh",
    minBlockSize: 0,
    overflow: "hidden",
    backgroundColor: tokens["--background"],
  },
  calendar: {
    "--cell-size": {
      default: "min(2.25rem,calc((100cqi - 1rem) / 7))",
      "@media (min-width: 640px)": "min(2.25rem,calc((100cqi - 1rem) / 7))",
    },
    maxInlineSize: "100%",
    alignSelf: "center",
  },
  calendarHeader: { containerType: "inline-size" },
  panel: {
    "@media (min-width: 800px)": { position: "absolute", blockSize: "auto" },
  },
  pageTitle: {
    fontSize: "0.875rem",
    fontWeight: 500,
    overflowWrap: "anywhere",
  },
})

export function Sidebar12() {
  const sidebarRef = useRef<HTMLDivElement>(null)
  const [sidebarPortalProps] = useState(() => ({ container: sidebarRef }))

  const [selected, setSelected] = useState("October 2024")

  const handleSelection = useEventCallback((event: MouseEvent<HTMLElement>) => {
    const selection = event.currentTarget.dataset.selection

    if (selection !== undefined) setSelected(selection)
  })

  const [date, setDate] = useState<Date | undefined>(() => new Date(2024, 9, 1))

  function monthChange(month: Date) {
    setSelected(
      month.toLocaleDateString("en-US", { month: "long", year: "numeric" }),
    )
  }

  const handleMonthChange = useEventCallback(monthChange)

  return (
    <SidebarProvider xstyle={styles.frame}>
      <Sidebar ref={sidebarRef} xstyle={styles.panel}>
        <SidebarHeader xstyle={styles.calendarHeader}>
          <Text>Calendar</Text>
          <Calendar
            xstyle={styles.calendar}
            mode="single"
            defaultMonth={date}
            selected={date}
            onSelect={setDate}
            onMonthChange={handleMonthChange}
          />
        </SidebarHeader>
        <SidebarContent>
          {calendars.map((calendar, index) => (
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
        title={<Heading xstyle={styles.pageTitle}>{selected}</Heading>}
        trigger={<SidebarTrigger data-block-hover="control" />}
        layout="calendar"
      />
    </SidebarProvider>
  )
}
