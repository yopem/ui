"use client"

import { Box } from "@registry/providers/base-ui/components/ui/box"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardPanel,
} from "@registry/providers/base-ui/components/ui/card"
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@registry/providers/base-ui/components/ui/collapsible"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { Label } from "@registry/providers/base-ui/components/ui/label"
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@registry/providers/base-ui/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@registry/providers/base-ui/components/ui/table"

import type {
  ChartPreviewParts,
  ChartSelectProps,
} from "@/catalog/chart-examples/preview-parts"

import { ChartPreview } from "@/catalog/chart-examples/preview"
import { ChartPreviewContext } from "@/catalog/chart-examples/preview-parts"

export function ChartSelect({ id, label, items, ...props }: ChartSelectProps) {
  return (
    <>
      <Label htmlFor={id}>{label}</Label>
      <Select items={items} {...props}>
        <SelectTrigger id={id}>
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {items.map(({ label, value }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </>
  )
}

const parts: ChartPreviewParts = {
  Box,
  Section({ children, ...props }) {
    return (
      <Box render={<section />} {...props}>
        {children}
      </Box>
    )
  },
  Heading({ children, level }) {
    return level === 3 ? (
      <Heading render={<h3>{children}</h3>} />
    ) : (
      <Heading>{children}</Heading>
    )
  },
  Button,
  Select: ChartSelect,
  Collapsible,
  CollapsibleTrigger({ children }) {
    return (
      <CollapsibleTrigger render={<Button variant="outline" />}>
        {children}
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
