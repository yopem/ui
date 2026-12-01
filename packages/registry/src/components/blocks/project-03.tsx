"use client"

import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

import type { ProjectDirectoryProps, ProjectEntry } from "./project-shared"

import {
  DirectoryDate,
  DirectoryEmpty,
  DirectoryFrame,
  DirectoryList,
  directoryStyles,
} from "./member-directory-shared"
import { ProjectName, projectEntries } from "./project-shared"

const styles = stylex.create({
  event: {
    gap: `calc(${tokens["--spacing"]} * 2)`,
    gridTemplateColumns: {
      default: "minmax(0, 1fr)",
      "@media (min-width: 480px)": "8rem minmax(0, 1fr)",
    },
  },
})

function renderProject(entry: ProjectEntry) {
  return (
    <Grid xstyle={styles.event}>
      <Text xstyle={directoryStyles.meta}>
        <DirectoryDate value={entry.dueDate} />
      </Text>
      <Stack xstyle={directoryStyles.tight}>
        <Text xstyle={directoryStyles.name}>
          <ProjectName entry={entry} />
        </Text>
        <Text xstyle={directoryStyles.meta}>Lead: {entry.lead}</Text>
      </Stack>
    </Grid>
  )
}

export function Project03({
  title = "Project deadlines",
  entries = projectEntries,
}: ProjectDirectoryProps = {}) {
  const upcoming = entries
    .filter((entry) => entry.status !== "Complete")
    .sort((first, second) => first.dueDate.localeCompare(second.dueDate))

  return (
    <DirectoryFrame
      title={title}
      description="Review due dates for projects that are not complete."
    >
      {upcoming.length ? (
        <DirectoryList
          entries={upcoming}
          itemXstyle={directoryStyles.row}
          renderEntry={renderProject}
        />
      ) : (
        <DirectoryEmpty>No open project deadlines.</DirectoryEmpty>
      )}
    </DirectoryFrame>
  )
}
