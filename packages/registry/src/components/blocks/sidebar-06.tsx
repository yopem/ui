"use client"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { Input } from "@registry/providers/base-ui/components/ui/input"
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

export function Sidebar06() {
  const [selected, setSelected] = useState("Installation")

  return (
    <SidebarProvider xstyle={styles.frame}>
      <Sidebar xstyle={styles.panel}>
        <SidebarHeader>
          <Text>Documentation</Text>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <Menu>
              <MenuTrigger>Getting Started</MenuTrigger>
              <MenuPopup>
                <MenuRadioGroup value={selected}>
                  <MenuRadioItem
                    value="Installation"
                    onClick={() => setSelected("Installation")}
                  >
                    Installation
                  </MenuRadioItem>
                  <MenuRadioItem
                    value="Project Structure"
                    onClick={() => setSelected("Project Structure")}
                  >
                    Project Structure
                  </MenuRadioItem>
                </MenuRadioGroup>
              </MenuPopup>
            </Menu>
          </SidebarGroup>
          <SidebarGroup>
            <Menu>
              <MenuTrigger>Build Your Application</MenuTrigger>
              <MenuPopup>
                <MenuRadioGroup value={selected}>
                  <MenuRadioItem
                    value="Routing"
                    onClick={() => setSelected("Routing")}
                  >
                    Routing
                  </MenuRadioItem>
                  <MenuRadioItem
                    value="Data Fetching"
                    onClick={() => setSelected("Data Fetching")}
                  >
                    Data Fetching
                  </MenuRadioItem>
                  <MenuRadioItem
                    value="Rendering"
                    onClick={() => setSelected("Rendering")}
                  >
                    Rendering
                  </MenuRadioItem>
                  <MenuRadioItem
                    value="Caching"
                    onClick={() => setSelected("Caching")}
                  >
                    Caching
                  </MenuRadioItem>
                </MenuRadioGroup>
              </MenuPopup>
            </Menu>
          </SidebarGroup>
          <SidebarGroup>
            <Menu>
              <MenuTrigger>Architecture</MenuTrigger>
              <MenuPopup>
                <MenuRadioGroup value={selected}>
                  <MenuRadioItem
                    value="Accessibility"
                    onClick={() => setSelected("Accessibility")}
                  >
                    Accessibility
                  </MenuRadioItem>
                  <MenuRadioItem
                    value="Fast Refresh"
                    onClick={() => setSelected("Fast Refresh")}
                  >
                    Fast Refresh
                  </MenuRadioItem>
                  <MenuRadioItem
                    value="Supported Browsers"
                    onClick={() => setSelected("Supported Browsers")}
                  >
                    Supported Browsers
                  </MenuRadioItem>
                </MenuRadioGroup>
              </MenuPopup>
            </Menu>
          </SidebarGroup>
          <SidebarGroup>
            <Menu>
              <MenuTrigger>Community</MenuTrigger>
              <MenuPopup>
                <MenuRadioGroup value={selected}>
                  <MenuRadioItem
                    value="Contribution Guide"
                    onClick={() => setSelected("Contribution Guide")}
                  >
                    Contribution Guide
                  </MenuRadioItem>
                </MenuRadioGroup>
              </MenuPopup>
            </Menu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <form onSubmit={(event) => event.preventDefault()}>
            <Text>Subscribe to updates</Text>
            <Input type="email" aria-label="Email" required />
            <Button type="submit">Subscribe</Button>
          </form>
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
