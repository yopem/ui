"use client"

import { Grid } from "@registry/components/ui/grid"
import { Text } from "@registry/components/ui/text"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"

import type { ProjectDirectoryProps, ProjectEntry } from "./project-shared"

import {
  DirectoryEmpty,
  DirectoryFrame,
  DirectoryGroup,
  directoryStyles,
  renderDirectoryList,
} from "./member-directory-shared"
import { ProjectName, projectEntries, projectStatuses } from "./project-shared"

function renderProject(entry: ProjectEntry) {
  return (
    <>
      <Text xstyle={directoryStyles.name}>
        <ProjectName entry={entry} />
      </Text>
      <Text xstyle={directoryStyles.meta}>Lead: {entry.lead}</Text>
    </>
  )
}

export function Project02({
  title = "Projects by stage",
  entries = projectEntries,
}: ProjectDirectoryProps = {}) {
  return (
    <DirectoryFrame
      title={title}
      description="See which projects are planned, in progress, or complete."
    >
      {entries.length ? (
        <Grid xstyle={directoryStyles.grid}>
          {projectStatuses.map((status) => {
            const projects = entries.filter(
              (project) => project.status === status,
            )

            return (
              <Card key={status}>
                <CardPanel>
                  <DirectoryGroup name={status}>
                    {projects.length ? (
                      renderDirectoryList({
                        entries: projects,
                        itemXstyle: directoryStyles.row,
                        renderEntry: renderProject,
                      })
                    ) : (
                      <DirectoryEmpty>
                        No projects in this stage.
                      </DirectoryEmpty>
                    )}
                  </DirectoryGroup>
                </CardPanel>
              </Card>
            )
          })}
        </Grid>
      ) : (
        <DirectoryEmpty>No projects.</DirectoryEmpty>
      )}
    </DirectoryFrame>
  )
}
