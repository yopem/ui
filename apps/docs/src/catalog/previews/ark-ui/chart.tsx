"use client"

import { createListCollection } from "@ark-ui/react/select"
import { Box } from "@registry/providers/ark-ui/components/ui/box"
import { Button } from "@registry/providers/ark-ui/components/ui/button"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardPanel,
} from "@registry/providers/ark-ui/components/ui/card"
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@registry/providers/ark-ui/components/ui/collapsible"
import { Heading } from "@registry/providers/ark-ui/components/ui/heading"
import { Label } from "@registry/providers/ark-ui/components/ui/label"
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@registry/providers/ark-ui/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@registry/providers/ark-ui/components/ui/table"

import type {
  ChartPreviewParts,
  ChartSelectProps,
} from "@/catalog/chart-examples/preview-parts"

import { ChartPreview } from "@/catalog/chart-examples/preview"
import { ChartPreviewContext } from "@/catalog/chart-examples/preview-parts"

function ChartSelect({
  id,
  label,
  items,
  value,
  defaultValue,
  onValueChange,
}: ChartSelectProps) {
  const collection = createListCollection({ items })

  return (
    <>
      <Label id={`${id}-label`} htmlFor={id}>
        {label}
      </Label>
      <Select
        collection={collection}
        ids={{ trigger: id }}
        value={value === undefined ? undefined : [value]}
        defaultValue={defaultValue === undefined ? undefined : [defaultValue]}
        onValueChange={({ value }) => onValueChange?.(value[0] ?? null)}
      >
        <SelectTrigger aria-labelledby={`${id}-label`}>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {collection.items.map((item) => (
            <SelectItem key={item.value} item={item}>
              {item.label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </>
  )
}

const parts: ChartPreviewParts = {
  Box,
  Section({ children, "aria-label": label }) {
    return (
      <Box asChild aria-label={label}>
        <section>{children}</section>
      </Box>
    )
  },
  Heading({ children, level }) {
    return level === 3 ? (
      <Heading asChild>
        <h3>{children}</h3>
      </Heading>
    ) : (
      <Heading>{children}</Heading>
    )
  },
  Button,
  Select: ChartSelect,
  Collapsible,
  CollapsibleTrigger({ children }) {
    return (
      <CollapsibleTrigger asChild>
        <Button variant="outline">{children}</Button>
      </CollapsibleTrigger>
    )
  },
  CollapsiblePanel,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardPanel,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
}

export function Preview() {
  return (
    <ChartPreviewContext value={parts}>
      <ChartPreview />
    </ChartPreviewContext>
  )
}
