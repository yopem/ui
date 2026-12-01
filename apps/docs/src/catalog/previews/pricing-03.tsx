import { Pricing03 } from "@registry/components/blocks/pricing-03"

import { PricingPreviewNote, previewAllPlans } from "./pricing/preview-data"

export function Preview() {
  return (
    <>
      <Pricing03 plans={previewAllPlans} />
      <PricingPreviewNote />
    </>
  )
}
