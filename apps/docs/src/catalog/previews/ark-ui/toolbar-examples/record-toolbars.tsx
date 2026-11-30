"use client"

import { Stack } from "@registry/components/ui/stack"
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "@registry/providers/ark-ui/components/ui/toolbar"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  actions: { alignItems: "center", flexWrap: "wrap" },
  input: { maxInlineSize: "100%" },
})

export function Preview() {
  return (
    <Stack>
      <Toolbar
        id="record-actions"
        aria-label="Record actions"
        xstyle={styles.actions}
      >
        <ToolbarGroup aria-label="Edit">
          <ToolbarButton>Undo</ToolbarButton>
          <ToolbarButton disabled>Redo</ToolbarButton>
        </ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarButton>Save</ToolbarButton>
        <ToolbarLink aria-disabled="true" href="#record-views">
          Publish
        </ToolbarLink>
        <ToolbarLink href="#record-actions">Record shortcut</ToolbarLink>
        <ToolbarInput aria-label="Record name" xstyle={styles.input} />
      </Toolbar>
      <Toolbar
        id="record-views"
        aria-label="Record views"
        orientation="vertical"
      >
        <ToolbarButton>List view</ToolbarButton>
        <ToolbarButton>Grid view</ToolbarButton>
      </Toolbar>
    </Stack>
  )
}
