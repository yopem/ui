import type { useSidebar } from "@registry/providers/ark-ui-svelte/lib/sidebar"

import "@registry/providers/ark-ui-svelte/styles/catalog.css"

export { default as SidebarInset } from "./sidebar-inset.svelte"

export { default as SidebarHeader } from "./sidebar-header.svelte"

export { default as SidebarFooter } from "./sidebar-footer.svelte"

export { default as SidebarSeparator } from "./sidebar-separator.svelte"

export { default as SidebarContent } from "./sidebar-content.svelte"

export { default as SidebarGroup } from "./sidebar-group.svelte"

export { default as SidebarGroupLabel } from "./sidebar-group-label.svelte"

export { default as SidebarGroupAction } from "./sidebar-group-action.svelte"

export { default as SidebarGroupContent } from "./sidebar-group-content.svelte"

export { default as SidebarMenu } from "./sidebar-menu.svelte"

export { default as SidebarMenuItem } from "./sidebar-menu-item.svelte"

export { default as SidebarMenuButton } from "./sidebar-menu-button.svelte"

export { default as SidebarMenuAction } from "./sidebar-menu-action.svelte"

export { default as SidebarMenuBadge } from "./sidebar-menu-badge.svelte"

export { default as SidebarMenuSkeleton } from "./sidebar-menu-skeleton.svelte"

export { default as SidebarMenuSub } from "./sidebar-menu-sub.svelte"

export { default as SidebarMenuSubItem } from "./sidebar-menu-sub-item.svelte"

export { default as SidebarMenuSubButton } from "./sidebar-menu-sub-button.svelte"

export { default as SidebarMenuText } from "./sidebar-menu-text.svelte"

export { default as SidebarInput } from "./sidebar-input.svelte"

export { default as SidebarTrigger } from "./sidebar-trigger.svelte"

export { default as SidebarRail } from "./sidebar-rail.svelte"

export { default as SidebarProvider } from "./sidebar-provider.svelte"

export { default as Sidebar } from "./sidebar.svelte"

export { useSidebar } from "@registry/providers/ark-ui-svelte/lib/sidebar"

export { default as SidebarMobileContent } from "./sidebar-mobile-content.svelte"

type SidebarContextProps = ReturnType<typeof useSidebar>

export type { SidebarContextProps }
