"use client"

import { Box } from "@registry/providers/ark-ui/components/ui/box"
import {
  ContextMenu,
  contextMenuSlotStyles,
  ContextMenuCheckboxItem,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubPopup,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@registry/providers/ark-ui/components/ui/context-menu"
import * as stylex from "@stylexjs/stylex"
import { CheckIcon, ChevronRightIcon } from "lucide-react"
import { useState } from "react"

const styles = stylex.create({
  choiceText: { gridColumnStart: 2 },
  subMenu: { padding: "0.25rem", inlineSize: "100%" },
  contextMenuTrigger: {
    display: "flex",
    blockSize: "calc(0.25rem * 32)",
    inlineSize: "100%",
    maxInlineSize: "24rem",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "var(--radius)",
    borderStyle: "dashed",
    borderWidth: "1px",
    fontSize: "0.875rem",
    lineHeight: "calc(1.25 / 0.875)",
    color: "var(--muted-foreground)",
  },
})

export function Preview() {
  const [pinned, setPinned] = useState(false)

  return (
    <ContextMenu>
      <ContextMenuTrigger xstyle={styles.contextMenuTrigger}>
        Right-click a field note
      </ContextMenuTrigger>
      <ContextMenuPopup>
        <ContextMenuItem value="open-note">Open note</ContextMenuItem>
        <ContextMenuItem value="duplicate-note">Duplicate note</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem value="copy-note-link">Copy note link</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem
          asChild
          value="pin"
          checked={pinned}
          closeOnSelect={false}
          onCheckedChange={setPinned}
        >
          <Box data-preview-option="pin">
            {pinned && (
              <CheckIcon
                aria-hidden="true"
                {...stylex.props(contextMenuSlotStyles.icon)}
              />
            )}
            <Box xstyle={styles.choiceText}>Pin note</Box>
          </Box>
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem value="archive" checked={false} disabled>
          Archive note
        </ContextMenuCheckboxItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger asChild>
            <Box data-preview-option="move">
              Move note
              <ChevronRightIcon
                aria-hidden="true"
                {...stylex.props(contextMenuSlotStyles.icon)}
              />
            </Box>
          </ContextMenuSubTrigger>
          <ContextMenuSubPopup asChild>
            <Box data-preview-surface="move" xstyle={styles.subMenu}>
              <ContextMenuItem value="field-notes">Field notes</ContextMenuItem>
            </Box>
          </ContextMenuSubPopup>
        </ContextMenuSub>
      </ContextMenuPopup>
    </ContextMenu>
  )
}
