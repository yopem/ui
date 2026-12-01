import {
  scalePlan,
  starterPlan,
  teamPlan,
  type PricingPlan,
} from "@registry/components/blocks/pricing-shared"
import { Container } from "@registry/components/ui/container"
import { Text } from "@registry/components/ui/text"

const noteId = "pricing-preview-note"

export function withPreviewAction(plan: PricingPlan, label: string) {
  return { ...plan, action: { href: `#${noteId}`, label } }
}

export const previewStarter = withPreviewAction(
  starterPlan,
  "About this Starter example",
)

const previewTeam = withPreviewAction(teamPlan, "About this Team example")

const previewScale = withPreviewAction(scalePlan, "About this Scale example")

export const previewStarterAndTeam = [previewStarter, previewTeam] as const

export const previewAllPlans = [...previewStarterAndTeam, previewScale] as const

export function PricingPreviewNote() {
  return (
    <Container>
      <Text id={noteId} tabIndex={-1}>
        These plans are examples. This preview does not create accounts or
        contact sales.
      </Text>
    </Container>
  )
}
