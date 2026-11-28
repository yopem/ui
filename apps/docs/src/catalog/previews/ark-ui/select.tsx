import { createListCollection } from "@ark-ui/react/select"
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@registry/providers/ark-ui/components/ui/select"

const items = [
  { label: "Birdwatching", value: "birdwatching" },
  { label: "Audio recording", value: "audio" },
  { label: "Trail mapping", value: "mapping" },
]

const collection = createListCollection({ items })

export function Preview() {
  return (
    <Select
      aria-label="Select equipment"
      defaultValue={["birdwatching"]}
      collection={collection}
    >
      <SelectTrigger aria-label="Select equipment">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {collection.items.map((item) => (
          <SelectItem key={item.value} item={item}>
            {item.label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  )
}
