"use client"

import { HStack } from "@registry/components/ui/hstack"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Checkbox } from "@registry/providers/base-ui/components/ui/checkbox"
import { CheckboxGroup } from "@registry/providers/base-ui/components/ui/checkbox-group"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useId, useState } from "react"

const styles = stylex.create({
  card: { maxInlineSize: "32rem", marginInline: "auto" },
  header: { gap: tokens["--spacing"] },
  detail: { color: tokens["--muted-foreground"] },
  tasks: { alignItems: "stretch", gap: 0 },
  row: {
    borderBlockStartColor: tokens["--border"],
    borderBlockStartStyle: "solid",
    borderBlockStartWidth: 1,
    minBlockSize: "3rem",
  },
})

const tasks = ["Name your workspace", "Set your role", "Invite a teammate"]

export function Onboarding02() {
  const headingId = useId()
  const [completed, setCompleted] = useState<string[]>([])

  return (
    <Card xstyle={styles.card}>
      <CardPanel>
        <Stack>
          <Stack xstyle={styles.header}>
            <Heading id={headingId}>Setup checklist</Heading>
            <output {...stylex.props(styles.detail)}>
              {completed.length} of {tasks.length} complete
            </output>
          </Stack>
          <CheckboxGroup
            aria-labelledby={headingId}
            value={completed}
            onValueChange={setCompleted}
            xstyle={styles.tasks}
          >
            {tasks.map((task) => (
              <HStack key={task} xstyle={styles.row}>
                <Checkbox
                  data-block-hover="control"
                  aria-label={task}
                  value={task}
                />
                <Text aria-hidden="true">{task}</Text>
              </HStack>
            ))}
          </CheckboxGroup>
        </Stack>
      </CardPanel>
    </Card>
  )
}
