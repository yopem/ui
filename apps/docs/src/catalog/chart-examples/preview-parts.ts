import type { StyleXProps } from "@registry/lib/stylex"
import type { ComponentProps, ComponentType, ReactNode } from "react"

import { createContext, useContext } from "react"

export interface ChartSelectProps {
  id: string
  label: string
  items: { label: string; value: string }[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string | null) => void
}

export interface ChartPreviewParts {
  Box: ComponentType<{ children?: ReactNode }>
  Section: ComponentType<{ children: ReactNode; "aria-label": string }>
  Heading: ComponentType<{ children: ReactNode; level?: 2 | 3 }>
  Select: ComponentType<ChartSelectProps>
  Button: ComponentType<
    Pick<ComponentProps<"button">, "children" | "onClick"> & {
      variant?: "outline"
    }
  >
  Card: ComponentType<{ children?: ReactNode }>
  CardHeader: ComponentType<{ children?: ReactNode }>
  CardTitle: ComponentType<{ children?: ReactNode }>
  CardDescription: ComponentType<{ children?: ReactNode }>
  CardPanel: ComponentType<{ children?: ReactNode } & StyleXProps>
  Collapsible: ComponentType<{ children?: ReactNode }>
  CollapsiblePanel: ComponentType<{ children?: ReactNode }>
  CollapsibleTrigger: ComponentType<{ children: ReactNode }>
  Table: ComponentType<{ children: ReactNode; "aria-label": string }>
  TableHeader: ComponentType<{ children?: ReactNode }>
  TableBody: ComponentType<{ children?: ReactNode }>
  TableRow: ComponentType<{ children?: ReactNode }>
  TableHead: ComponentType<{ children?: ReactNode }>
  TableCell: ComponentType<{ children?: ReactNode }>
}

export const ChartPreviewContext = createContext<ChartPreviewParts | null>(null)

export function useChartPreviewParts() {
  const parts = useContext(ChartPreviewContext)

  if (!parts) throw new Error("Missing chart preview parts")

  return parts
}
