export interface PricingAction {
  label: string
  href: string
}

export interface PricingOffer {
  name: string
  price: string
  period?: string
  action: PricingAction
}

export interface PricingPlan extends PricingOffer {
  description: string
  features: readonly string[]
}

export interface PricingIntroProps {
  heading?: string
  description?: string
}

export const starterPlan = {
  name: "Starter",
  description: "For personal projects.",
  price: "$9",
  period: "per month",
  features: ["1 workspace", "3 projects", "Email support"],
  action: { label: "Choose Starter", href: "/signup?plan=starter" },
} satisfies PricingPlan

export const teamPlan = {
  name: "Team",
  description: "For teams that share projects.",
  price: "$29",
  period: "per month",
  features: ["5 workspaces", "Unlimited projects", "Priority support"],
  action: { label: "Choose Team", href: "/signup?plan=team" },
} satisfies PricingPlan

export const scalePlan = {
  name: "Scale",
  description: "For teams that manage multiple workspaces.",
  price: "$79",
  period: "per month",
  features: ["Unlimited workspaces", "Unlimited projects", "Dedicated support"],
  action: { label: "Choose Scale", href: "/signup?plan=scale" },
} satisfies PricingPlan

export const pricingStyles = {
  panel: "yp-block-pricing-shared-pricing-styles-panel",
  muted: "yp-block-pricing-shared-pricing-styles-muted",
  name: "yp-block-pricing-shared-pricing-styles-name",
}

export const styles = {
  section: "yp-block-pricing-shared-section",
  content: "yp-block-pricing-shared-content",
  intro: "yp-block-pricing-shared-intro",
  centered: "yp-block-pricing-shared-centered",
  heading: "yp-block-pricing-shared-heading",
  amount: "yp-block-pricing-shared-amount",
  features: "yp-block-pricing-shared-features",
  link: "yp-block-pricing-shared-link",
  primary: "yp-block-pricing-shared-primary",
  featured: "yp-block-pricing-shared-featured",
  badge: "yp-block-pricing-shared-badge",
  cardBody: "yp-block-pricing-shared-card-body",
}
