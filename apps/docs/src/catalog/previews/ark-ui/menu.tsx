"use client"

import type { MenuValueChangeDetails } from "@ark-ui/react/menu"

import { Button } from "@registry/providers/ark-ui/components/ui/button"
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
  MenuTrigger,
} from "@registry/providers/ark-ui/components/ui/menu"
import * as stylex from "@stylexjs/stylex"
import {
  PauseIcon,
  PlayIcon,
  SkipBackIcon,
  SkipForwardIcon,
  TrashIcon,
} from "lucide-react"
import { useState } from "react"

const positioning = { placement: "bottom-start", strategy: "fixed" } as const

export function Preview() {
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(false)
  const [autoSave, setAutoSave] = useState(false)
  const [sortBy, setSortBy] = useState("")

  const [handleSortChange] = useState(
    () =>
      function updateSortBy({ value }: MenuValueChangeDetails) {
        setSortBy(value)
      },
  )

  return (
    <Menu lazyMount positioning={positioning}>
      <MenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </MenuTrigger>
      <MenuPopup>
        <MenuGroup>
          <MenuGroupLabel>Field recordings</MenuGroupLabel>
          <MenuItem value="play">
            <PlayIcon
              {...stylex.props(previewStyles.icon)}
              aria-hidden="true"
            />
            Play
            <MenuShortcut>⌘P</MenuShortcut>
          </MenuItem>
          <MenuItem value="pause" disabled>
            <PauseIcon
              {...stylex.props(previewStyles.icon)}
              aria-hidden="true"
            />
            Pause
            <MenuShortcut>⇧⌘P</MenuShortcut>
          </MenuItem>
          <MenuItem value="previous">
            <SkipBackIcon
              {...stylex.props(previewStyles.icon)}
              aria-hidden="true"
            />
            Previous
            <MenuShortcut>⌘[</MenuShortcut>
          </MenuItem>
          <MenuItem value="next">
            <SkipForwardIcon
              {...stylex.props(previewStyles.icon)}
              aria-hidden="true"
            />
            Next
            <MenuShortcut>⌘]</MenuShortcut>
          </MenuItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuCheckboxItem
          value="shuffle"
          checked={shuffle}
          onCheckedChange={setShuffle}
          closeOnSelect={false}
        >
          Shuffle
        </MenuCheckboxItem>
        <MenuCheckboxItem
          value="repeat"
          checked={repeat}
          onCheckedChange={setRepeat}
          closeOnSelect={false}
        >
          Repeat
        </MenuCheckboxItem>
        <MenuCheckboxItem value="wind-reduction" checked={false} disabled>
          Wind reduction
        </MenuCheckboxItem>
        <MenuSeparator />
        <MenuGroup>
          <MenuGroupLabel>Sort by</MenuGroupLabel>
          <MenuRadioGroup value={sortBy} onValueChange={handleSortChange}>
            <MenuRadioItem value="observer" closeOnSelect={false}>
              Observer
            </MenuRadioItem>
            <MenuRadioItem value="location" closeOnSelect={false}>
              Location
            </MenuRadioItem>
            <MenuRadioItem value="title" closeOnSelect={false}>
              Title
            </MenuRadioItem>
          </MenuRadioGroup>
        </MenuGroup>
        <MenuSeparator />
        <MenuCheckboxItem
          value="autoSave"
          checked={autoSave}
          onCheckedChange={setAutoSave}
          closeOnSelect={false}
          variant="switch"
        >
          Auto save
        </MenuCheckboxItem>
        <MenuSeparator />
        <MenuSub>
          <MenuSubTrigger>Add to collection</MenuSubTrigger>
          <MenuSubPopup>
            <MenuItem value="dawn-chorus">Dawn chorus</MenuItem>
            <MenuSub>
              <MenuSubTrigger>Wetlands</MenuSubTrigger>
              <MenuSubPopup>
                <MenuItem value="reed-bed">Reed bed</MenuItem>
                <MenuItem value="footbridge">Footbridge</MenuItem>
                <MenuItem value="river-bend">River bend</MenuItem>
                <MenuSeparator />
                <MenuItem value="north-pool">North pool</MenuItem>
                <MenuItem value="south-pool">South pool</MenuItem>
                <MenuItem value="boardwalk">Boardwalk</MenuItem>
                <MenuItem value="meadow-edge">Meadow edge</MenuItem>
                <MenuItem value="willow-grove">Willow grove</MenuItem>
                <MenuItem value="open-water">Open water</MenuItem>
              </MenuSubPopup>
            </MenuSub>
            <MenuItem value="woodland">Woodland</MenuItem>
          </MenuSubPopup>
        </MenuSub>
        <MenuSeparator />
        <MenuItem value="delete" variant="destructive">
          <TrashIcon {...stylex.props(previewStyles.icon)} aria-hidden="true" />
          Delete
          <MenuShortcut>⌘⌫</MenuShortcut>
        </MenuItem>
      </MenuPopup>
    </Menu>
  )
}

const previewStyles = stylex.create({
  icon: {
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    inlineSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    flexShrink: 0,
    pointerEvents: "none",
    opacity: 0.8,
    marginInline: "-0.125rem",
  },
})
