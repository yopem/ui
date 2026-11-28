"use client"

import { isString } from "@registry/lib/stylex"
import { Button } from "@registry/providers/ark-ui/components/ui/button"
import {
  Checkbox,
  CheckboxPrimitive,
} from "@registry/providers/ark-ui/components/ui/checkbox"
import { Form } from "@registry/providers/ark-ui/components/ui/form"
import { Label } from "@registry/providers/ark-ui/components/ui/label"
import { useId, useState } from "react"

export function Preview() {
  const compassId = useId()
  const [selection, setSelection] = useState("")

  return (
    <Form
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
          <CheckboxPrimitive.Control />
          <CheckboxPrimitive.Label>Include a compass</CheckboxPrimitive.Label>
        </Label>
      </Checkbox>
      <Button type="submit">Save equipment</Button>
      <output>{selection}</output>
    </Form>
  )
}
