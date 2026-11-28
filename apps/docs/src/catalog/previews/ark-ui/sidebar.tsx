import {
  Sidebar,
  SidebarContent,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@registry/providers/ark-ui/components/ui/sidebar"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  preview: { inlineSize: "100%", minBlockSize: "16rem" },
  inset: { padding: `calc(${tokens["--spacing"]} * 4)` },
})

export function Preview() {
  return (
    <SidebarProvider xstyle={styles.preview}>
      <Sidebar>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>Station records</SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset asChild xstyle={styles.inset}>
        <section aria-label="Station workspace">
          <SidebarTrigger />
        </section>
      </SidebarInset>
    </SidebarProvider>
  )
}
