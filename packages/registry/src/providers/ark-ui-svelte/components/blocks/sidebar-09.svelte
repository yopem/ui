<script module lang="ts">
  import SidebarWorkspace from "./sidebar-workspace.svelte"
  import { HStack } from "@registry/providers/ark-ui-svelte/components/ui/hstack/index"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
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
    SidebarTrigger,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"
  import {
    Archive as ArchiveIcon,
    File as FileIcon,
    Inbox as InboxIcon,
    Send as SendIcon,
    Trash as TrashIcon,
  } from "@lucide/svelte"
  import SidebarAccount from "./sidebar-account.svelte"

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

  const styles = {
    frame: "yp-block-sidebar-09-frame",
    panel: "yp-block-sidebar-09-panel",
    row: "yp-block-sidebar-09-row",
    rail: "yp-block-sidebar-09-rail",
    messages: "yp-block-sidebar-09-messages",
    mail: "yp-block-sidebar-09-mail",
    mailHeader: "yp-block-sidebar-09-mail-header",
    teaser: "yp-block-sidebar-09-teaser",
    pageTitle: "yp-block-sidebar-09-page-title",
  }
</script>

<script lang="ts">
  let sidebarRef = $state<HTMLDivElement | null>(null)

  const sidebarPortalProps = $derived({ container: sidebarRef })

  let selected = $state("Inbox")

  let open = $state(true)

  let subject = $state("")

  const folderMessages = $derived(
    messages.filter((item) => item.folder === selected),
  )

  const message = $derived(
    folderMessages.find((item) => item.subject === subject),
  )

  function folderSelection(event: MouseEvent & { currentTarget: HTMLElement }) {
    const folder = event.currentTarget.dataset.folder

    if (folder === undefined) return

    setSubject("")
    setSelected(folder)
    setOpen(true)
  }

  const handleFolderSelection = folderSelection

  function messageSelection(
    event: MouseEvent & { currentTarget: HTMLButtonElement },
  ) {
    const subject = event.currentTarget.dataset.subject

    if (subject !== undefined) setSubject(subject)
  }

  const handleMessageSelection = messageSelection

  function setSelected(value: typeof selected) {
    selected = value
  }

  function setOpen(value: typeof open) {
    open = value
  }

  function setSubject(value: typeof subject) {
    subject = value
  }
</script>

{#snippet content1()}
  <Heading class={styles.pageTitle}>{selected}</Heading>
{/snippet}

{#snippet content2()}
  <SidebarTrigger data-block-hover="control" />
{/snippet}

<SidebarProvider {open} onOpenChange={setOpen} class={styles.frame}>
  <Sidebar bind:ref={sidebarRef} collapsible="icon" class={styles.panel}>
    <HStack class={styles.row}>
      <Sidebar collapsible="none" class={styles.rail}>
        <SidebarHeader><Text>Mail</Text></SidebarHeader><SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Mail</SidebarGroupLabel><SidebarMenu>
              {#each [{ label: "Inbox", icon: InboxIcon }, { label: "Drafts", icon: FileIcon }, { label: "Sent", icon: SendIcon }, { label: "Junk", icon: ArchiveIcon }, { label: "Trash", icon: TrashIcon }] as { label, icon: Icon } (label)}
                <SidebarMenuItem>
                  <SidebarMenuButton
                    data-block-hover="control"
                    aria-label={label}
                    title={label}
                    active={selected === label}
                    data-folder={label}
                    onclick={handleFolderSelection}
                  >
                    <Icon aria-hidden="true" size={16} />
                  </SidebarMenuButton>
                </SidebarMenuItem>
              {/each}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent><SidebarAccount
          {selected}
          portalProps={sidebarPortalProps}
          handleSelection={handleFolderSelection}
        />
      </Sidebar><Sidebar collapsible="none" class={styles.messages}>
        <SidebarHeader><Text>{selected}</Text></SidebarHeader><SidebarContent>
          <SidebarMenu>
            {#each folderMessages as item (item.subject)}
              <SidebarMenuItem>
                <SidebarMenuButton
                  data-block-hover="control"
                  active={message?.subject === item.subject}
                  data-subject={item.subject}
                  onclick={handleMessageSelection}
                  class={styles.mail}
                >
                  <SidebarMenuText class={styles.mailHeader}>
                    {item.name}<SidebarMenuText>{item.date}</SidebarMenuText>
                  </SidebarMenuText><SidebarMenuText>
                    {item.subject}
                  </SidebarMenuText><SidebarMenuText class={styles.teaser}>
                    {item.teaser}
                  </SidebarMenuText>
                </SidebarMenuButton>
              </SidebarMenuItem>
            {/each}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
    </HStack><SidebarRail />
  </Sidebar><SidebarWorkspace
    title={content1}
    trigger={content2}
    trail="All Inboxes"
    layout="feed"
  >
    {#if message}<Stack>
        <Text>{message.name}· {message.date}</Text><Heading>
          {message.subject}
        </Heading><Text>{message.teaser}</Text>
      </Stack>{/if}
  </SidebarWorkspace>
</SidebarProvider>

<style>
  :global(.yp-block-sidebar-09-frame) {
    --sidebar-width: 350px;
    position: relative;
    block-size: 100svh;
    min-block-size: 0;
    overflow: hidden;
    background-color: var(--background);
  }

  @media (min-width: 800px) {
    :global(.yp-block-sidebar-09-panel) {
      position: absolute;
      block-size: auto;
    }
  }

  :global(.yp-block-sidebar-09-row) {
    align-items: stretch;
    gap: 0;
    overflow: hidden;
    block-size: 100%;
  }

  :global(.yp-block-sidebar-09-rail) {
    inline-size: 3.5rem;
    flex-shrink: 0;
  }

  :global(.yp-block-sidebar-09-messages) {
    min-inline-size: 0;
    flex: 1;
  }

  :global(.yp-block-sidebar-09-mail) {
    height: auto;
    min-block-size: 5rem;
    align-items: stretch;
    flex-direction: column;
    gap: 0.25rem;
    padding: 0.75rem;
    white-space: normal;
    border-block-end: 1px solid var(--border);
    border-radius: 0;
  }

  :global(.yp-block-sidebar-09-mail-header) {
    display: flex;
    justify-content: space-between;
    gap: 0.25rem;
  }

  :global(.yp-block-sidebar-09-teaser) {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    color: var(--muted-foreground);
    font-size: 0.75rem;
  }

  :global(.yp-block-sidebar-09-page-title) {
    font-size: 0.875rem;
    font-weight: 500;
    overflow-wrap: anywhere;
  }
</style>
