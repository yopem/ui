"use client"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"

import type { ProjectDirectoryProps, ProjectEntry } from "./project-shared"

import {
  DirectoryDisclosure,
  DirectoryEmpty,
  DirectoryFrame,
  DirectoryGroup,
  DirectoryLink,
  DirectoryList,
  directoryStyles,
  groupDirectory,
} from "./member-directory-shared"
import { projectEntries } from "./project-shared"

function renderProject(entry: ProjectEntry) {
  return (
    <DirectoryDisclosure name={entry.name}>
      <Text>{entry.summary}</Text>
      <Text xstyle={directoryStyles.meta}>Milestone: {entry.milestone}</Text>
      {entry.href && (
        <Text>
          <DirectoryLink href={entry.href}>Open {entry.name}</DirectoryLink>
        </Text>
      )}
    </DirectoryDisclosure>
  )
}

export function Project05({
  title = "Projects by lead",
  entries = projectEntries,
}: ProjectDirectoryProps = {}) {
  const leads = groupDirectory(entries, (entry) => entry.lead)

  return (
    <DirectoryFrame
      title={title}
      description="Open a project to read its brief and milestone."
    >
      {leads.length ? (
        <Stack>
          {leads.map(([lead, projects]) => (
            <DirectoryGroup key={lead} name={lead}>
              <DirectoryList
                entries={projects}
                itemXstyle={directoryStyles.row}
                renderEntry={renderProject}
              />
            </DirectoryGroup>
          ))}
        </Stack>
      ) : (
        <DirectoryEmpty>No projects.</DirectoryEmpty>
      )}
    </DirectoryFrame>
  )
}
