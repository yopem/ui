"use client"

import type { ComboboxInputValueChangeDetails } from "@ark-ui/react/combobox"

import { useListCollection } from "@ark-ui/react/combobox"
import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from "@registry/providers/ark-ui/components/ui/autocomplete"
import { useState } from "react"

const items = [
  { label: "Binoculars", value: "binoculars" },
  { label: "Audio recorder", value: "audio-recorder" },
  { label: "Compass", value: "compass" },
  { label: "Field notebook", value: "field-notebook" },
  { label: "Water bottle", value: "water-bottle" },
  { label: "Sample jar", value: "sample-jar" },
  { label: "Trail map", value: "trail-map" },
  { label: "Rain cover", value: "rain-cover" },
  { label: "Tripod", value: "tripod" },
  { label: "Torch", value: "torch" },
]

function matchesEquipment(label: string, query: string) {
  return label.toLocaleLowerCase().includes(query.toLocaleLowerCase())
}

export function Preview() {
  const { collection, filter } = useListCollection({
    initialItems: items,
    filter: matchesEquipment,
  })

  const [handleInputValueChange] = useState(
    () =>
      function filterEquipment({
        inputValue,
      }: ComboboxInputValueChangeDetails) {
        filter(inputValue)
      },
  )

  return (
    <Autocomplete
      collection={collection}
      onInputValueChange={handleInputValueChange}
    >
      <AutocompleteInput
        aria-label="Search items"
        placeholder="Search loan equipment…"
      />
      <AutocompletePopup>
        <AutocompleteEmpty>No equipment found.</AutocompleteEmpty>
        <AutocompleteList>
          {collection.items.map((item) => (
            <AutocompleteItem key={item.value} item={item}>
              {item.label}
            </AutocompleteItem>
          ))}
        </AutocompleteList>
      </AutocompletePopup>
    </Autocomplete>
  )
}
