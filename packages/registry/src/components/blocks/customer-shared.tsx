import type { ComponentProps } from "react"

import { Badge } from "@registry/providers/base-ui/components/ui/badge"

import type { DirectoryProps } from "./member-directory-shared"

import { DirectoryLink } from "./member-directory-shared"

export interface CustomerEntry {
  id: string
  name: string
  plan: string
  owner: string
  contact: string
  email: string
  health: "Healthy" | "Needs attention" | "Onboarding"
  renewalDate: string
}

export type CustomerDirectoryProps = DirectoryProps<CustomerEntry>

export const customerEntries: readonly CustomerEntry[] = [
  {
    id: "bloom",
    name: "Bloom Studio",
    plan: "Team",
    owner: "Leo Morgan",
    contact: "Tessa Green",
    email: "tessa@bloom.example",
    health: "Healthy",
    renewalDate: "2026-10-15",
  },
  {
    id: "harbor",
    name: "Harbor Works",
    plan: "Business",
    owner: "Amara Cole",
    contact: "Chen Zhao",
    email: "chen@harbor.example",
    health: "Needs attention",
    renewalDate: "2026-08-20",
  },
  {
    id: "summit",
    name: "Summit Supply",
    plan: "Business",
    owner: "Leo Morgan",
    contact: "Ari Bennett",
    email: "ari@summit.example",
    health: "Onboarding",
    renewalDate: "2027-01-12",
  },
  {
    id: "mosaic",
    name: "Mosaic Lab",
    plan: "Team",
    owner: "Amara Cole",
    contact: "Jo Okafor",
    email: "jo@mosaic.example",
    health: "Healthy",
    renewalDate: "2026-09-04",
  },
]

const healthStyles = {
  Healthy: "success",
  "Needs attention": "warning",
  Onboarding: "info",
} satisfies Record<
  CustomerEntry["health"],
  ComponentProps<typeof Badge>["variant"]
>

export function CustomerHealth({ value }: { value: CustomerEntry["health"] }) {
  return (
    <Badge size="sm" variant={healthStyles[value]}>
      {value}
    </Badge>
  )
}

export function CustomerContact({ entry }: { entry: CustomerEntry }) {
  return (
    <DirectoryLink href={`mailto:${entry.email}`}>{entry.email}</DirectoryLink>
  )
}
