"use client"

import { useListCollection } from "@ark-ui/react/combobox"
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from "@registry/providers/ark-ui/components/ui/combobox"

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

export function Preview() {
  const { collection, filter } = useListCollection({
    initialItems: items,
    filter: (label, query) =>
      label.toLocaleLowerCase().includes(query.toLocaleLowerCase()),
  })

  return (
    <Combobox
      collection={collection}
      onInputValueChange={({ inputValue }) => filter(inputValue)}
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
