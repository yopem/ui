"use client"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsiblePanel,
} from "@registry/providers/base-ui/components/ui/collapsible"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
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

export function Sidebar02() {
  const [selected, setSelected] = useState("Installation")
  const [search, setSearch] = useState("")

  return (
    <SidebarProvider xstyle={styles.frame}>
      <Sidebar xstyle={styles.panel}>
        <SidebarHeader>
          <Text>Documentation</Text>
          <label>
            {" "}
            Version{" "}
            <select>
              <option>1.0.0</option>
              <option>1.1.0</option>
              <option>2.0.0</option>
            </select>
          </label>
          <SidebarInput
            type="search"
            aria-label="Search navigation"
            value={search}
            onChange={(event) => setSearch(event.currentTarget.value)}
          />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <Collapsible defaultOpen>
              <CollapsibleTrigger>Getting Started</CollapsibleTrigger>
              <CollapsiblePanel>
                <SidebarMenu>
                  {["Installation", "Project Structure"].map((label) =>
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
              </CollapsiblePanel>
            </Collapsible>
          </SidebarGroup>
          <SidebarGroup>
            <Collapsible defaultOpen>
              <CollapsibleTrigger>Build Your Application</CollapsibleTrigger>
              <CollapsiblePanel>
                <SidebarMenu>
                  {["Routing", "Data Fetching", "Rendering", "Caching"].map(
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
              </CollapsiblePanel>
            </Collapsible>
          </SidebarGroup>
          <SidebarGroup>
            <Collapsible defaultOpen>
              <CollapsibleTrigger>Architecture</CollapsibleTrigger>
              <CollapsiblePanel>
                <SidebarMenu>
                  {["Accessibility", "Fast Refresh", "Supported Browsers"].map(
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
              </CollapsiblePanel>
            </Collapsible>
          </SidebarGroup>
          <SidebarGroup>
            <Collapsible defaultOpen>
              <CollapsibleTrigger>Community</CollapsibleTrigger>
              <CollapsiblePanel>
                <SidebarMenu>
                  {["Contribution Guide"].map((label) =>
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
              </CollapsiblePanel>
            </Collapsible>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <Stack xstyle={styles.body}>
        <SidebarTrigger />
        <Heading>{selected}</Heading>
      </Stack>
    </SidebarProvider>
  )
}
