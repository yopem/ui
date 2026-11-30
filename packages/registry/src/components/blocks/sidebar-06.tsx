"use client"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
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
import { useRef, useState } from "react"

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

export function Sidebar06() {
  const sidebarRef = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState("Installation")

  return (
    <SidebarProvider xstyle={styles.frame}>
      <Sidebar ref={sidebarRef} xstyle={styles.panel}>
        <SidebarHeader>
          <Text>Documentation</Text>
        </SidebarHeader>
        <SidebarContent>
          {sections.map((section) => (
            <SidebarGroup key={section.title}>
              <Menu>
                <MenuTrigger>{section.title}</MenuTrigger>
                <MenuPopup portalProps={{ container: sidebarRef }}>
                  <MenuRadioGroup value={selected}>
                    {section.items.map((label) => (
                      <MenuRadioItem
                        key={label}
                        value={label}
                        onClick={() => setSelected(label)}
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
          <form onSubmit={(event) => event.preventDefault()}>
            <Text>Subscribe to updates</Text>
            <Input type="email" aria-label="Email" required />
            <Button type="submit">Subscribe</Button>
          </form>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <Stack xstyle={styles.body}>
        <SidebarTrigger />
        <Heading>{selected}</Heading>
      </Stack>
    </SidebarProvider>
  )
}
