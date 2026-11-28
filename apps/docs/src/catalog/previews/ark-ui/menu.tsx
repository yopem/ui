"use client"

import { Button } from "@registry/providers/ark-ui/components/ui/button"
import {
  Menu,
  MenuCheckboxItem,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from "@registry/providers/ark-ui/components/ui/menu"
import { useState } from "react"

const positioning = { placement: "bottom-start", strategy: "fixed" } as const

export function Preview() {
  const [pinned, setPinned] = useState(false)

  return (
    <Menu lazyMount positioning={positioning}>
      <MenuTrigger asChild>
        <Button variant="outline">Field recording actions</Button>
      </MenuTrigger>
      <MenuPopup>
        <MenuItem value="rename">Rename recording</MenuItem>
        <MenuItem value="download" disabled>
          Download recording
        </MenuItem>
        <MenuSeparator />
        <MenuCheckboxItem
          value="pin"
          checked={pinned}
          onCheckedChange={setPinned}
          closeOnSelect={false}
        >
          Pin recording
        </MenuCheckboxItem>
        <MenuItem value="delete" variant="destructive">
          Delete recording
        </MenuItem>
      </MenuPopup>
    </Menu>
  )
}
