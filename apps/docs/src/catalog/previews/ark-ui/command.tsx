"use client"

import { useListCollection } from "@ark-ui/react/combobox"
import { Button } from "@registry/providers/ark-ui/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandDialogPopup,
  CommandDialogTrigger,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@registry/providers/ark-ui/components/ui/command"
import { DialogTitle } from "@registry/providers/ark-ui/components/ui/dialog"
import { ListItem } from "@registry/providers/ark-ui/components/ui/list"
import { useState } from "react"

const items = [
  { label: "Open station map", value: "map" },
  { label: "View field records", value: "records" },
]

export function Preview() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState("")

  const { collection, filter, reset } = useListCollection({
    initialItems: items,
    filter: (label, query) =>
      label.toLocaleLowerCase().includes(query.toLocaleLowerCase()),
  })

  return (
    <CommandDialog
      open={open}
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
