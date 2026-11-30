"use client"

import {
  sidebarLayoutStyles,
  SidebarWorkspace,
} from "@registry/components/blocks/sidebar-workspace"
import { Calendar } from "@registry/components/ui/calendar"
import { HStack } from "@registry/components/ui/hstack"
import { Text } from "@registry/components/ui/text"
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
  const [selected, setSelected] = useState("October 2024")
  const [date, setDate] = useState<Date | undefined>(() => new Date(2024, 9, 1))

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
            onMonthChange={(month) =>
              setSelected(
                month.toLocaleDateString("en-US", {
                  month: "long",
                  year: "numeric",
                }),
              )
            }
          />
        </SidebarHeader>
        <SidebarContent xstyle={sidebarLayoutStyles.scroll}>
          {calendars.map((calendar, index) => (
            <SidebarGroup key={calendar.name}>
              <Collapsible defaultOpen={index === 0}>
                <CollapsibleTrigger xstyle={sidebarLayoutStyles.row}>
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
                          <Checkbox aria-label={label} defaultChecked />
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
            <MenuTrigger xstyle={sidebarLayoutStyles.row}>Account</MenuTrigger>
            <MenuPopup portalProps={{ container: sidebarRef }}>
              <MenuRadioGroup value={selected}>
                <MenuRadioItem
                  value="Profile"
                  onClick={() => setSelected("Profile")}
                >
                  Profile
                </MenuRadioItem>
                <MenuRadioItem
                  value="Preferences"
                  onClick={() => setSelected("Preferences")}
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
        trigger={<SidebarTrigger />}
        layout="calendar"
      />
    </SidebarProvider>
  )
}
