"use client"

import { Calendar } from "@registry/components/ui/calendar"
import { HStack } from "@registry/components/ui/hstack"
import { Stack } from "@registry/components/ui/stack"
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
import { useState } from "react"

const styles = stylex.create({
  frame: {
    position: "relative",
    minBlockSize: "32rem",
    backgroundColor: tokens["--background"],
  },
  panel: {
    "@media (min-width: 800px)": { position: "absolute", blockSize: "auto" },
  },
  body: {
    minInlineSize: 0,
    flexGrow: 1,
    padding: `calc(${tokens["--spacing"]} * 4)`,
  },
})

export function Sidebar12() {
  const [selected, setSelected] = useState("Calendar")
  const [date, setDate] = useState<Date | undefined>()

  return (
    <SidebarProvider xstyle={styles.frame}>
      <Sidebar xstyle={styles.panel}>
        <SidebarHeader>
          <Text>Calendar</Text>
          <Calendar mode="single" selected={date} onSelect={setDate} />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <Collapsible defaultOpen>
              <CollapsibleTrigger>My calendars</CollapsibleTrigger>
              <CollapsiblePanel>
                <SidebarMenu>
                  {["Personal", "Work"].map((label) => (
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
          <SidebarGroup>
            <Collapsible defaultOpen>
              <CollapsibleTrigger>Other calendars</CollapsibleTrigger>
              <CollapsiblePanel>
                <SidebarMenu>
                  {["Holidays", "Birthdays"].map((label) => (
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
        </SidebarContent>
        <SidebarFooter>
          <Menu>
            <MenuTrigger>Account</MenuTrigger>
            <MenuPopup>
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
      <Stack xstyle={styles.body}>
        <SidebarTrigger />
        <Heading>{selected}</Heading>
        <Text>{date?.toLocaleDateString()}</Text>
      </Stack>
    </SidebarProvider>
  )
}
