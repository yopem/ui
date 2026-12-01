"use client"

import type { MouseEvent } from "react"

import {
  sidebarLayoutStyles,
  SidebarWorkspace,
} from "@registry/components/blocks/sidebar-workspace"
import { HStack } from "@registry/components/ui/hstack"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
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
import {
  ArchiveIcon,
  FileIcon,
  InboxIcon,
  SendIcon,
  TrashIcon,
} from "lucide-react"
import { useRef, useState } from "react"

const messages = [
  {
    name: "William Smith",
    subject: "Meeting Tomorrow",
    date: "09:34 AM",
    teaser:
      "Hi team, just a reminder about our meeting tomorrow at 10 AM.\nPlease come prepared with your project updates.",
    folder: "Inbox",
  },
  {
    name: "Alice Smith",
    subject: "Re: Project Update",
    date: "Yesterday",
    teaser:
      "Thanks for the update. The progress looks great so far.\nLet's schedule a call to discuss the next steps.",
    folder: "Inbox",
  },
  {
    name: "Bob Johnson",
    subject: "Weekend Plans",
    date: "2 days ago",
    teaser:
      "Hey everyone! I'm thinking of organizing a team outing this weekend.\nWould you be interested in a hiking trip or a beach day?",
    folder: "Inbox",
  },
  {
    name: "Emily Davis",
    subject: "Re: Question about Budget",
    date: "2 days ago",
    teaser:
      "I've reviewed the budget numbers you sent over.\nCan we set up a quick call to discuss some potential adjustments?",
    folder: "Inbox",
  },
  {
    name: "Michael Wilson",
    subject: "Important Announcement",
    date: "1 week ago",
    teaser:
      "Please join us for an all-hands meeting this Friday at 3 PM.\nWe have some exciting news to share about the company's future.",
    folder: "Inbox",
  },
  {
    name: "Sarah Brown",
    subject: "Re: Feedback on Proposal",
    date: "1 week ago",
    teaser:
      "Thank you for sending over the proposal. I've reviewed it and have some thoughts.\nCould we schedule a meeting to discuss my feedback in detail?",
    folder: "Drafts",
  },
  {
    name: "David Lee",
    subject: "New Project Idea",
    date: "1 week ago",
    teaser:
      "I've been brainstorming and came up with an interesting project concept.\nDo you have time this week to discuss its potential impact and feasibility?",
    folder: "Sent",
  },
  {
    name: "Olivia Wilson",
    subject: "Vacation Plans",
    date: "1 week ago",
    teaser:
      "Just a heads up that I'll be taking a two-week vacation next month.\nI'll make sure all my projects are up to date before I leave.",
    folder: "Sent",
  },
  {
    name: "James Martin",
    subject: "Re: Conference Registration",
    date: "1 week ago",
    teaser:
      "I've completed the registration for the upcoming tech conference.\nLet me know if you need any additional information from my end.",
    folder: "Junk",
  },
  {
    name: "Sophia White",
    subject: "Team Dinner",
    date: "1 week ago",
    teaser:
      "To celebrate our recent project success, I'd like to organize a team dinner.\nAre you available next Friday evening? Please let me know your preferences.",
    folder: "Trash",
  },
]

const styles = stylex.create({
  frame: {
    "--sidebar-width": "350px",
    position: "relative",
    blockSize: "100svh",
    minBlockSize: 0,
    overflow: "hidden",
    backgroundColor: tokens["--background"],
  },
  panel: {
    "@media (min-width: 800px)": { position: "absolute", blockSize: "auto" },
  },
  row: { alignItems: "stretch", gap: 0, overflow: "hidden", blockSize: "100%" },
  rail: { inlineSize: "3.5rem", flexShrink: 0 },
  messages: { minInlineSize: 0, flex: 1 },
  mail: {
    height: "auto",
    minBlockSize: "5rem",
    alignItems: "stretch",
    flexDirection: "column",
    gap: "0.25rem",
    padding: "0.75rem",
    whiteSpace: "normal",
    borderBlockEnd: `1px solid ${tokens["--border"]}`,
    borderRadius: 0,
  },
  mailHeader: {
    display: "flex",
    justifyContent: "space-between",
    gap: "0.25rem",
  },
  teaser: {
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    color: tokens["--muted-foreground"],
    fontSize: "0.75rem",
  },
  pageTitle: {
    fontSize: "0.875rem",
    fontWeight: 500,
    overflowWrap: "anywhere",
  },
})

export function Sidebar09() {
  const sidebarRef = useRef<HTMLDivElement>(null)
  const [sidebarPortalProps] = useState(() => ({ container: sidebarRef }))

  const [selected, setSelected] = useState("Inbox")
  const [open, setOpen] = useState(true)
  const [subject, setSubject] = useState("")
  const folderMessages = messages.filter((item) => item.folder === selected)

  const message = folderMessages.find((item) => item.subject === subject)

  function folderSelection(event: MouseEvent<HTMLElement>) {
    const folder = event.currentTarget.dataset.folder

    if (folder === undefined) return

    setSubject("")
    setSelected(folder)
    setOpen(true)
  }

  const handleFolderSelection = useEventCallback(folderSelection)

  function messageSelection(event: MouseEvent<HTMLButtonElement>) {
    const subject = event.currentTarget.dataset.subject

    if (subject !== undefined) setSubject(subject)
  }

  const handleMessageSelection = useEventCallback(messageSelection)

  return (
    <SidebarProvider open={open} onOpenChange={setOpen} xstyle={styles.frame}>
      <Sidebar ref={sidebarRef} collapsible="icon" xstyle={styles.panel}>
        <HStack xstyle={styles.row}>
          <Sidebar collapsible="none" xstyle={styles.rail}>
            <SidebarHeader>
              <Text>Mail</Text>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Mail</SidebarGroupLabel>
                <SidebarMenu>
                  {[
                    { label: "Inbox", icon: InboxIcon },
                    { label: "Drafts", icon: FileIcon },
                    { label: "Sent", icon: SendIcon },
                    { label: "Junk", icon: ArchiveIcon },
                    { label: "Trash", icon: TrashIcon },
                  ].map(({ label, icon: Icon }) => (
                    <SidebarMenuItem key={label}>
                      <SidebarMenuButton
                        data-block-hover="control"
                        aria-label={label}
                        title={label}
                        isActive={selected === label}
                        data-folder={label}
                        onClick={handleFolderSelection}
                      >
                        <Icon aria-hidden="true" size={16} />
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter>
              <Menu>
                <MenuTrigger
                  data-block-hover="control"
                  xstyle={sidebarLayoutStyles.row}
                >
                  Account
                </MenuTrigger>
                <MenuPopup portalProps={sidebarPortalProps}>
                  <MenuRadioGroup value={selected}>
                    <MenuRadioItem
                      value="Profile"
                      data-selection="Profile"
                      onClick={handleFolderSelection}
                    >
                      Profile
                    </MenuRadioItem>
                    <MenuRadioItem
                      value="Preferences"
                      data-selection="Preferences"
                      onClick={handleFolderSelection}
                    >
                      Preferences
                    </MenuRadioItem>
                  </MenuRadioGroup>
                </MenuPopup>
              </Menu>
            </SidebarFooter>
          </Sidebar>
          <Sidebar collapsible="none" xstyle={styles.messages}>
            <SidebarHeader>
              <Text>{selected}</Text>
            </SidebarHeader>
            <SidebarContent>
              <SidebarMenu>
                {folderMessages.map((item) => (
                  <SidebarMenuItem key={item.subject}>
                    <SidebarMenuButton
                      data-block-hover="control"
                      xstyle={styles.mail}
                      isActive={message?.subject === item.subject}
                      data-subject={item.subject}
                      onClick={handleMessageSelection}
                    >
                      <SidebarMenuText xstyle={styles.mailHeader}>
                        {item.name}
                        <SidebarMenuText>{item.date}</SidebarMenuText>
                      </SidebarMenuText>
                      <SidebarMenuText>{item.subject}</SidebarMenuText>
                      <SidebarMenuText xstyle={styles.teaser}>
                        {item.teaser}
                      </SidebarMenuText>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarContent>
          </Sidebar>
        </HStack>
        <SidebarRail />
      </Sidebar>
      <SidebarWorkspace
        title={<Heading xstyle={styles.pageTitle}>{selected}</Heading>}
        trigger={<SidebarTrigger data-block-hover="control" />}
        trail="All Inboxes"
        layout="feed"
      >
        {message && (
          <Stack>
            <Text>
              {message.name} · {message.date}
            </Text>
            <Heading>{message.subject}</Heading>
            <Text>{message.teaser}</Text>
          </Stack>
        )}
      </SidebarWorkspace>
    </SidebarProvider>
  )
}
