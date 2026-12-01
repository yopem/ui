"use client"

import type { MouseEvent } from "react"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Wrap } from "@registry/components/ui/wrap"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { List, ListItem } from "@registry/providers/base-ui/components/ui/list"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

const styles = stylex.create({
  card: { marginInline: "auto", maxInlineSize: "43rem" },
  list: { listStyleType: "none", margin: 0, padding: 0 },
  row: {
    alignItems: "center",
    borderBlockStart: `1px solid ${tokens["--border"]}`,
    justifyContent: "space-between",
    paddingBlock: `calc(${tokens["--spacing"]} * 3)`,
  },
  cluster: { gap: 0, overflowWrap: "anywhere" },
  address: { fontWeight: 600 },
  detail: { color: tokens["--muted-foreground"] },
})

const invitations = [
  { email: "jules@example.com", role: "Member", sent: "July 12" },
  { email: "imani@example.com", role: "Guest", sent: "July 10" },
]

export function Team04() {
  const [withdrawn, setWithdrawn] = useState<readonly string[]>([])

  const toggleInvitation = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const email = event.currentTarget.value
      setWithdrawn((previous) =>
        previous.includes(email)
          ? previous.filter((item) => item !== email)
          : [...previous, email],
      )
    },
  )

  const pending = invitations.length - withdrawn.length

  return (
    <Card xstyle={styles.card}>
      <CardPanel>
        <Stack>
          <Heading>Pending invitations</Heading>
          <Text>
            Withdraw or restore sample invitations. This list does not contact
            anyone.
          </Text>
          <output>
            {pending} pending {pending === 1 ? "invitation" : "invitations"}
          </output>
          <List xstyle={styles.list}>
            {invitations.map(({ email, role, sent }) => {
              const isWithdrawn = withdrawn.includes(email)

              return (
                <ListItem key={email}>
                  <Wrap xstyle={styles.row}>
                    <Stack xstyle={styles.cluster}>
                      <Text xstyle={styles.address}>{email}</Text>
                      <Text xstyle={styles.detail}>
                        {role} · {isWithdrawn ? "Withdrawn" : `Sent ${sent}`}
                      </Text>
                    </Stack>
                    <Button
                      data-block-hover="control"
                      variant="outline"
                      size="sm"
                      aria-label={`${isWithdrawn ? "Restore" : "Withdraw"} invitation for ${email}`}
                      value={email}
                      onClick={toggleInvitation}
                    >
                      {isWithdrawn ? "Restore" : "Withdraw"}
                    </Button>
                  </Wrap>
                </ListItem>
              )
            })}
          </List>
        </Stack>
      </CardPanel>
    </Card>
  )
}
