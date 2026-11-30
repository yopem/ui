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
  SidebarInput,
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
  row: { position: "relative", alignItems: "stretch", flexGrow: 1, gap: 0 },
  frame: {
    flexDirection: "column",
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
  header: {
    position: "sticky",
    top: 0,
    zIndex: 1,
    backgroundColor: tokens["--background"],
  },
})

export function Sidebar16() {
  const [selected, setSelected] = useState("Playground")
  const [search, setSearch] = useState("")

  return (
    <SidebarProvider xstyle={styles.frame}>
      <HStack xstyle={styles.header}>
        <SidebarTrigger />
        <Text>Acme Inc. · Workspace</Text>{" "}
        <SidebarInput
          type="search"
          aria-label="Search navigation"
          value={search}
          onChange={(event) => setSearch(event.currentTarget.value)}
        />
      </HStack>
      <HStack xstyle={styles.row}>
        <Sidebar variant="inset" xstyle={styles.panel}>
          <SidebarHeader>
            <Text>Acme Inc.</Text>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Platform</SidebarGroupLabel>
              <SidebarMenu>
                {["Playground", "Models", "Documentation", "Settings"].map(
                  (label) =>
                    !label
                      .toLowerCase()
                      .includes(search.toLowerCase()) ? null : (
                      <SidebarMenuItem key={label}>
                        <SidebarMenuButton
                          isActive={selected === label}
                          onClick={() => setSelected(label)}
                        >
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
                  (label) =>
                    !label
                      .toLowerCase()
                      .includes(search.toLowerCase()) ? null : (
                      <SidebarMenuItem key={label}>
                        <SidebarMenuButton
                          isActive={selected === label}
                          onClick={() => setSelected(label)}
                        >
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
                {["Get help", "Feedback"].map((label) =>
                  !label.toLowerCase().includes(search.toLowerCase()) ? null : (
                    <SidebarMenuItem key={label}>
                      <SidebarMenuButton
                        isActive={selected === label}
                        onClick={() => setSelected(label)}
                      >
                        <SidebarMenuText>{label}</SidebarMenuText>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ),
                )}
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
          <Heading>{selected}</Heading>
        </Stack>
      </HStack>
    </SidebarProvider>
  )
}
