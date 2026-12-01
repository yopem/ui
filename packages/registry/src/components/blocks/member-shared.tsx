import type { ComponentProps } from "react"

import { Text } from "@registry/components/ui/text"
import { Badge } from "@registry/providers/base-ui/components/ui/badge"

import type { DirectoryProps } from "./member-directory-shared"

import { DirectoryLink, directoryStyles } from "./member-directory-shared"

export interface MemberEntry {
  id: string
  name: string
  role: string
  department: string
  timeZone: string
  email: string
  skills: readonly string[]
  availability: "Available" | "Limited" | "Away"
}

export type MemberDirectoryProps = DirectoryProps<MemberEntry>

export const memberEntries: readonly MemberEntry[] = [
  {
    id: "maya",
    name: "Maya Singh",
    role: "Design lead",
    department: "Design",
    timeZone: "UTC+1",
    email: "maya@northstar.example",
    skills: ["Design systems", "Accessibility"],
    availability: "Available",
  },
  {
    id: "elena",
    name: "Elena Ruiz",
    role: "User researcher",
    department: "Design",
    timeZone: "UTC−5",
    email: "elena@northstar.example",
    skills: ["Interviews", "Usability testing"],
    availability: "Limited",
  },
  {
    id: "noah",
    name: "Noah Williams",
    role: "Frontend engineer",
    department: "Engineering",
    timeZone: "UTC−4",
    email: "noah@northstar.example",
    skills: ["Accessibility", "TypeScript"],
    availability: "Available",
  },
  {
    id: "samira",
    name: "Samira Patel",
    role: "Data engineer",
    department: "Engineering",
    timeZone: "UTC+5:30",
    email: "samira@northstar.example",
    skills: ["SQL", "Data modeling"],
    availability: "Away",
  },
]

const availabilityStyles = {
  Available: "success",
  Limited: "warning",
  Away: "secondary",
} satisfies Record<
  MemberEntry["availability"],
  ComponentProps<typeof Badge>["variant"]
>

export function MemberAvailability({
  value,
}: {
  value: MemberEntry["availability"]
}) {
  return (
    <Badge size="sm" variant={availabilityStyles[value]}>
      {value}
    </Badge>
  )
}

export function MemberContact({ entry }: { entry: MemberEntry }) {
  return (
    <Text xstyle={directoryStyles.meta}>
      <DirectoryLink href={`mailto:${entry.email}`}>
        {entry.email}
      </DirectoryLink>
    </Text>
  )
}
