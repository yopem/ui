"use client"

import type { FormEvent } from "react"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Wrap } from "@registry/components/ui/wrap"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Form } from "@registry/providers/base-ui/components/ui/form"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { Switch } from "@registry/providers/base-ui/components/ui/switch"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

const styles = stylex.create({
  card: { marginInline: "auto", maxInlineSize: "42rem" },
  muted: { color: tokens["--muted-foreground"] },
  action: { alignSelf: "start" },
  row: { justifyContent: "space-between", alignItems: "center" },
})

export function Account05() {
  const [saved, setSaved] = useState(false)

  const saveSettings = useEventCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaved(true)
  })

  const clearSaved = useEventCallback(() => setSaved(false))

  return (
    <Card xstyle={styles.card}>
      <CardPanel>
        <Stack>
          <Heading>Directory visibility</Heading>
          <Text xstyle={styles.muted}>
            Choose which profile details appear in an example directory.
          </Text>
          <Form method="dialog" onSubmit={saveSettings} onChange={clearSaved}>
            <Stack>
              <Wrap xstyle={styles.row}>
                <Text>Show my profile in the directory</Text>
                <Switch
                  data-block-hover="control"
                  name="directory"
                  aria-label="Show my profile in the directory"
                  defaultChecked
                />
              </Wrap>
              <Wrap xstyle={styles.row}>
                <Text>Show my contact email</Text>
                <Switch
                  data-block-hover="control"
                  name="email"
                  aria-label="Show my contact email"
                />
              </Wrap>

              <Button
                data-block-hover="control"
                type="submit"
                xstyle={styles.action}
              >
                Save preview
              </Button>
              <output>
                {saved ? "Preview saved. No account data changed." : null}
              </output>
            </Stack>
          </Form>
        </Stack>
      </CardPanel>
    </Card>
  )
}
