"use client"

import { Flex } from "@registry/components/ui/flex"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Badge } from "@registry/providers/base-ui/components/ui/badge"
import { useState } from "react"

import type { MemberDirectoryProps, MemberEntry } from "./member-shared"

import {
  DirectoryFrame,
  DirectorySearch,
  directoryStyles,
  matchesDirectory,
  renderDirectoryList,
} from "./member-directory-shared"
import { MemberContact, memberEntries } from "./member-shared"

function renderMember(entry: MemberEntry) {
  return (
    <Flex xstyle={directoryStyles.spread}>
      <Stack xstyle={directoryStyles.tight}>
        <Text xstyle={directoryStyles.name}>{entry.name}</Text>
        <MemberContact entry={entry} />
      </Stack>
      <Flex xstyle={directoryStyles.spread}>
        {entry.skills.map((skill) => (
          <Badge key={skill} size="sm" variant="outline">
            {skill}
          </Badge>
        ))}
      </Flex>
    </Flex>
  )
}

export function Member03({
  title = "Skills directory",
  entries = memberEntries,
}: MemberDirectoryProps = {}) {
  const [query, setQuery] = useState("")

  const matches = entries.filter(({ skills }) =>
    matchesDirectory(query, ...skills),
  )

  return (
    <DirectoryFrame
      title={title}
      description="Find a teammate who can help with a task."
    >
      <DirectorySearch
        label="Search skills"
        value={query}
        onChange={setQuery}
        count={matches.length}
      />
      {renderDirectoryList({
        entries: matches,
        itemXstyle: directoryStyles.row,
        renderEntry: renderMember,
      })}
    </DirectoryFrame>
  )
}
