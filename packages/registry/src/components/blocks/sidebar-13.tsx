"use client"

import type { ChangeEvent, ComponentProps, MouseEvent, ReactNode } from "react"

import { SidebarWorkspace } from "@registry/components/blocks/sidebar-workspace"
import { NativeSelect } from "@registry/components/ui/native-select"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import {
  Dialog,
  DialogTrigger,
  DialogPopup,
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
import {
  BellIcon,
  CheckIcon,
  FileTextIcon,
  GlobeIcon,
  HomeIcon,
  KeyboardIcon,
  LinkIcon,
  LockIcon,
  MenuIcon,
  MessageCircleIcon,
  PaintbrushIcon,
  SettingsIcon,
  VideoIcon,
} from "lucide-react"
import { useState } from "react"

const groups = [
  {
    title: "Settings",
    items: [
      "Notifications",
      "Navigation",
      "Home",
      "Appearance",
      "Messages & media",
      "Language & region",
      "Accessibility",
      "Mark as read",
      "Audio & video",
      "Connected accounts",
      "Privacy & visibility",
      "Advanced",
    ],
  },
]

const navigationIcons = new Map<string, ReactNode>(
  Object.entries({
    Notifications: <BellIcon aria-hidden="true" size={16} />,
    Navigation: <MenuIcon aria-hidden="true" size={16} />,
    Home: <HomeIcon aria-hidden="true" size={16} />,
    Appearance: <PaintbrushIcon aria-hidden="true" size={16} />,
    "Messages & media": <MessageCircleIcon aria-hidden="true" size={16} />,
    "Language & region": <GlobeIcon aria-hidden="true" size={16} />,
    Accessibility: <KeyboardIcon aria-hidden="true" size={16} />,
    "Mark as read": <CheckIcon aria-hidden="true" size={16} />,
    "Audio & video": <VideoIcon aria-hidden="true" size={16} />,
    "Connected accounts": <LinkIcon aria-hidden="true" size={16} />,
    "Privacy & visibility": <LockIcon aria-hidden="true" size={16} />,
    Advanced: <SettingsIcon aria-hidden="true" size={16} />,
  }),
)

const styles = stylex.create({
  settingsNav: {
    display: { default: "none", "@media (min-width: 800px)": "flex" },
    flexShrink: 0,
  },
  mobilePicker: {
    display: { default: "block", "@media (min-width: 800px)": "none" },
  },
  launcher: {
    minBlockSize: "100svh",
    alignItems: "center",
    justifyContent: "center",
  },
  dialog: { inlineSize: "min(48rem,96vw)", maxInlineSize: "96vw" },
  frame: {
    position: "relative",
    blockSize: "min(34rem, 75svh)",
    minBlockSize: 0,
    backgroundColor: tokens["--background"],
  },
  pageTitle: {
    fontSize: "0.875rem",
    fontWeight: 500,
    overflowWrap: "anywhere",
  },
})

export function Sidebar13({
  defaultOpen = true,
  popupProps,
}: {
  defaultOpen?: boolean
  popupProps?: ComponentProps<typeof DialogPopup>
} = {}) {
  const [selected, setSelected] = useState("Notifications")

  function sectionChange(event: ChangeEvent<HTMLSelectElement>) {
    setSelected(event.currentTarget.value)
  }

  const handleSectionChange = useEventCallback(sectionChange)

  function selectItem(event: MouseEvent<HTMLElement>) {
    const selection = event.currentTarget.dataset.selection

    if (selection !== undefined) setSelected(selection)
  }

  const handleSelection = useEventCallback(selectItem)

  return (
    <Stack xstyle={styles.launcher}>
      <Dialog defaultOpen={defaultOpen}>
        <DialogTrigger>Open settings</DialogTrigger>
        <DialogPopup
          frameTitle="Settings"
          aria-label="Settings"
          {...popupProps}
          xstyle={[styles.dialog, popupProps?.xstyle]}
        >
          <SidebarProvider xstyle={styles.frame}>
            <Sidebar collapsible="none" xstyle={styles.settingsNav}>
              <SidebarHeader>
                <Text>Settings</Text>
              </SidebarHeader>
              <SidebarContent>
                {groups.map((group) => (
                  <SidebarGroup key={group.title}>
                    <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
                    <SidebarMenu>
                      {group.items.map((label) => (
                        <SidebarMenuItem key={label}>
                          <SidebarMenuButton
                            isActive={label === selected}
                            data-selection={label}
                            onClick={handleSelection}
                          >
                            {navigationIcons.get(label) ?? (
                              <FileTextIcon aria-hidden="true" size={16} />
                            )}
                            <SidebarMenuText>{label}</SidebarMenuText>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroup>
                ))}
              </SidebarContent>
              <SidebarRail />
            </Sidebar>
            <SidebarWorkspace
              title={<Heading xstyle={styles.pageTitle}>{selected}</Heading>}
              trail="Settings"
              layout="settings"
              actions={
                <Stack xstyle={styles.mobilePicker}>
                  <NativeSelect
                    aria-label="Settings section"
                    value={selected}
                    onChange={handleSectionChange}
                  >
                    {groups
                      .flatMap((group) => group.items)
                      .map((label) => (
                        <option key={label}>{label}</option>
                      ))}
                  </NativeSelect>
                </Stack>
              }
            />
          </SidebarProvider>
        </DialogPopup>
      </Dialog>
    </Stack>
  )
}
