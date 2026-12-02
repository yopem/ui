import {
  scalePlan,
  starterPlan,
  teamPlan,
  type PricingPlan,
} from "@registry/components/blocks/pricing-shared"

export const pricingPreviewNoteId = "pricing-preview-note"

export function withPreviewAction(plan: PricingPlan, label: string) {
  return { ...plan, action: { href: `#${pricingPreviewNoteId}`, label } }
}

export const previewStarter = withPreviewAction(
  starterPlan,
  "About this Starter example",
)

const previewTeam = withPreviewAction(teamPlan, "About this Team example")

const previewScale = withPreviewAction(scalePlan, "About this Scale example")

export const previewStarterAndTeam = [previewStarter, previewTeam] as const

export const previewAllPlans = [...previewStarterAndTeam, previewScale] as const
