"use client"

import { ark } from "@ark-ui/react"
import { Stack } from "@registry/components/ui/stack"
import { isString } from "@registry/lib/stylex"
import { Button } from "@registry/providers/ark-ui/components/ui/button"
import {
  Checkbox,
  CheckboxPrimitive,
} from "@registry/providers/ark-ui/components/ui/checkbox"
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@registry/providers/ark-ui/components/ui/collapsible"
import { Form } from "@registry/providers/ark-ui/components/ui/form"
import { Label } from "@registry/providers/ark-ui/components/ui/label"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { CheckIcon } from "lucide-react"
import { useId, useState } from "react"

const styles = stylex.create({
  form: {
    alignItems: "start",
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
  },
  control: {
    alignItems: "center",
    backgroundColor: {
      default: tokens["--control-background"],
      "[data-state=checked]": tokens["--accent-solid"],
    },
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    borderColor: {
      default: tokens["--input"],
      "[data-state=checked]": tokens["--accent-solid"],
    },
    borderRadius: "0.25rem",
    borderStyle: "solid",
    borderWidth: 1,
    boxShadow: {
      default: tokens["--shadow-sm"],
      "[data-focus-visible]": `0 0 0 2px ${tokens["--ring"]}, 0 0 0 3px ${tokens["--background"]}`,
    },
    color: tokens["--accent-solid-foreground"],
    display: "inline-flex",
    flexShrink: 0,
    inlineSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    justifyContent: "center",
  },
  icon: { blockSize: "0.75rem", inlineSize: "0.75rem" },
})

export function Preview() {
  return (
    <Stack>
      <Checkbox>
        <CheckboxPrimitive.Label>
          Include a printed trail map
        </CheckboxPrimitive.Label>
      </Checkbox>
      <Collapsible lazyMount>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="sm">
            Show form example
          </Button>
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <CheckboxForm />
        </CollapsiblePanel>
      </Collapsible>
    </Stack>
  )
}

function CheckboxForm() {
  const compassId = useId()
  const [selection, setSelection] = useState("")

  return (
    <Form
      aria-label="Equipment choices"
      xstyle={styles.form}
      onSubmit={(event) => {
        event.preventDefault()
        setSelection(
          new FormData(event.currentTarget)
            .getAll("equipment")
            .filter(isString)
            .join(", "),
        )
      }}
    >
      <Checkbox name="equipment" value="map">
        <CheckboxPrimitive.Label>
          Include a printed trail map
        </CheckboxPrimitive.Label>
      </Checkbox>
      <Checkbox
        asChild
        ids={{ hiddenInput: compassId }}
        name="equipment"
        value="compass"
      >
        <Label htmlFor={compassId} data-compass-choice="">
          <CheckboxPrimitive.HiddenInput />
          <CheckboxPrimitive.Control asChild>
            <ark.span {...stylex.props(styles.control)}>
              <CheckboxPrimitive.Indicator asChild>
                <CheckIcon {...stylex.props(styles.icon)} />
              </CheckboxPrimitive.Indicator>
            </ark.span>
          </CheckboxPrimitive.Control>
          <CheckboxPrimitive.Label>Include a compass</CheckboxPrimitive.Label>
        </Label>
      </Checkbox>
      <Button type="submit">Save equipment</Button>
      <output>{selection}</output>
    </Form>
  )
}
