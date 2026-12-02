<script lang="ts">
  import { Tabs, TabsList, TabsTab, TabsPanel } from "@registry/providers/ark-ui-svelte/components/ui/tabs"
</script>

<Tabs defaultValue="details">
<TabsList aria-label="Project" variant="underline" size="sm">
<TabsTab value="details">Details</TabsTab>
<TabsTab value="activity">Activity</TabsTab>
</TabsList>
<TabsPanel value="details">Project overview</TabsPanel>
<TabsPanel value="activity">No recent updates.</TabsPanel>
</Tabs>
