import { Button } from "@registry/providers/ark-ui/components/ui/button"
import {
  Field,
  FieldLabel,
} from "@registry/providers/ark-ui/components/ui/field"
import { Form } from "@registry/providers/ark-ui/components/ui/form"
import { Input } from "@registry/providers/ark-ui/components/ui/input"
import {
  Sheet,
  SheetClose,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from "@registry/providers/ark-ui/components/ui/sheet"
import * as stylex from "@stylexjs/stylex"
import { useRef, useState } from "react"

const styles = stylex.create({
  form: { display: "contents" },
  sheetPanel: { display: "grid", gap: "calc(0.25rem * 4)" },
})

const visitFields = [
  { defaultValue: "Nora Ellis", label: "Name" },
  { defaultValue: "East reed bed", label: "Location" },
]

export function Preview() {
  const nameRef = useRef<HTMLInputElement>(null)

  const [getInitialFocus] = useState(
    () =>
      function getInitialFocus() {
        return nameRef.current
      },
  )

  return (
    <Sheet initialFocusEl={getInitialFocus}>
      <SheetTrigger asChild>
        <Button variant="outline">Open Sheet</Button>
      </SheetTrigger>
      <SheetPopup frameTitle="Field visit">
        <SheetHeader>
          <SheetTitle>Edit field visit</SheetTitle>
          <SheetDescription>
            Set the contact name and survey location for the station log.
          </SheetDescription>
        </SheetHeader>
        <Form xstyle={styles.form}>
          <SheetPanel xstyle={styles.sheetPanel}>
            {visitFields.map(({ defaultValue, label }) => (
              <Field key={label}>
                <FieldLabel>{label}</FieldLabel>
                <Input
                  defaultValue={defaultValue}
                  ref={label === "Name" ? nameRef : undefined}
                  type="text"
                />
              </Field>
            ))}
          </SheetPanel>
          <SheetFooter>
            <SheetClose asChild>
              <Button variant="ghost">Cancel</Button>
            </SheetClose>
            <Button type="submit">Save</Button>
          </SheetFooter>
        </Form>
      </SheetPopup>
    </Sheet>
  )
}
