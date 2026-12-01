import type { ComponentProps } from "react"

import { Badge } from "@registry/providers/base-ui/components/ui/badge"

import type { DirectoryProps } from "./member-directory-shared"

import { DirectoryLink } from "./member-directory-shared"

export const projectStatuses = ["Planned", "In progress", "Complete"] as const

export interface ProjectEntry {
  id: string
  name: string
  lead: string
  summary: string
  status: (typeof projectStatuses)[number]
  dueDate: string
  progress: number
  milestone: string
  href?: string
}

export type ProjectDirectoryProps = DirectoryProps<ProjectEntry>

export const projectEntries: readonly ProjectEntry[] = [
  {
    id: "wayfinding",
    name: "Station wayfinding",
    lead: "Maya Singh",
    summary: "Make it easier to find lifts and platforms at Central Station.",
    status: "In progress",
    dueDate: "2026-09-25",
    progress: 65,
    milestone: "Test the new signs with passengers.",
  },
  {
    id: "trail",
    name: "River trail map",
    lead: "Noah Williams",
    summary: "Publish a map of the public paths and ferry stops.",
    status: "Planned",
    dueDate: "2026-11-13",
    progress: 0,
    milestone: "Survey the route from the ferry to the footbridge.",
  },
  {
    id: "archive",
    name: "Photo archive",
    lead: "Maya Singh",
    summary: "Put the historic station photographs in a public catalog.",
    status: "Complete",
    dueDate: "2026-08-12",
    progress: 100,
    milestone: "The library published the final catalog.",
  },
  {
    id: "timetable",
    name: "Mobile timetables",
    lead: "Noah Williams",
    summary: "Make live train times readable on narrow screens.",
    status: "In progress",
    dueDate: "2026-10-02",
    progress: 40,
    milestone: "Review the new timetable with the rider panel.",
  },
]

const statusStyles = {
  Planned: "secondary",
  "In progress": "info",
  Complete: "success",
} satisfies Record<
  ProjectEntry["status"],
  ComponentProps<typeof Badge>["variant"]
>

export function ProjectStatus({ value }: { value: ProjectEntry["status"] }) {
  return (
    <Badge size="sm" variant={statusStyles[value]}>
      {value}
    </Badge>
  )
}

export function ProjectName({ entry }: { entry: ProjectEntry }) {
  return entry.href ? (
    <DirectoryLink href={entry.href}>{entry.name}</DirectoryLink>
  ) : (
    entry.name
  )
}
