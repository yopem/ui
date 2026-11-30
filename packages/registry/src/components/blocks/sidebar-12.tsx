"use client"

import { Calendar } from "@registry/components/ui/calendar"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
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
  SidebarMenuText,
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
  const [selected, setSelected] = useState("Personal")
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
            <SidebarGroupLabel>My calendars</SidebarGroupLabel>
            <SidebarMenu>
              {["Personal", "Work"].map((label) => (
                <SidebarMenuItem key={label}>
                  <SidebarMenuButton
                    isActive={selected === label}
                    onClick={() => setSelected(label)}
                  >
                    <SidebarMenuText>{label}</SidebarMenuText>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Other calendars</SidebarGroupLabel>
            <SidebarMenu>
              {["Holidays", "Birthdays"].map((label) => (
                <SidebarMenuItem key={label}>
                  <SidebarMenuButton
                    isActive={selected === label}
                    onClick={() => setSelected(label)}
                  >
                    <SidebarMenuText>{label}</SidebarMenuText>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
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
