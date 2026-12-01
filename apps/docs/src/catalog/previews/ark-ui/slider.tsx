import { Slider } from "@registry/providers/ark-ui/components/ui/slider"

const labels = ["Volume"]

const defaultVolume = [50]

export function Preview() {
  return <Slider aria-label={labels} defaultValue={defaultVolume} />
}
