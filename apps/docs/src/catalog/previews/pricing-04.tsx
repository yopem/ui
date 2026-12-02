import { Pricing04 } from "@registry/components/blocks/pricing-04"

import { previewStarterAndTeam } from "./pricing/preview-data"
import { PricingPreviewNote } from "./pricing/preview-note"

export function Preview() {
  return (
    <>
      <Pricing04 plans={previewStarterAndTeam} />
      <PricingPreviewNote />
    </>
  )
}
