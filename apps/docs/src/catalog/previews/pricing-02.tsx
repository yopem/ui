import { Pricing02 } from "@registry/components/blocks/pricing-02"

import { previewStarterAndTeam } from "./pricing/preview-data"
import { PricingPreviewNote } from "./pricing/preview-note"

export function Preview() {
  return (
    <>
      <Pricing02 plans={previewStarterAndTeam} />
      <PricingPreviewNote />
    </>
  )
}
