import {
  Pricing05,
  enterprisePlan,
} from "@registry/components/blocks/pricing-05"

import { withPreviewAction } from "./pricing/preview-data"
import { PricingPreviewNote } from "./pricing/preview-note"

const previewEnterprise = withPreviewAction(
  enterprisePlan,
  "About this sales example",
)

export function Preview() {
  return (
    <>
      <Pricing05 plan={previewEnterprise} />
      <PricingPreviewNote />
    </>
  )
}
