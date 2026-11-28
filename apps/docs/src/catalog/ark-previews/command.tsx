"use client"

import { useListCollection } from "@ark-ui/react/combobox"
import { Button } from "@registry/ark/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandDialogPopup,
  CommandDialogTrigger,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@registry/ark/components/ui/command"
import { DialogTitle } from "@registry/ark/components/ui/dialog"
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
          <CommandInput
            aria-label="Search commands"
            placeholder="Search commands…"
          />
          <CommandList>
            {collection.items.map((item) => (
              <CommandItem key={item.value} item={item}>
                {item.label}
              </CommandItem>
            ))}
            {collection.items.length === 0 ? (
              <CommandEmpty>No commands found.</CommandEmpty>
            ) : null}
          </CommandList>
        </Command>
      </CommandDialogPopup>
    </CommandDialog>
  )
}
