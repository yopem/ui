import { Button } from "@registry/providers/ark-ui/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from "@registry/providers/ark-ui/components/ui/dialog"
import {
  Field,
  FieldLabel,
} from "@registry/providers/ark-ui/components/ui/field"
import { Form } from "@registry/providers/ark-ui/components/ui/form"
import { Input } from "@registry/providers/ark-ui/components/ui/input"
import * as stylex from "@stylexjs/stylex"
import { useRef, useState } from "react"

const styles = stylex.create({
  dialogPopup: { maxInlineSize: { "@media (min-width: 768px)": "24rem" } },
  form: { display: "contents" },
  dialogPanel: { display: "grid", gap: "calc(0.25rem * 4)" },
})

const reservationFields = [
  { defaultValue: "Nora Ellis", label: "Name" },
  { defaultValue: "Wetland listening walk", label: "Visit" },
]

export function Preview() {
  const inputRef = useRef<HTMLInputElement>(null)

  const [getInitialFocus] = useState(
    () =>
      function getInitialFocus() {
        return inputRef.current
      },
  )

  return (
    <Dialog initialFocusEl={getInitialFocus}>
      <DialogTrigger asChild>
        <Button variant="outline">Open Dialog</Button>
      </DialogTrigger>
      <DialogPopup
        frameTitle="Reservation"

        xstyle={styles.dialogPopup}
      >
        <DialogHeader>
          <DialogTitle>Edit reservation</DialogTitle>
          <DialogDescription>
            Update the visitor name and field visit before you collect
            equipment.
          </DialogDescription>
        </DialogHeader>
        <Form xstyle={styles.form}>
          <DialogPanel xstyle={styles.dialogPanel}>
            {reservationFields.map((field) => (
              <Field key={field.label}>
                <FieldLabel>{field.label}</FieldLabel>
                <Input
                  ref={field.label === "Name" ? inputRef : undefined}
                  defaultValue={field.defaultValue}
                  type="text"
                />
              </Field>
            ))}
          </DialogPanel>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </Form>
      </DialogPopup>
    </Dialog>
  )
}
