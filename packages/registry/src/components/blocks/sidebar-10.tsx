"use client"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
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

export function Sidebar10() {
  const [selected, setSelected] = useState("Home")

  return (
    <SidebarProvider xstyle={styles.frame}>
      <Sidebar xstyle={styles.panel}>
        <SidebarHeader>
          <Text>Workspace</Text>
          <label>
            {" "}
            Workspace{" "}
            <select>
              <option>Acme Inc.</option>
              <option>Studio</option>
              <option>Sandbox</option>
            </select>
          </label>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarMenu>
              {["Search", "Ask AI", "Home", "Inbox"].map((label) => (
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
            <SidebarGroupLabel>Favorites</SidebarGroupLabel>
            <SidebarMenu>
              {["Project Management", "Personal Life"].map((label) => (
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
            <SidebarGroupLabel>Workspaces</SidebarGroupLabel>
            <SidebarMenu>
              {["Design Engineering", "Sales & Marketing"].map((label) => (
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
        <SidebarRail />
      </Sidebar>
      <Stack xstyle={styles.body}>
        <SidebarTrigger />
        <Popover>
          <PopoverTrigger>Page actions</PopoverTrigger>
          <PopoverPopup>
            <Sidebar collapsible="none">
              <SidebarContent>
                <SidebarMenuButton
                  onClick={() => setSelected("Customize page")}
                >
                  Customize page
                </SidebarMenuButton>
                <SidebarMenuButton
                  onClick={() => setSelected("Turn into wiki")}
                >
                  Turn into wiki
                </SidebarMenuButton>
                <SidebarMenuButton onClick={() => setSelected("Move to")}>
                  Move to
                </SidebarMenuButton>
              </SidebarContent>
            </Sidebar>
          </PopoverPopup>
        </Popover>
        <Heading>{selected}</Heading>
      </Stack>
    </SidebarProvider>
  )
}
