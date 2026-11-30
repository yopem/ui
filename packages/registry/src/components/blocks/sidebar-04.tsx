"use client"

import {
  sidebarLayoutStyles,
  SidebarWorkspace,
  SidebarIdentity,
} from "@registry/components/blocks/sidebar-workspace"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@registry/providers/base-ui/components/ui/sidebar"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { GalleryVerticalEndIcon } from "lucide-react"
import { useId, useState } from "react"

const sections = [
  { title: "Getting Started", items: ["Installation", "Project Structure"] },
  {
    title: "Build Your Application",
    items: [
      "Routing",
      "Data Fetching",
      "Rendering",
      "Caching",
      "Styling",
      "Optimizing",
      "Configuring",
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
      "next.config.js Options",
      "CLI",
      "Edge Runtime",
    ],
  },
  {
    title: "Architecture",
    items: [
      "Accessibility",
      "Fast Refresh",
      "Next.js Compiler",
      "Supported Browsers",
      "Turbopack",
    ],
  },
  { title: "Community", items: ["Contribution Guide"] },
]

const styles = stylex.create({
  frame: {
    "--sidebar-width": "19rem",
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

export function Sidebar04() {
  const contentId = useId()
  const [selected, setSelected] = useState("Data Fetching")

  return (
    <SidebarProvider xstyle={styles.frame}>
      <Sidebar variant="floating" xstyle={styles.panel}>
        <SidebarHeader>
          <SidebarIdentity
            name="Documentation"
            detail="v1.0.0"
            icon={<GalleryVerticalEndIcon size={16} />}
          />
        </SidebarHeader>
        <SidebarContent xstyle={sidebarLayoutStyles.scroll}>
          {sections.map((section) => (
            <SidebarGroup key={section.title}>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarGroupLabel>{section.title}</SidebarGroupLabel>
                  <SidebarMenuSub>
                    {section.items.map((label) => (
                      <SidebarMenuSubItem key={label}>
                        <SidebarMenuSubButton
                          href={`#${contentId}`}
                          isActive={selected === label}
                          onClick={() => setSelected(label)}
                        >
                          {label}
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarWorkspace
        title={
          <Heading xstyle={styles.pageTitle} id={contentId}>
            {selected}
          </Heading>
        }
        trigger={<SidebarTrigger />}
        trail="Build Your Application"
      />
    </SidebarProvider>
  )
}
