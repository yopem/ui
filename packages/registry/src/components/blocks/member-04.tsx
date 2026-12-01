"use client"

import type { MemberDirectoryProps, MemberEntry } from "./member-shared"

import {
  DirectoryEmpty,
  DirectoryFrame,
  DirectoryTable,
} from "./member-directory-shared"
import { MemberAvailability, memberEntries } from "./member-shared"

const columns = [
  { label: "Member", render: (entry: MemberEntry) => entry.name },
  { label: "Time zone", render: (entry: MemberEntry) => entry.timeZone },
  {
    label: "Availability",
    render: (entry: MemberEntry) => (
      <MemberAvailability value={entry.availability} />
    ),
  },
]

export function Member04({
  title = "Team availability",
  entries = memberEntries,
}: MemberDirectoryProps = {}) {
  return (
    <DirectoryFrame
      title={title}
      description="Compare time zones and availability before you schedule work."
    >
      {entries.length ? (
        <DirectoryTable title={title} entries={entries} columns={columns} />
      ) : (
        <DirectoryEmpty>No members.</DirectoryEmpty>
      )}
    </DirectoryFrame>
  )
}
