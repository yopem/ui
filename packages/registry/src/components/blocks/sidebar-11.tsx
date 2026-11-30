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

export function Sidebar11() {
  const [selected, setSelected] = useState("page.tsx")

  return (
    <SidebarProvider xstyle={styles.frame}>
      <Sidebar xstyle={styles.panel}>
        <SidebarHeader>
          <Text>Files</Text>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <Collapsible defaultOpen>
              <CollapsibleTrigger>app</CollapsibleTrigger>
              <CollapsiblePanel>
                <SidebarMenu>
                  {["layout.tsx", "page.tsx"].map((label) => (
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
              </CollapsiblePanel>
            </Collapsible>
          </SidebarGroup>
          <SidebarGroup>
            <Collapsible defaultOpen>
              <CollapsibleTrigger>components</CollapsibleTrigger>
              <CollapsiblePanel>
                <SidebarMenu>
                  {["button.tsx", "dialog.tsx"].map((label) => (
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
              </CollapsiblePanel>
            </Collapsible>
          </SidebarGroup>
          <SidebarGroup>
            <Collapsible defaultOpen>
              <CollapsibleTrigger>lib</CollapsibleTrigger>
              <CollapsiblePanel>
                <SidebarMenu>
                  {["utils.ts"].map((label) => (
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
