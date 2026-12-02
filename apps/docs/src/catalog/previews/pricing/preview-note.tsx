import { Container } from "@registry/components/ui/container"
import { Text } from "@registry/components/ui/text"

import { pricingPreviewNoteId } from "./preview-data"

export function PricingPreviewNote() {
  return (
    <Container>
      <Text id={pricingPreviewNoteId} tabIndex={-1}>
        These plans are examples. This preview does not create accounts or
        contact sales.
      </Text>
    </Container>
  )
}
