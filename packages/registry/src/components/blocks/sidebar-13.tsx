"use client"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import {
  Dialog,
  DialogTrigger,
  DialogPopup,
  DialogTitle,
} from "@registry/providers/base-ui/components/ui/dialog"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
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

export function Sidebar13() {
  const [selected, setSelected] = useState("Notifications")

  return (
    <Dialog>
      <DialogTrigger>Open settings</DialogTrigger>
      <DialogPopup>
        <DialogTitle>Settings</DialogTitle>
        <SidebarProvider xstyle={styles.frame}>
          <Sidebar collapsible="none" xstyle={styles.panel}>
            <SidebarHeader>
              <Text>Settings</Text>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Settings</SidebarGroupLabel>
                <SidebarMenu>
                  {[
                    "Notifications",
                    "Navigation",
                    "Appearance",
                    "Language",
                    "Privacy",
                    "Advanced",
                  ].map((label) => (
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
            <Heading>{selected}</Heading>
          </Stack>
        </SidebarProvider>
      </DialogPopup>
    </Dialog>
  )
}
