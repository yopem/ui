import { Pricing03 } from "@registry/components/blocks/pricing-03"

import { previewAllPlans } from "./pricing/preview-data"
import { PricingPreviewNote } from "./pricing/preview-note"

export function Preview() {
  return (
    <>
      <Pricing03 plans={previewAllPlans} />
      <PricingPreviewNote />
    </>
  )
}
