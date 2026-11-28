"use client"

import { Flex } from "@registry/components/ui/flex"
import { Kbd, KbdGroup } from "@registry/components/ui/kbd"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import {
  Command,
  CommandCollection,
  CommandDialog,
  CommandDialogPopup,
  CommandDialogTrigger,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
  CommandSeparator,
  CommandShortcut,
} from "@registry/providers/base-ui/components/ui/command"
import * as stylex from "@stylexjs/stylex"
import { useHydrated } from "@tanstack/react-router"
import { ArrowDownIcon, ArrowUpIcon, CornerDownLeftIcon } from "lucide-react"
import { Fragment, useRef, useState } from "react"

const styles = stylex.create({
  span: { flex: "1" },
  flex: { alignItems: "center", gap: "calc(0.25rem * 4)" },
  flex2: { alignItems: "center", gap: "calc(0.25rem * 2)" },
  flex3: { alignItems: "center", gap: "calc(0.25rem * 2)" },
  flex4: { alignItems: "center", gap: "calc(0.25rem * 2)" },
})

export interface Item {
  value: string
  label: string
  shortcut?: string
}

export interface Group {
  value: string
  items: Item[]
}

const suggestions: Item[] = [
  { label: "Loan register", shortcut: "⌘L", value: "loan-register" },
  { label: "Field notebook", shortcut: "⌘F", value: "field-notebook" },
  { label: "Station messages", shortcut: "⌘S", value: "station-messages" },
  {
    label: "Yearly observations",
    shortcut: "⌘Y",
    value: "yearly-observations",
  },
  { label: "Route library", shortcut: "⌘R", value: "route-library" },
]

const commands: Item[] = [
  { label: "Copy observation", shortcut: "⌘⇧C", value: "copy-observation" },
  { label: "Import recording", shortcut: "⌘I", value: "import-recording" },
  { label: "New field note", shortcut: "⌘N", value: "new-field-note" },
  {
    label: "Station preferences",
    shortcut: "⌘,",
    value: "station-preferences",
  },
  { label: "Walk schedule", shortcut: "⌘⇧W", value: "walk-schedule" },
]

const groupedItems: Group[] = [
  { items: suggestions, value: "Suggestions" },
  { items: commands, value: "Commands" },
]

export function Preview() {
  const hydrated = useHydrated()
  const [open, setOpen] = useState(false)

  const handleItemClick = useEventCallback(() => {
    setOpen(false)
  })

  const shortcutCleanupRef = useRef<(() => void) | null>(null)

  const registerTrigger = useEventCallback((node: HTMLButtonElement | null) => {
    shortcutCleanupRef.current?.()
    shortcutCleanupRef.current = null

    if (!node) return

    function handleShortcut(event: KeyboardEvent) {
      if (event.key === "j" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((current) => !current)
      }
    }

    document.addEventListener("keydown", handleShortcut)
    shortcutCleanupRef.current = () =>
      document.removeEventListener("keydown", handleShortcut)
  })

  return (
    <CommandDialog onOpenChange={setOpen} open={open}>
      <CommandDialogTrigger
        disabled={!hydrated}
        ref={registerTrigger}
        render={<Button variant="outline" />}
      >
        Open Command Palette
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>J</Kbd>
        </KbdGroup>
      </CommandDialogTrigger>
      <CommandDialogPopup
        aria-label="Command palette"
        frameTitle="Command palette"
      >
        <Command items={groupedItems}>
          <CommandInput placeholder="Search station tools..." />
          <CommandPanel>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandList>
              {(group: Group, _index: number) => (
                <Fragment key={group.value}>
                  <CommandGroup items={group.items}>
                    <CommandGroupLabel>{group.value}</CommandGroupLabel>
                    <CommandCollection>
                      {(item: Item) => (
                        <CommandItem
                          key={item.value}
                          onClick={handleItemClick}
                          value={item.value}
                        >
                          <Box render={<span />} xstyle={styles.span}>
                            {item.label}
                          </Box>
                          {item.shortcut && (
                            <CommandShortcut>{item.shortcut}</CommandShortcut>
                          )}
                        </CommandItem>
                      )}
                    </CommandCollection>
                  </CommandGroup>
                  <CommandSeparator />
                </Fragment>
              )}
            </CommandList>
          </CommandPanel>
          <CommandFooter>
            <Flex xstyle={styles.flex}>
              <Flex xstyle={styles.flex2}>
                <KbdGroup>
                  <Kbd>
                    <ArrowUpIcon {...stylex.props(previewStyles.icon)} />
                  </Kbd>
                  <Kbd>
                    <ArrowDownIcon {...stylex.props(previewStyles.icon)} />
                  </Kbd>
                </KbdGroup>
                <Box render={<span />}>Navigate</Box>
              </Flex>
              <Flex xstyle={styles.flex3}>
                <Kbd>
                  <CornerDownLeftIcon {...stylex.props(previewStyles.icon)} />
                </Kbd>
                <Box render={<span />}>Open</Box>
              </Flex>
            </Flex>
            <Flex xstyle={styles.flex4}>
              <Kbd>Esc</Kbd>
              <Box render={<span />}>Close</Box>
            </Flex>
          </CommandFooter>
        </Command>
      </CommandDialogPopup>
    </CommandDialog>
  )
}

const previewStyles = stylex.create({
  icon: {
    blockSize: "0.75rem",
    inlineSize: "0.75rem",
    flexShrink: 0,
    pointerEvents: "none",
  },
})
