"use client"

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubPopup,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@registry/ark/components/ui/context-menu"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

const styles = stylex.create({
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
          value="pin"
          checked={pinned}
          onCheckedChange={setPinned}
        >
          Pin note
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem value="archive" checked={false} disabled>
          Archive note
        </ContextMenuCheckboxItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>Move note</ContextMenuSubTrigger>
          <ContextMenuSubPopup>
            <ContextMenuItem value="field-notes">Field notes</ContextMenuItem>
          </ContextMenuSubPopup>
        </ContextMenuSub>
      </ContextMenuPopup>
    </ContextMenu>
  )
}
