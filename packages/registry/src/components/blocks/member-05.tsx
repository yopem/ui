"use client"

import { Text } from "@registry/components/ui/text"

import type { MemberDirectoryProps, MemberEntry } from "./member-shared"

import {
  DirectoryDisclosure,
  DirectoryEmpty,
  DirectoryFrame,
  DirectoryList,
  directoryStyles,
} from "./member-directory-shared"
import { MemberContact, memberEntries } from "./member-shared"

function renderMember(entry: MemberEntry) {
  return (
    <DirectoryDisclosure name={entry.name}>
      <Text>
        {entry.role} · {entry.department}
      </Text>
      <Text xstyle={directoryStyles.meta}>Time zone: {entry.timeZone}</Text>
      <MemberContact entry={entry} />
    </DirectoryDisclosure>
  )
}

export function Member05({
  title = "Member contacts",
  entries = memberEntries,
}: MemberDirectoryProps = {}) {
  return (
    <DirectoryFrame
      title={title}
      description="Open a member's entry to see their contact details."
    >
      {entries.length ? (
        <DirectoryList
          entries={entries}
          itemXstyle={directoryStyles.row}
          renderEntry={renderMember}
        />
      ) : (
        <DirectoryEmpty>No members.</DirectoryEmpty>
      )}
    </DirectoryFrame>
  )
}
