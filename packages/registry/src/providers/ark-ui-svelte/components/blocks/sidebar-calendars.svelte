<script module lang="ts">
  import { HStack } from "@registry/providers/ark-ui-svelte/components/ui/hstack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Checkbox } from "@registry/providers/ark-ui-svelte/components/ui/checkbox/index"
  import {
    Collapsible,
    CollapsibleTrigger,
    CollapsiblePanel,
  } from "@registry/providers/ark-ui-svelte/components/ui/collapsible/index"
  import {
    SidebarGroup,
    SidebarMenu,
    SidebarMenuItem,
  } from "@registry/providers/ark-ui-svelte/components/ui/sidebar/index"
  import { ChevronRight as ChevronRightIcon } from "@lucide/svelte"
  import { sidebarLayoutStyles } from "./sidebar-workspace"
  import "./sidebar-workspace.css"

  const calendars = [
    { name: "My Calendars", items: ["Personal", "Work", "Family"] },
    { name: "Favorites", items: ["Holidays", "Birthdays"] },
    { name: "Other", items: ["Travel", "Reminders", "Deadlines"] },
  ]
</script>

{#each calendars as calendar, index (calendar.name)}
  <SidebarGroup>
    <Collapsible defaultOpen={index === 0}>
      <CollapsibleTrigger
        data-block-hover="control"
        class={sidebarLayoutStyles.row}
      >
        {calendar.name}<ChevronRightIcon
          aria-hidden="true"
          size={14}
          class={sidebarLayoutStyles.chevron}
        />
      </CollapsibleTrigger><CollapsiblePanel>
        <SidebarMenu>
          {#each calendar.items as label (label)}
            <SidebarMenuItem>
              <HStack>
                <Checkbox
                  data-block-hover="control"
                  aria-label={label}
                  defaultChecked
                /><Text>{label}</Text>
              </HStack>
            </SidebarMenuItem>
          {/each}
        </SidebarMenu>
      </CollapsiblePanel>
    </Collapsible>
  </SidebarGroup>
{/each}
