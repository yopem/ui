"use client"

import type {
  ComboboxInputValueChangeDetails,
  ComboboxValueChangeDetails,
} from "@ark-ui/react/combobox"
import type { DialogOpenChangeDetails } from "@ark-ui/react/dialog"
import type { KeyboardEvent as ReactKeyboardEvent } from "react"

import { useListCollection } from "@ark-ui/react/combobox"
import { Flex } from "@registry/components/ui/flex"
import { Kbd, KbdGroup } from "@registry/components/ui/kbd"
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
import { List, ListItem } from "@registry/providers/ark-ui/components/ui/list"
import { ScrollArea } from "@registry/providers/ark-ui/components/ui/scroll-area"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useHydrated } from "@tanstack/react-router"
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CornerDownLeftIcon,
  SearchIcon,
} from "lucide-react"
import { Fragment, useRef, useState } from "react"

const styles = stylex.create({
  span: { flex: "1" },
  flex: { alignItems: "center", gap: "calc(0.25rem * 4)" },
  flex2: { alignItems: "center", gap: "calc(0.25rem * 2)" },
  flex3: { alignItems: "center", gap: "calc(0.25rem * 2)" },
  flex4: { alignItems: "center", gap: "calc(0.25rem * 2)" },
  search: {
    borderBlockEndColor: tokens["--border"],
    borderBlockEndStyle: "solid",
    borderBlockEndWidth: 1,
    boxShadow: {
      default: "none",
      ":has(:focus-visible)": `inset 0 -2px 0 ${tokens["--ring"]}`,
    },
    flexShrink: 0,
    paddingInline: "1rem",
    position: "relative",
  },
  searchIcon: {
    blockSize: "1.25rem",
    inlineSize: "1.25rem",
    insetBlock: 0,
    insetInlineStart: "1.75rem",
    marginBlock: "auto",
    opacity: 0.8,
    pointerEvents: "none",
    position: "absolute",
  },
  options: { listStyle: "none", paddingInlineStart: 0 },
  searchInput: {
    display: "block",
    inlineSize: "100%",
    outline: "none",
    "::placeholder": { color: tokens["--muted-foreground"] },
  },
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

export function Preview() {
  const hydrated = useHydrated()
  const [open, setOpen] = useState(false)

  const inputRef = useRef<HTMLInputElement>(null)

  const [getInitialFocus] = useState(
    () =>
      function getInitialFocus() {
        return inputRef.current
      },
  )

  const { collection, filter, reset } = useListCollection({
    initialItems: paletteItems,
    filter: matchesQuery,
  })

  function changeOpen(next: boolean) {
    if (next) reset()
    setOpen(next)
  }

  const handleOpenChange = useEventCallback(function updateDialogOpen({
    open: next,
  }: DialogOpenChangeDetails) {
    changeOpen(next)
  })

  const handleInputValueChange = useEventCallback(function filterCommands({
    inputValue,
  }: ComboboxInputValueChangeDetails) {
    filter(inputValue)
  })

  const handleValueChange = useEventCallback(function closeAfterSelection({
    items,
  }: ComboboxValueChangeDetails<Item>) {
    if (items.length > 0) setOpen(false)
  })

  const handleInputKeyDown = useEventCallback(function closeOnEscape(
    event: ReactKeyboardEvent<HTMLInputElement>,
  ) {
    if (event.key === "Escape") setOpen(false)
  })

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
      initialFocusEl={getInitialFocus}
      lazyMount
      onOpenChange={handleOpenChange}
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
          onInputValueChange={handleInputValueChange}
          onValueChange={handleValueChange}
        >
          <Box xstyle={styles.search}>
            <SearchIcon
              aria-hidden="true"
              {...stylex.props(styles.searchIcon)}
            />
            <CommandInput
              asChild
              onKeyDown={handleInputKeyDown}
              placeholder="Search station tools..."
              ref={inputRef}
              xstyle={styles.searchInput}
            >
              <input
                aria-label="Search station tools"
                data-command-preview-search=""
              />
            </CommandInput>
          </Box>
          <CommandPanel>
            {collection.items.length === 0 && (
              <CommandEmpty>No results found.</CommandEmpty>
            )}
            <ScrollArea overscrollContain scrollbarGutter scrollFade>
              <CommandList aria-label="Station tools" asChild>
                <ul>
                  {groupedItems.map((group) => {
                    const matches = group.items.filter((item) =>
                      collection.has(item.value),
                    )

                    if (matches.length === 0) return null

                    return (
                      <Fragment key={group.value}>
                        <CommandGroup asChild id={group.value}>
                          <ListItem>
                            <CommandGroupLabel>{group.value}</CommandGroupLabel>
                            <List role="presentation" xstyle={styles.options}>
                              {matches.map((item) => (
                                <CommandItem
                                  asChild
                                  key={item.value}
                                  item={item}
                                >
                                  <ListItem>
                                    <Box asChild xstyle={styles.span}>
                                      <span>{item.label}</span>
                                    </Box>
                                    {item.shortcut && (
                                      <CommandShortcut>
                                        {item.shortcut}
                                      </CommandShortcut>
                                    )}
                                  </ListItem>
                                </CommandItem>
                              ))}
                            </List>
                          </ListItem>
                        </CommandGroup>
                        <CommandSeparator asChild>
                          <ListItem role="presentation" />
                        </CommandSeparator>
                      </Fragment>
                    )
                  })}
                </ul>
              </CommandList>
            </ScrollArea>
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

const previewStyles = stylex.create({
  icon: {
    blockSize: "0.75rem",
    inlineSize: "0.75rem",
    flexShrink: 0,
    pointerEvents: "none",
  },
})
