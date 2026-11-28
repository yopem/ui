import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
} from "@registry/ark/components/ui/toolbar"

export function Preview() {
  return (
    <Toolbar aria-label="Record actions">
      <ToolbarGroup aria-label="Edit">
        <ToolbarButton>Undo</ToolbarButton>
        <ToolbarButton>Redo</ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton>Save</ToolbarButton>
    </Toolbar>
  )
}
