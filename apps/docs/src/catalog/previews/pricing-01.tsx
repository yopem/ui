import { Pricing01 } from "@registry/components/blocks/pricing-01"

import { previewStarter } from "./pricing/preview-data"
import { PricingPreviewNote } from "./pricing/preview-note"

export function Preview() {
  return (
    <>
      <Pricing01 plan={previewStarter} />
      <PricingPreviewNote />
    </>
  )
}
