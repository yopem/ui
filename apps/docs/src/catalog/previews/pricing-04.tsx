import { Pricing04 } from "@registry/components/blocks/pricing-04"

import {
  PricingPreviewNote,
  previewStarterAndTeam,
} from "./pricing/preview-data"

export function Preview() {
  return (
    <>
      <Pricing04 plans={previewStarterAndTeam} />
      <PricingPreviewNote />
    </>
  )
}
