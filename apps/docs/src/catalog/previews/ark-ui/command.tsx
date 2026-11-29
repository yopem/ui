"use client"

import { useListCollection } from "@ark-ui/react/combobox"
import { Flex } from "@registry/components/ui/flex"
import { Kbd, KbdGroup } from "@registry/components/ui/kbd"
import { Wrap } from "@registry/components/ui/wrap"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Box } from "@registry/providers/ark-ui/components/ui/box"
import { Button } from "@registry/providers/ark-ui/components/ui/button"
import {
  Command,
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
} from "@registry/providers/ark-ui/components/ui/command"
import { DialogTitle } from "@registry/providers/ark-ui/components/ui/dialog"
import { ListItem } from "@registry/providers/ark-ui/components/ui/list"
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

interface Item {
  value: string
  label: string
  shortcut?: string
}

interface Group {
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

const paletteItems = groupedItems.flatMap((group) => group.items)

function matchesQuery(label: string, query: string) {
  return label.toLocaleLowerCase().includes(query.toLocaleLowerCase())
}

function CommandPalette() {
  const hydrated = useHydrated()
  const [open, setOpen] = useState(false)

  const inputRef = useRef<HTMLInputElement>(null)

  const { collection, filter, reset } = useListCollection({
    initialItems: paletteItems,
    filter: matchesQuery,
  })

  function changeOpen(next: boolean) {
    if (next) reset()
    setOpen(next)
  }

  const handleShortcut = useEventCallback((event: KeyboardEvent) => {
    if (event.key === "j" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault()
      changeOpen(!open)
    }
  })

  const shortcutCleanupRef = useRef<(() => void) | null>(null)

  const registerTrigger = useEventCallback((node: HTMLButtonElement | null) => {
    shortcutCleanupRef.current?.()
    shortcutCleanupRef.current = null

    if (!node) return

    document.addEventListener("keydown", handleShortcut)
    shortcutCleanupRef.current = () =>
      document.removeEventListener("keydown", handleShortcut)
  })

  return (
    <CommandDialog
      initialFocusEl={() => inputRef.current}
      lazyMount
      onOpenChange={({ open: next }) => changeOpen(next)}
      open={open}
      unmountOnExit
    >
      <CommandDialogTrigger asChild>
        <Button disabled={!hydrated} ref={registerTrigger} variant="outline">
          Open Command Palette
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>J</Kbd>
          </KbdGroup>
        </Button>
      </CommandDialogTrigger>
      <CommandDialogPopup
        aria-label="Command palette"
        frameTitle="Command palette"
      >
        <Command
          collection={collection}
          onInputValueChange={({ inputValue }) => filter(inputValue)}
          onValueChange={({ items }) => {
            if (items.length > 0) setOpen(false)
          }}
        >
          <CommandInput
            aria-label="Search station tools"
            onKeyDown={(event) => {
              if (event.key === "Escape") setOpen(false)
            }}
            placeholder="Search station tools..."
            ref={inputRef}
          />
          <CommandPanel>
            {collection.items.length === 0 && (
              <CommandEmpty>No results found.</CommandEmpty>
            )}
            <CommandList aria-label="Station tools">
              {groupedItems.map((group) => {
                const matches = group.items.filter((item) =>
                  collection.has(item.value),
                )

                if (matches.length === 0) return null

                return (
                  <Fragment key={group.value}>
                    <CommandGroup id={group.value}>
                      <CommandGroupLabel>{group.value}</CommandGroupLabel>
                      {matches.map((item) => (
                        <CommandItem key={item.value} item={item}>
                          <Box asChild xstyle={styles.span}>
                            <span>{item.label}</span>
                          </Box>
                          {item.shortcut && (
                            <CommandShortcut>{item.shortcut}</CommandShortcut>
                          )}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                    <CommandSeparator />
                  </Fragment>
                )
              })}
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
                <Box asChild>
                  <span>Navigate</span>
                </Box>
              </Flex>
              <Flex xstyle={styles.flex3}>
                <Kbd>
                  <CornerDownLeftIcon {...stylex.props(previewStyles.icon)} />
                </Kbd>
                <Box asChild>
                  <span>Open</span>
                </Box>
              </Flex>
            </Flex>
            <Flex xstyle={styles.flex4}>
              <Kbd>Esc</Kbd>
              <Box asChild>
                <span>Close</span>
              </Box>
            </Flex>
          </CommandFooter>
        </Command>
      </CommandDialogPopup>
    </CommandDialog>
  )
}

export function Preview() {
  return (
    <Wrap>
      <CommandPalette />
      <AsChildExample />
    </Wrap>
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

const hostItems = [
  { label: "Open station map", value: "map" },
  { label: "View field records", value: "records" },
]

function AsChildExample() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState("")

  const { collection, filter, reset } = useListCollection({
    initialItems: hostItems,
    filter: matchesQuery,
  })

  return (
    <CommandDialog
      open={open}
      lazyMount
      unmountOnExit
      onOpenChange={({ open: next }) => {
        if (next) reset()
        setOpen(next)
      }}
    >
      <CommandDialogTrigger asChild>
        <Button variant="outline">Open command menu</Button>
      </CommandDialogTrigger>
      {selected ? <output>{selected}</output> : null}
      <CommandDialogPopup>
        <DialogTitle>Commands</DialogTitle>
        <Command
          collection={collection}
          onInputValueChange={({ inputValue }) => filter(inputValue)}
          onValueChange={({ items: matches }) => {
            const match = matches[0]

            if (!match) return
            setSelected(match.label)
            setOpen(false)
          }}
        >
          <CommandInput asChild>
            <input
              aria-label="Search commands"
              data-command-preview-search=""
            />
          </CommandInput>
          <CommandList asChild>
            <ul>
              {collection.items.map((item) => (
                <CommandItem asChild key={item.value} item={item}>
                  <ListItem>{item.label}</ListItem>
                </CommandItem>
              ))}
              {collection.items.length === 0 ? (
                <ListItem>
                  <CommandEmpty>No commands found.</CommandEmpty>
                </ListItem>
              ) : null}
            </ul>
          </CommandList>
        </Command>
      </CommandDialogPopup>
    </CommandDialog>
  )
}
