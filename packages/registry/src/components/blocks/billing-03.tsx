"use client"

import type { MouseEvent } from "react"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Wrap } from "@registry/components/ui/wrap"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { CreditCard as CreditCardIcon } from "lucide-react"
import { useState } from "react"

const styles = stylex.create({
  layout: { marginInline: "auto", maxInlineSize: "40rem" },
  row: { justifyContent: "space-between" },
  name: { fontWeight: 600 },
  detail: { color: tokens["--muted-foreground"] },
})

const cards = [
  { name: "Visa", lastFour: "4242", expires: "08/28" },
  { name: "Mastercard", lastFour: "5556", expires: "04/29" },
]

export function Billing03() {
  const [defaultCard, setDefaultCard] = useState(cards[0])

  const selectCard = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const card = cards.find(
        ({ lastFour }) => lastFour === event.currentTarget.value,
      )

      if (card) setDefaultCard(card)
    },
  )

  return (
    <Stack xstyle={styles.layout}>
      <Heading>Payment methods</Heading>
      <Text>
        Choose a default from these sample cards. No payment data is collected.
      </Text>
      {cards.map((card) => {
        const label = `${card.name} ending in ${card.lastFour}`
        const current = defaultCard === card

        return (
          <Card key={card.lastFour}>
            <CardPanel>
              <Wrap xstyle={styles.row}>
                <Wrap>
                  <CreditCardIcon size={20} aria-hidden="true" />
                  <Text xstyle={styles.name}>{label}</Text>
                </Wrap>
                <Text xstyle={styles.detail}>Expires {card.expires}</Text>
                <Button
                  data-block-hover="control"
                  variant="outline"
                  size="sm"
                  aria-pressed={current}
                  aria-label={
                    current
                      ? `Default card: ${label}`
                      : `Set as default: ${label}`
                  }
                  value={card.lastFour}
                  onClick={selectCard}
                >
                  {current ? "Default card" : "Set as default"}
                </Button>
              </Wrap>
            </CardPanel>
          </Card>
        )
      })}
      <output>
        Demo default: {defaultCard.name} ending in {defaultCard.lastFour}.
      </output>
    </Stack>
  )
}
