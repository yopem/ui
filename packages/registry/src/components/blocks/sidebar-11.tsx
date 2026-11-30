"use client"

import {
  sidebarLayoutStyles,
  SidebarWorkspace,
} from "@registry/components/blocks/sidebar-workspace"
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
import { ChevronRightIcon, FileIcon, FolderIcon } from "lucide-react"
import { useState } from "react"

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

interface Entry {
  name: string
  children?: Entry[]
}

const tree: Entry[] = [
  {
    name: "app",
    children: [
      {
        name: "api",
        children: [
          { name: "hello", children: [{ name: "route.ts" }] },
          { name: "page.tsx" },
          { name: "layout.tsx" },
          { name: "blog", children: [{ name: "page.tsx" }] },
        ],
      },
    ],
  },
  {
    name: "components",
    children: [
      { name: "ui", children: [{ name: "button.tsx" }, { name: "card.tsx" }] },
      { name: "header.tsx" },
      { name: "footer.tsx" },
    ],
  },
  { name: "lib", children: [{ name: "util.ts" }] },
  {
    name: "public",
    children: [{ name: "favicon.ico" }, { name: "vercel.svg" }],
  },
  { name: ".gitignore" },
  { name: "next.config.js" },
  { name: "package.json" },
  { name: "README.md" },
]

function Files({
  entries,
  path,
  selected,
  select,
}: {
  entries: readonly Entry[]
  path: string
  selected: string
  select: (path: string) => void
}) {
  return (
    <SidebarMenu>
      {entries.map((entry) => {
        if (!entry.children) {
          const file = path + entry.name

          return (
            <SidebarMenuItem key={file}>
              <SidebarMenuButton
                isActive={selected === file}
                onClick={() => select(file)}
              >
                <FileIcon aria-hidden="true" size={16} />
                <SidebarMenuText>{entry.name}</SidebarMenuText>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )
        }

        const { name: folder, children } = entry

        return (
          <SidebarMenuItem key={folder}>
            <Collapsible
              defaultOpen={folder === "components" || folder === "ui"}
            >
              <CollapsibleTrigger xstyle={sidebarLayoutStyles.row}>
                <FolderIcon aria-hidden="true" size={16} />
                {folder}
                <ChevronRightIcon
                  aria-hidden="true"
                  size={14}
                  {...stylex.props(sidebarLayoutStyles.chevron)}
                />
              </CollapsibleTrigger>
              <CollapsiblePanel>
                <Files
                  entries={children}
                  path={`${path}${folder}/`}
                  selected={selected}
                  select={select}
                />
              </CollapsiblePanel>
            </Collapsible>
          </SidebarMenuItem>
        )
      })}
    </SidebarMenu>
  )
}

export function Sidebar11() {
  const [selected, setSelected] = useState("button.tsx")

  return (
    <SidebarProvider xstyle={styles.frame}>
      <Sidebar xstyle={styles.panel}>
        <SidebarHeader>
          <Text>Files</Text>
        </SidebarHeader>
        <SidebarContent xstyle={sidebarLayoutStyles.scroll}>
          <SidebarGroup>
            <SidebarGroupLabel>Changes</SidebarGroupLabel>
            <Files
              entries={[
                { name: "README.md" },
                { name: "api/hello/route.ts" },
                { name: "app/layout.tsx" },
              ]}
              path=""
              selected={selected}
              select={setSelected}
            />
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Files</SidebarGroupLabel>
            <Files
              entries={tree}
              path=""
              selected={selected}
              select={setSelected}
            />
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarWorkspace
        title={<Heading xstyle={styles.pageTitle}>{selected}</Heading>}
        trigger={<SidebarTrigger />}
        trail="components / ui"
      />
    </SidebarProvider>
  )
}
