"use client"

import { Button } from "@registry/ark/components/ui/button"
import {
  Popover,
  PopoverPopup,
  PopoverTrigger,
} from "@registry/ark/components/ui/popover"
import { Calendar } from "@registry/components/ui/calendar"
import * as stylex from "@stylexjs/stylex"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { useState } from "react"

const styles = stylex.create({
  button: { inlineSize: "100%", justifyContent: "flex-start" },
})

export function Preview() {
  const [date, setDate] = useState<Date | undefined>()

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button xstyle={styles.button} variant="outline">
          <CalendarIcon
            {...stylex.props(previewStyles.icon)}
            aria-hidden="true"
          />
          {date ? format(date, "PPP") : "Pick a date"}
        </Button>
      </PopoverTrigger>
      <PopoverPopup>
        <Calendar
          defaultMonth={date}
          mode="single"
          onSelect={setDate}
          selected={date}
        />
      </PopoverPopup>
    </Popover>
  )
}

const previewStyles = stylex.create({
  icon: {
    blockSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    inlineSize: { default: "1.125rem", "@media (min-width: 640px)": "1rem" },
    flexShrink: 0,
    pointerEvents: "none",
    opacity: 0.8,
    marginInline: "-0.125rem",
  },
})
