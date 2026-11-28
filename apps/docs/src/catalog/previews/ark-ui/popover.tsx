"use client"

import { Box } from "@registry/providers/ark-ui/components/ui/box"
import { Button } from "@registry/providers/ark-ui/components/ui/button"
import { Field } from "@registry/providers/ark-ui/components/ui/field"
import { Form } from "@registry/providers/ark-ui/components/ui/form"
import {
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from "@registry/providers/ark-ui/components/ui/popover"
import { Textarea } from "@registry/providers/ark-ui/components/ui/textarea"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  popoverPopup: { inlineSize: "calc(0.25rem * 80)" },
  content: {
    flexDirection: "column",
    padding: "calc(0.25rem * 4)",
  },
  box: { marginBlockEnd: "calc(0.25rem * 4)" },
  popoverTitle: { fontSize: "1rem", lineHeight: "calc(1.5 / 1)" },
  form: {
    display: "flex",
    inlineSize: "100%",
    flexDirection: "column",
    gap: "calc(0.25rem * 4)",
  },
})

export function Preview() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open Popover</Button>
      </PopoverTrigger>
      <PopoverPopup asChild xstyle={styles.popoverPopup}>
        <Box data-preview-surface="trail-map" xstyle={styles.content}>
          <Box xstyle={styles.box}>
            <PopoverTitle xstyle={styles.popoverTitle}>
              Review the trail map
            </PopoverTitle>
            <PopoverDescription>
              Report a missing sign or a route that needs an update.
            </PopoverDescription>
          </Box>
          <Form xstyle={styles.form}>
            <Field>
              <Textarea
                aria-label="Send feedback"
                id="feedback"
                placeholder="Which trail needs attention?"
              />
            </Field>
            <Button type="submit">Send feedback</Button>
          </Form>
        </Box>
      </PopoverPopup>
    </Popover>
  )
}
