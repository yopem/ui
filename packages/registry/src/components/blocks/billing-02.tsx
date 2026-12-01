"use client"

import type { MouseEvent } from "react"

import { Stack } from "@registry/components/ui/stack"
import { Wrap } from "@registry/components/ui/wrap"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Fieldset } from "@registry/providers/base-ui/components/ui/fieldset"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@registry/providers/base-ui/components/ui/table"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

const styles = stylex.create({
  layout: { marginInline: "auto", maxInlineSize: "44rem" },
  amount: { fontVariantNumeric: "tabular-nums", textAlign: "end" },
})

const filters = ["All", "Paid", "Due"] as const

const invoices = [
  { number: "INV-104", month: "July", amount: "$32.00", status: "Due" },
  { number: "INV-103", month: "June", amount: "$32.00", status: "Paid" },
  { number: "INV-102", month: "May", amount: "$24.00", status: "Paid" },
]

export function Billing02() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All")

  const visibleInvoices = invoices.filter(
    ({ status }) => filter === "All" || status === filter,
  )

  const selectFilter = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const option = filters.find((item) => item === event.currentTarget.value)

      if (option !== undefined) setFilter(option)
    },
  )

  return (
    <Stack xstyle={styles.layout}>
      <Heading>Invoice history</Heading>
      <Fieldset aria-label="Filter invoices">
        <Wrap>
          {filters.map((option) => (
            <Button
              data-block-hover="control"
              key={option}
              size="sm"
              variant={filter === option ? "default" : "outline"}
              aria-pressed={filter === option}
              value={option}
              onClick={selectFilter}
            >
              {option}
            </Button>
          ))}
        </Wrap>
      </Fieldset>
      <output>
        {visibleInvoices.length}{" "}
        {visibleInvoices.length === 1 ? "invoice" : "invoices"}
      </output>
      <Table aria-label="Example invoices" rowBorders>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Invoice</TableHead>
            <TableHead scope="col">Period</TableHead>
            <TableHead scope="col" xstyle={styles.amount}>
              Total
            </TableHead>
            <TableHead scope="col">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visibleInvoices.map(({ number, month, amount, status }) => (
            <TableRow key={number}>
              <TableCell>{number}</TableCell>
              <TableCell>{month}</TableCell>
              <TableCell xstyle={styles.amount}>{amount}</TableCell>
              <TableCell>{status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Stack>
  )
}
