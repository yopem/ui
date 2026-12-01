"use client"

import { Flex } from "@registry/components/ui/flex"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { useState } from "react"

import type { ProjectDirectoryProps, ProjectEntry } from "./project-shared"

import {
  DirectoryFrame,
  DirectorySearch,
  directoryStyles,
  matchesDirectory,
  renderDirectoryList,
} from "./member-directory-shared"
import { ProjectName, ProjectStatus, projectEntries } from "./project-shared"

function renderProject(entry: ProjectEntry) {
  return (
    <Card>
      <CardPanel>
        <Stack>
          <Stack xstyle={directoryStyles.tight}>
            <Text xstyle={directoryStyles.name}>
              <ProjectName entry={entry} />
            </Text>
            <Text xstyle={directoryStyles.meta}>{entry.summary}</Text>
          </Stack>
          <Flex xstyle={directoryStyles.spread}>
            <Text xstyle={directoryStyles.meta}>{entry.lead}</Text>
            <ProjectStatus value={entry.status} />
          </Flex>
        </Stack>
      </CardPanel>
    </Card>
  )
}

export function Project01({
  title = "Project directory",
  entries = projectEntries,
}: ProjectDirectoryProps = {}) {
  const [query, setQuery] = useState("")

  const matches = entries.filter(({ name, lead, summary }) =>
    matchesDirectory(query, name, lead, summary),
  )

  return (
    <DirectoryFrame
      title={title}
      description="Find projects by name, lead, or subject."
    >
      <DirectorySearch
        label="Search projects"
        value={query}
        onChange={setQuery}
        count={matches.length}
      />
      {renderDirectoryList({
        entries: matches,
        xstyle: directoryStyles.grid,
        renderEntry: renderProject,
      })}
    </DirectoryFrame>
  )
}
