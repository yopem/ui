"use client"

import { HStack } from "@registry/components/ui/hstack"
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
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@registry/providers/base-ui/components/ui/sidebar"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import {
  ArchiveIcon,
  FileIcon,
  InboxIcon,
  SendIcon,
  TrashIcon,
} from "lucide-react"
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
  row: { alignItems: "stretch", gap: 0, overflow: "hidden", blockSize: "100%" },
  rail: { inlineSize: "3.5rem", flexShrink: 0 },
  messages: { minInlineSize: 0, flex: 1 },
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
        <HStack xstyle={styles.row}>
          <Sidebar collapsible="none" xstyle={styles.rail}>
            <SidebarHeader>
              <Text>Mail</Text>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Mail</SidebarGroupLabel>
                <SidebarMenu>
                  {[
                    { label: "Inbox", icon: InboxIcon },
                    { label: "Drafts", icon: FileIcon },
                    { label: "Sent", icon: SendIcon },
                    { label: "Junk", icon: ArchiveIcon },
                    { label: "Trash", icon: TrashIcon },
                  ].map(({ label, icon: Icon }) => (
                    <SidebarMenuItem key={label}>
                      <SidebarMenuButton
                        aria-label={label}
                        title={label}
                        isActive={selected === label}
                        onClick={() => setSelected(label)}
                      >
                        <Icon aria-hidden="true" size={16} />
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
          </Sidebar>
          <Sidebar collapsible="none" xstyle={styles.messages}>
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
        </HStack>
        <SidebarRail />
      </Sidebar>
      <Stack xstyle={styles.body}>
        <SidebarTrigger />
        <Heading>{selected}</Heading>
        <Text>{message}</Text>
      </Stack>
    </SidebarProvider>
  )
}
