"use client"

import { HStack } from "@registry/components/ui/hstack"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import {
  Avatar,
  AvatarFallback,
} from "@registry/providers/base-ui/components/ui/avatar"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { useState } from "react"

import type { MemberDirectoryProps, MemberEntry } from "./member-shared"

import {
  DirectoryFrame,
  DirectorySearch,
  directoryStyles,
  matchesDirectory,
  renderDirectoryList,
} from "./member-directory-shared"
import { MemberAvailability, memberEntries } from "./member-shared"

function renderMember(entry: MemberEntry) {
  return (
    <Card>
      <CardPanel>
        <Stack>
          <HStack>
            <Avatar aria-hidden="true">
              <AvatarFallback>
                {entry.name
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((word) => word[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <Stack xstyle={directoryStyles.tight}>
              <Text xstyle={directoryStyles.name}>{entry.name}</Text>
              <Text xstyle={directoryStyles.meta}>{entry.role}</Text>
            </Stack>
          </HStack>
          <HStack xstyle={directoryStyles.spread}>
            <Text xstyle={directoryStyles.meta}>{entry.department}</Text>
            <MemberAvailability value={entry.availability} />
          </HStack>
        </Stack>
      </CardPanel>
    </Card>
  )
}

export function Member01({
  title = "Team directory",
  entries = memberEntries,
}: MemberDirectoryProps = {}) {
  const [query, setQuery] = useState("")

  const matches = entries.filter(({ name, role, department }) =>
    matchesDirectory(query, name, role, department),
  )

  return (
    <DirectoryFrame
      title={title}
      description="Find teammates by name, role, or department."
    >
      <DirectorySearch
        label="Search members"
        value={query}
        onChange={setQuery}
        count={matches.length}
      />
      {renderDirectoryList({
        entries: matches,
        xstyle: directoryStyles.grid,
        renderEntry: renderMember,
      })}
    </DirectoryFrame>
  )
}
