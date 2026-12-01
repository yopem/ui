import { Pricing02 } from "@registry/components/blocks/pricing-02"

import {
  PricingPreviewNote,
  previewStarterAndTeam,
} from "./pricing/preview-data"

export function Preview() {
  return (
    <>
      <Pricing02 plans={previewStarterAndTeam} />
      <PricingPreviewNote />
    </>
  )
}
