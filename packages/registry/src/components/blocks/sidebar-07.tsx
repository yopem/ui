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
import { FolderIcon } from "lucide-react"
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

export function Sidebar07() {
  const [selected, setSelected] = useState("Playground")

  return (
    <SidebarProvider xstyle={styles.frame}>
      <Sidebar collapsible="icon" xstyle={styles.panel}>
        <SidebarHeader>
          <Text>Acme Inc.</Text>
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
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>
              {["Playground", "Models", "Documentation", "Settings"].map(
                (label) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton
                      aria-label={label}
                      isActive={selected === label}
                      onClick={() => setSelected(label)}
                    >
                      <FolderIcon aria-hidden="true" size={16} />
                      <SidebarMenuText>{label}</SidebarMenuText>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ),
              )}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarMenu>
              {["Design Engineering", "Sales & Marketing", "Travel"].map(
                (label) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton
                      aria-label={label}
                      isActive={selected === label}
                      onClick={() => setSelected(label)}
                    >
                      <FolderIcon aria-hidden="true" size={16} />
                      <SidebarMenuText>{label}</SidebarMenuText>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ),
              )}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Support</SidebarGroupLabel>
            <SidebarMenu>
              {["Get help", "Feedback"].map((label) => (
                <SidebarMenuItem key={label}>
                  <SidebarMenuButton
                    aria-label={label}
                    isActive={selected === label}
                    onClick={() => setSelected(label)}
                  >
                    <FolderIcon aria-hidden="true" size={16} />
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
      </Stack>
    </SidebarProvider>
  )
}
