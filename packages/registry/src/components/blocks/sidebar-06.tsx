"use client"

import type { MouseEvent } from "react"
import type { SyntheticEvent } from "react"

import {
  sidebarLayoutStyles,
  SidebarWorkspace,
  SidebarIdentity,
} from "@registry/components/blocks/sidebar-workspace"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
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
import { GalleryVerticalEndIcon } from "lucide-react"
import { useRef, useState } from "react"

const sections = [
  { title: "Getting Started", items: ["Installation", "Project Structure"] },
  {
    title: "Build Your Application",
    items: [
      "TanStack Router",
      "TanStack Query",
      "TanStack Start",
      "Query Invalidation",
      "TanStack Table",
      "TanStack Virtual",
      "TanStack Form",
      "Testing",
      "Authentication",
      "Deploying",
      "Upgrading",
      "Examples",
    ],
  },
  {
    title: "API Reference",
    items: [
      "Components",
      "File Conventions",
      "Functions",
      "Router Options",
      "CLI",
      "Server Functions",
    ],
  },
  {
    title: "Architecture",
    items: [
      "Accessibility",
      "Route Preloading",
      "File-Based Routing",
      "Supported Browsers",
      "TanStack Devtools",
    ],
  },
]

const styles = stylex.create({
  frame: {
    position: "relative",
    blockSize: "100svh",
    minBlockSize: 0,
    overflow: "hidden",
    backgroundColor: tokens["--background"],
  },
  panel: {
    "@media (min-width: 800px)": { position: "absolute", blockSize: "auto" },
  },
  pageTitle: {
    fontSize: "0.875rem",
    fontWeight: 500,
    overflowWrap: "anywhere",
  },
})

function preventSubscribeNavigation(event: SyntheticEvent<HTMLFormElement>) {
  event.preventDefault()
}

export function Sidebar06() {
  const sidebarRef = useRef<HTMLDivElement>(null)
  const [sidebarPortalProps] = useState(() => ({ container: sidebarRef }))

  const [selected, setSelected] = useState("TanStack Query")

  const handleSelection = useEventCallback((event: MouseEvent<HTMLElement>) => {
    const selection = event.currentTarget.dataset.selection

    if (selection !== undefined) setSelected(selection)
  })

  return (
    <SidebarProvider xstyle={styles.frame}>
      <Sidebar ref={sidebarRef} xstyle={styles.panel}>
        <SidebarHeader>
          <SidebarIdentity
            name="Documentation"
            detail="v1.0.0"
            icon={<GalleryVerticalEndIcon size={16} />}
          />
        </SidebarHeader>
        <SidebarContent>
          {sections.map((section) => (
            <SidebarGroup key={section.title}>
              <Menu>
                <MenuTrigger
                  data-block-hover="control"
                  xstyle={sidebarLayoutStyles.row}
                >
                  {section.title}
                </MenuTrigger>
                <MenuPopup portalProps={sidebarPortalProps}>
                  <MenuRadioGroup value={selected}>
                    {section.items.map((label) => (
                      <MenuRadioItem
                        key={label}
                        value={label}
                        data-selection={label}
                        onClick={handleSelection}
                      >
                        {label}
                      </MenuRadioItem>
                    ))}
                  </MenuRadioGroup>
                </MenuPopup>
              </Menu>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <form onSubmit={preventSubscribeNavigation}>
            <Text>Subscribe to updates</Text>
            <Input type="email" aria-label="Email" required />
            <Button data-block-hover="control" type="submit">
              Subscribe
            </Button>
          </form>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarWorkspace
        title={<Heading xstyle={styles.pageTitle}>{selected}</Heading>}
        trigger={<SidebarTrigger data-block-hover="control" />}
        trail="Build Your Application"
      />
    </SidebarProvider>
  )
}
