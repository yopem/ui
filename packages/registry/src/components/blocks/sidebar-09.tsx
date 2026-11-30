"use client"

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

export function Sidebar09() {
  const [selected, setSelected] = useState("Inbox")
  const [message, setMessage] = useState("Weekly update")

  return (
    <SidebarProvider xstyle={styles.frame}>
      <Sidebar collapsible="icon" xstyle={styles.panel}>
        <SidebarHeader>
          <Text>Mail</Text>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Mail</SidebarGroupLabel>
            <SidebarMenu>
              {["Inbox", "Drafts", "Sent", "Junk", "Trash"].map((label) => (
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
      <Sidebar collapsible="none">
        <SidebarHeader>
          <Text>{selected}</Text>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenuButton onClick={() => setMessage("Weekly update")}>
            Weekly update
          </SidebarMenuButton>
          <SidebarMenuButton onClick={() => setMessage("Team meeting")}>
            Team meeting
          </SidebarMenuButton>
          <SidebarMenuButton onClick={() => setMessage("Project notes")}>
            Project notes
          </SidebarMenuButton>
        </SidebarContent>
      </Sidebar>
      <Stack xstyle={styles.body}>
        <SidebarTrigger />
        <Heading>{selected}</Heading>
        <Text>{message}</Text>
      </Stack>
    </SidebarProvider>
  )
}
