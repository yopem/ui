<script module lang="ts">
  import SidebarWorkspace from "./sidebar-workspace.svelte"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarProvider,
    SidebarRail,
    SidebarTrigger,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"
  import Files from "./files.svelte"
  import { styles } from "./sidebar-11"
  import "./sidebar-11.css"

  interface Entry {
    name: string
    children?: Entry[]
  }

  const tree: Entry[] = [
    {
      name: "src",
      children: [
        {
          name: "routes",
          children: [
            { name: "api", children: [{ name: "hello.ts" }] },
            { name: "index.tsx" },
            { name: "__root.tsx" },
            { name: "blog", children: [{ name: "index.tsx" }] },
          ],
        },
      ],
    },
    {
      name: "components",
      children: [
        {
          name: "ui",
          children: [{ name: "button.tsx" }, { name: "card.tsx" }],
        },
        { name: "header.tsx" },
        { name: "footer.tsx" },
      ],
    },
    { name: "lib", children: [{ name: "util.ts" }] },
    {
      name: "public",
      children: [{ name: "favicon.ico" }, { name: "tanstack.svg" }],
    },
    { name: ".gitignore" },
    { name: "vite.config.ts" },
    { name: "package.json" },
    { name: "README.md" },
  ]

  const changedFiles: readonly Entry[] = [
    { name: "README.md" },
    { name: "src/routes/api/hello.ts" },
    { name: "src/routes/__root.tsx" },
  ]
</script>

<script lang="ts">
  let selected = $state("button.tsx")

  function setSelected(value: typeof selected) {
    selected = value
  }
</script>

{#snippet content1()}
  <Heading class={styles.pageTitle}>{selected}</Heading>
{/snippet}

{#snippet content2()}
  <SidebarTrigger data-block-hover="control" />
{/snippet}

<SidebarProvider class={styles.frame}>
  <Sidebar class={styles.panel}>
    <SidebarHeader><Text>Files</Text></SidebarHeader><SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Changes</SidebarGroupLabel><Files
          entries={changedFiles}
          path=""
          {selected}
          select={setSelected}
        />
      </SidebarGroup><SidebarGroup>
        <SidebarGroupLabel>Files</SidebarGroupLabel><Files
          entries={tree}
          path=""
          {selected}
          select={setSelected}
        />
      </SidebarGroup>
    </SidebarContent><SidebarRail />
  </Sidebar><SidebarWorkspace
    title={content1}
    trigger={content2}
    trail="components / ui"
  />
</SidebarProvider>
