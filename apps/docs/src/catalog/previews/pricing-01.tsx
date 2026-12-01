import { Pricing01 } from "@registry/components/blocks/pricing-01"

import { PricingPreviewNote, previewStarter } from "./pricing/preview-data"

export function Preview() {
  return (
    <>
      <Pricing01 plan={previewStarter} />
      <PricingPreviewNote />
    </>
  )
}
