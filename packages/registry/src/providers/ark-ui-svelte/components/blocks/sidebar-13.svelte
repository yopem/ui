<script module lang="ts">
  import { clsx } from "clsx"
  import type { Snippet, ComponentProps } from "svelte"
  import BlockSelect from "./block-select.svelte"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import {
    Dialog,
    DialogTrigger,
    DialogPopup,
  } from "@registry/providers/ark-ui-svelte/components/ui/dialog/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import {
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarProvider,
    SidebarRail,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"
  import {
    Bell as BellIcon,
    Check as CheckIcon,
    Globe as GlobeIcon,
    House as HomeIcon,
    Keyboard as KeyboardIcon,
    Link as LinkIcon,
    Lock as LockIcon,
    Menu as MenuIcon,
    MessageCircle as MessageCircleIcon,
    Paintbrush as PaintbrushIcon,
    Settings as SettingsIcon,
    Video as VideoIcon,
  } from "@lucide/svelte"
  import SidebarNavigationGroups from "./sidebar-navigation-groups.svelte"
  import SidebarWorkspace from "./sidebar-workspace.svelte"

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

  const sectionOptions = groups.flatMap((group) =>
    group.items.map((label) => ({ value: label, label })),
  )

  const styles = {
    settingsNav: "yp-block-sidebar-13-settings-nav",
    mobilePicker: "yp-block-sidebar-13-mobile-picker",
    launcher: "yp-block-sidebar-13-launcher",
    dialog: "yp-block-sidebar-13-dialog",
    frame: "yp-block-sidebar-13-frame",
    pageTitle: "yp-block-sidebar-13-page-title",
  }
</script>

<script lang="ts">
  const navigationIcons = new Map<string, Snippet | string>(
    Object.entries({
      Notifications: content3,
      Navigation: content4,
      Home: content5,
      Appearance: content6,
      "Messages & media": content7,
      "Language & region": content8,
      Accessibility: content9,
      "Mark as read": content10,
      "Audio & video": content11,
      "Connected accounts": content12,
      "Privacy & visibility": content13,
      Advanced: content14,
    }),
  )

  let {
    defaultOpen = true,
    popupProps,
  }: {
    defaultOpen?: boolean
    popupProps?: ComponentProps<typeof DialogPopup>
  } = $props()

  let selected = $state("Notifications")

  function sectionChange(value: string) {
    setSelected(value)
  }

  const handleSectionChange = sectionChange

  function selectItem(event: MouseEvent & { currentTarget: HTMLElement }) {
    const selection = event.currentTarget.dataset.selection

    if (selection !== undefined) setSelected(selection)
  }

  const handleSelection = selectItem

  function setSelected(value: typeof selected) {
    selected = value
  }
</script>

{#snippet content1()}
  <Heading class={styles.pageTitle}>{selected}</Heading>
{/snippet}

{#snippet content2()}
  <Stack class={styles.mobilePicker}>
    <BlockSelect
      aria-label="Settings section"
      value={selected}
      onValueChange={handleSectionChange}
      options={sectionOptions}
    />
  </Stack>
{/snippet}

{#snippet content3()}
  <BellIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content4()}
  <MenuIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content5()}
  <HomeIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content6()}
  <PaintbrushIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content7()}
  <MessageCircleIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content8()}
  <GlobeIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content9()}
  <KeyboardIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content10()}
  <CheckIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content11()}
  <VideoIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content12()}
  <LinkIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content13()}
  <LockIcon aria-hidden="true" size={16} />
{/snippet}

{#snippet content14()}
  <SettingsIcon aria-hidden="true" size={16} />
{/snippet}

<Stack class={styles.launcher}>
  <Dialog {defaultOpen}>
    <DialogTrigger data-block-hover="control">
      Open settings
    </DialogTrigger><DialogPopup
      frameTitle="Settings"
      aria-label="Settings"
      {...popupProps}
      class={clsx(styles.dialog, popupProps?.class)}
    >
      <SidebarProvider class={styles.frame}>
        <Sidebar collapsible="none" class={styles.settingsNav}>
          <SidebarHeader><Text>Settings</Text></SidebarHeader><SidebarContent>
            <SidebarNavigationGroups
              {groups}
              {navigationIcons}
              {selected}
              {handleSelection}
            />
          </SidebarContent><SidebarRail />
        </Sidebar><SidebarWorkspace
          title={content1}
          trail="Settings"
          layout="settings"
          actions={content2}
        />
      </SidebarProvider>
    </DialogPopup>
  </Dialog>
</Stack>

<style>
  :global(.yp-block-sidebar-13-settings-nav) {
    display: none;
    flex-shrink: 0;
  }

  @media (min-width: 800px) {
    :global(.yp-block-sidebar-13-settings-nav) {
      display: flex;
    }
  }

  :global(.yp-block-sidebar-13-mobile-picker) {
    display: block;
  }

  @media (min-width: 800px) {
    :global(.yp-block-sidebar-13-mobile-picker) {
      display: none;
    }
  }

  :global(.yp-block-sidebar-13-launcher) {
    min-block-size: 100svh;
    align-items: center;
    justify-content: center;
  }

  :global(.yp-block-sidebar-13-dialog) {
    inline-size: min(48rem, 96vw);
    max-inline-size: 96vw;
  }

  :global(.yp-block-sidebar-13-frame) {
    position: relative;
    block-size: min(34rem, 75svh);
    min-block-size: 0;
    background-color: var(--background);
  }

  :global(.yp-block-sidebar-13-page-title) {
    font-size: 0.875rem;
    font-weight: 500;
    overflow-wrap: anywhere;
  }
</style>
