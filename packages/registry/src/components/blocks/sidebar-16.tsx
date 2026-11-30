"use client"

import { HStack } from "@registry/components/ui/hstack"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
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
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarMenuText,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@registry/providers/base-ui/components/ui/sidebar"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useRef, useId, useState } from "react"

const sections = [
  { title: "Playground", items: ["History", "Starred", "Settings"] },
  { title: "Models", items: ["Genesis", "Explorer", "Quantum"] },
  {
    title: "Documentation",
    items: ["Introduction", "Get Started", "Tutorials", "Changelog"],
  },
  { title: "Settings", items: ["General", "Team", "Billing", "Limits"] },
]

const groups = [
  {
    title: "Projects",
    items: ["Design Engineering", "Sales & Marketing", "Travel"],
  },
  { title: "Support", items: ["Support", "Feedback"] },
]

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
  const sidebarRef = useRef<HTMLDivElement>(null)
  const contentId = useId()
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
        <Sidebar ref={sidebarRef} variant="inset" xstyle={styles.panel}>
          <SidebarHeader>
            <Text>Acme Inc.</Text>
          </SidebarHeader>
          <SidebarContent>
            {sections.map((section) => (
              <SidebarGroup key={section.title}>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <Collapsible
                      defaultOpen={section.title === sections[0]?.title}
                    >
                      <CollapsibleTrigger aria-label={section.title}>
                        {section.title}
                      </CollapsibleTrigger>
                      <CollapsiblePanel>
                        <SidebarMenuSub>
                          {section.items.map((label) =>
                            !label
                              .toLowerCase()
                              .includes(search.toLowerCase()) ? null : (
                              <SidebarMenuSubItem key={label}>
                                <SidebarMenuSubButton
                                  href={`#${contentId}`}
                                  isActive={selected === label}
                                  onClick={() => setSelected(label)}
                                >
                                  {label}
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ),
                          )}
                        </SidebarMenuSub>
                      </CollapsiblePanel>
                    </Collapsible>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroup>
            ))}
            {groups.map((group) => (
              <SidebarGroup key={group.title}>
                <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
                <SidebarMenu>
                  {group.items.map((label) => (
                    <SidebarMenuItem key={label}>
                      <SidebarMenuButton
                        isActive={label === selected}
                        onClick={() => setSelected(label)}
                      >
                        <SidebarMenuText>{label}</SidebarMenuText>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>
            ))}
          </SidebarContent>
          <SidebarFooter>
            <Menu>
              <MenuTrigger>Account</MenuTrigger>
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
        <Stack xstyle={styles.body}>
          <Heading id={contentId}>{selected}</Heading>
        </Stack>
      </HStack>
    </SidebarProvider>
  )
}
