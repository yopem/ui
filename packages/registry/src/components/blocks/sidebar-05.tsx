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
  SidebarInput,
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

export function Sidebar05() {
  const contentId = useId()
  const [selected, setSelected] = useState("Installation")
  const [search, setSearch] = useState("")

  return (
    <SidebarProvider xstyle={styles.frame}>
      <Sidebar xstyle={styles.panel}>
        <SidebarHeader>
          <Text>Documentation</Text>
          <SidebarInput
            type="search"
            aria-label="Search navigation"
            value={search}
            onChange={(event) => setSearch(event.currentTarget.value)}
          />
        </SidebarHeader>
        <SidebarContent>
          {sections.map((section) => (
            <SidebarGroup key={section.title}>
              <SidebarMenu>
                <SidebarMenuItem>
                  <Collapsible
                    defaultOpen={section.title === sections[0]?.title}
                  >
                    <CollapsibleTrigger aria-label={section.title}>
                      {section.title}
                    </CollapsibleTrigger>
                    <CollapsiblePanel>
                      <SidebarMenuSub>
                        {section.items.map((label) =>
                          !label
                            .toLowerCase()
                            .includes(search.toLowerCase()) ? null : (
                            <SidebarMenuSubItem key={label}>
                              <SidebarMenuSubButton
                                href={`#${contentId}`}
                                isActive={selected === label}
                                onClick={() => setSelected(label)}
                              >
                                {label}
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ),
                        )}
                      </SidebarMenuSub>
                    </CollapsiblePanel>
                  </Collapsible>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <Stack xstyle={styles.body}>
        <SidebarTrigger />
        <Heading id={contentId}>{selected}</Heading>
      </Stack>
    </SidebarProvider>
  )
}
