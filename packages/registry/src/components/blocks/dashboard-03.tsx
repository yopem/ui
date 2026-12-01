"use client"

import type { MouseEvent } from "react"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Wrap } from "@registry/components/ui/wrap"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Fieldset } from "@registry/providers/base-ui/components/ui/fieldset"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@registry/providers/base-ui/components/ui/table"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

const styles = stylex.create({
  card: { marginInline: "auto", maxInlineSize: "42rem" },
  muted: { color: tokens["--muted-foreground"] },
  table: { tableLayout: "fixed" },
  cell: { whiteSpace: "normal", overflowWrap: "anywhere" },
})

const filters = ["All requests", "In progress", "Waiting"] as const

const requests = [
  { id: "REQ-102", title: "Update access guide", status: "In progress" },
  { id: "REQ-104", title: "Review new roles", status: "Waiting" },
  { id: "REQ-109", title: "Check export logs", status: "In progress" },
]

export function Dashboard03() {
  const [filter, setFilter] = useState<(typeof filters)[number]>(filters[0])

  const visible = requests.filter(
    ({ status }) => filter === "All requests" || filter === status,
  )

  const selectFilter = useEventCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      const option = filters.find((item) => item === event.currentTarget.value)

      if (option !== undefined) setFilter(option)
    },
  )

  return (
    <Card xstyle={styles.card}>
      <CardPanel>
        <Stack>
          <Heading>Work queue</Heading>
          <Text xstyle={styles.muted}>Review sample requests by status.</Text>
          <Fieldset aria-label="Request status">
            <Wrap>
              {filters.map((option) => (
                <Button
                  key={option}
                  size="sm"
                  type="button"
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
            {visible.length} {visible.length === 1 ? "request" : "requests"}
          </output>
          <Table rowBorders xstyle={styles.table}>
            <TableCaption>Sample requests</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead scope="col" xstyle={styles.cell}>
                  Request
                </TableHead>
                <TableHead scope="col" xstyle={styles.cell}>
                  Summary
                </TableHead>
                <TableHead scope="col" xstyle={styles.cell}>
                  Status
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {visible.map(({ id, title, status }) => (
                <TableRow key={id}>
                  <TableHead scope="row" xstyle={styles.cell}>
                    {id}
                  </TableHead>
                  <TableCell xstyle={styles.cell}>{title}</TableCell>
                  <TableCell xstyle={styles.cell}>{status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Stack>
      </CardPanel>
    </Card>
  )
}
