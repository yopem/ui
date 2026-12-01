import type { MouseEvent } from "react"

import { HStack } from "@registry/components/ui/hstack"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@registry/providers/ark-ui/components/ui/sidebar"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { CalendarDaysIcon, ClipboardListIcon, HouseIcon } from "lucide-react"
import { useState } from "react"

const styles = stylex.create({
  preview: {
    backgroundColor: tokens["--sidebar"],
    borderColor: tokens["--border"],
    borderRadius: tokens["--radius"],
    borderStyle: "solid",
    borderWidth: 1,
    minBlockSize: "16rem",
    position: "relative",
  },
  sidebar: {
    "@media (min-width: 800px)": { blockSize: "auto", position: "absolute" },
    visibility: {
      default: null,
      ':is([data-slot="sidebar"][data-collapsible="offcanvas"] *)': "hidden",
    },
  },
  inset: { minInlineSize: 0 },
  header: {
    borderBlockEndColor: tokens["--border"],
    borderBlockEndStyle: "solid",
    borderBlockEndWidth: 1,
    padding: `calc(${tokens["--spacing"]} * 2)`,
  },
  body: { padding: `calc(${tokens["--spacing"]} * 4)` },
})

const sections = [
  { name: "Overview", icon: HouseIcon, detail: "Review station activity." },
  {
    name: "Station records",
    icon: ClipboardListIcon,
    detail: "Read the latest field observations.",
  },
  {
    name: "Calendar",
    icon: CalendarDaysIcon,
    detail: "Check upcoming visits.",
  },
] as const

export function Preview() {
  const [section, setSection] = useState<(typeof sections)[number]>(sections[0])

  const handleSectionClick = useEventCallback(function selectSection(
    event: MouseEvent<HTMLButtonElement>,
  ) {
    const next = sections.find(
      (item) => item.name === event.currentTarget.value,
    )

    if (next) setSection(next)
  })

  return (
    <SidebarProvider xstyle={styles.preview}>
      <Sidebar variant="inset" xstyle={styles.sidebar}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {sections.map((item) => (
                  <SidebarMenuItem key={item.name}>
                    <SidebarMenuButton
                      aria-pressed={item === section}
                      isActive={item === section}
                      onClick={handleSectionClick}
                      value={item.name}
                    >
                      <item.icon aria-hidden="true" size="1rem" />
                      {item.name}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset asChild xstyle={styles.inset}>
        <section aria-label="Station workspace">
          <HStack xstyle={styles.header}>
            <SidebarTrigger />
            <Text>Field station</Text>
          </HStack>
          <Stack xstyle={styles.body}>
            <Text>{section.name}</Text>
            <Text>{section.detail}</Text>
          </Stack>
        </section>
      </SidebarInset>
    </SidebarProvider>
  )
}
