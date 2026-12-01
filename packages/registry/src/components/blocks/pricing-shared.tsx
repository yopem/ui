import type { ReactNode } from "react"

import { Container } from "@registry/components/ui/container"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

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

export const pricingStyles = stylex.create({
  panel: {
    backgroundColor: tokens["--card"],
    border: `1px solid ${tokens["--card-border"]}`,
    borderRadius: tokens["--radius"],
    color: tokens["--card-foreground"],
    padding: `clamp(1rem, 4vi, ${tokens["--spacing"]} * 8)`,
  },
  muted: { color: tokens["--muted-foreground"] },
  name: {
    fontSize: "1.25rem",
    fontWeight: 600,
    lineHeight: 1.25,
    margin: 0,
  },
})

const styles = stylex.create({
  section: {
    backgroundColor: tokens["--background"],
    color: tokens["--foreground"],
    fontFamily: tokens["--font-sans"],
    overflowWrap: "anywhere",
    paddingBlock: `calc(${tokens["--spacing"]} * 12)`,
  },
  content: {
    boxSizing: "border-box",
    maxInlineSize: "68rem",
  },
  intro: {
    gap: `calc(${tokens["--spacing"]} * 2)`,
  },
  centered: {
    marginInline: "auto",
    maxInlineSize: "36rem",
    textAlign: "center",
  },
  heading: {
    fontSize: "clamp(1.75rem, 5vi, 2.5rem)",
    fontWeight: 600,
    letterSpacing: "-0.03em",
    lineHeight: 1.15,
    margin: 0,
  },
  amount: {
    fontSize: "2rem",
    fontVariantNumeric: "tabular-nums",
    fontWeight: 600,
    letterSpacing: "-0.03em",
    lineHeight: 1.2,
  },
  features: {
    display: "grid",
    gap: `calc(${tokens["--spacing"]} * 2)`,
    listStyleType: "disc",
    margin: 0,
    paddingInlineStart: `calc(${tokens["--spacing"]} * 5)`,
  },
  link: {
    alignContent: "center",
    backgroundColor: tokens["--secondary"],
    border: `1px solid ${tokens["--border"]}`,
    borderRadius: tokens["--radius"],
    color: tokens["--secondary-foreground"],
    display: "grid",
    fontWeight: 600,
    minBlockSize: { default: "2.5rem", "@media (pointer: coarse)": "2.75rem" },
    outline: {
      default: null,
      ":focus-visible": `2px solid ${tokens["--ring"]}`,
    },
    outlineOffset: 2,
    padding: `calc(${tokens["--spacing"]} * 2) calc(${tokens["--spacing"]} * 4)`,
    textAlign: "center",
    textDecoration: { default: "none", ":hover": "underline" },
    textUnderlineOffset: "0.2em",
  },
  primary: {
    backgroundColor: tokens["--primary"],
    borderColor: tokens["--primary"],
    color: tokens["--primary-foreground"],
  },
  featured: {
    backgroundColor: tokens["--muted"],
    borderColor: tokens["--border"],
  },
  badge: {
    alignSelf: "start",
    backgroundColor: tokens["--secondary"],
    borderRadius: tokens["--radius-sm"],
    color: tokens["--secondary-foreground"],
    fontSize: "0.875rem",
    paddingInline: `calc(${tokens["--spacing"]} * 2)`,
  },
  cardBody: { flexGrow: 1 },
})

export function PricingFrame({
  heading,
  children,
}: {
  heading: string
  children: ReactNode
}) {
  return (
    <section aria-label={heading} {...stylex.props(styles.section)}>
      <Container xstyle={styles.content}>{children}</Container>
    </section>
  )
}

export function PricingIntro({
  heading,
  description,
  centered = false,
}: Required<PricingIntroProps> & { centered?: boolean }) {
  return (
    <Stack xstyle={[styles.intro, centered && styles.centered]}>
      <h2 {...stylex.props(styles.heading)}>{heading}</h2>
      <Text xstyle={pricingStyles.muted}>{description}</Text>
    </Stack>
  )
}

export function PricingAmount({
  price,
  period,
}: Pick<PricingOffer, "price" | "period">) {
  return (
    <Text>
      <span {...stylex.props(styles.amount)}>{price}</span>
      {period ? (
        <span {...stylex.props(pricingStyles.muted)}> {period}</span>
      ) : null}
    </Text>
  )
}

export function PricingFeatures({ features }: Pick<PricingPlan, "features">) {
  if (features.length === 0) return null

  return (
    <ul {...stylex.props(styles.features)}>
      {features.map((feature) => (
        <li key={feature}>{feature}</li>
      ))}
    </ul>
  )
}

export function PricingActionLink({
  action,
  primary = false,
}: {
  action: PricingAction
  primary?: boolean
}) {
  return (
    <a
      data-block-hover="control"
      href={action.href}
      {...stylex.props(styles.link, primary && styles.primary)}
    >
      {action.label}
    </a>
  )
}

export function PricingCard({
  plan,
  badge,
  primary = false,
}: {
  plan: PricingPlan
  badge?: string
  primary?: boolean
}) {
  return (
    <Stack xstyle={[pricingStyles.panel, badge ? styles.featured : null]}>
      <Stack xstyle={styles.intro}>
        <h3 {...stylex.props(pricingStyles.name)}>{plan.name}</h3>
        {badge ? <Text xstyle={styles.badge}>{badge}</Text> : null}
        <Text xstyle={pricingStyles.muted}>{plan.description}</Text>
      </Stack>
      <PricingAmount price={plan.price} period={plan.period} />
      <Stack xstyle={styles.cardBody}>
        <PricingFeatures features={plan.features} />
      </Stack>
      <PricingActionLink action={plan.action} primary={primary} />
    </Stack>
  )
}
