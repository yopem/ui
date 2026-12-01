"use client"

import type { ComboboxInputValueChangeDetails } from "@ark-ui/react/combobox"

import { useListCollection } from "@ark-ui/react/combobox"
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from "@registry/providers/ark-ui/components/ui/combobox"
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
    <Combobox
      collection={collection}
      onInputValueChange={handleInputValueChange}
    >
      <ComboboxInput
        aria-label="Select equipment"
        placeholder="Select equipment…"
      />
      <ComboboxPopup>
        <ComboboxEmpty>No equipment found.</ComboboxEmpty>
        <ComboboxList>
          {collection.items.map((item) => (
            <ComboboxItem key={item.value} item={item}>
              {item.label}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  )
}
