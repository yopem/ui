"use client"

import { Grid } from "@registry/components/ui/grid"
import { Text } from "@registry/components/ui/text"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"

import type { MemberDirectoryProps, MemberEntry } from "./member-shared"

import {
  DirectoryEmpty,
  DirectoryFrame,
  DirectoryGroup,
  DirectoryList,
  directoryStyles,
  groupDirectory,
} from "./member-directory-shared"
import { MemberContact, memberEntries } from "./member-shared"

function renderMember(entry: MemberEntry) {
  return (
    <>
      <Text xstyle={directoryStyles.name}>{entry.name}</Text>
      <Text xstyle={directoryStyles.meta}>{entry.role}</Text>
      <MemberContact entry={entry} />
    </>
  )
}

export function Member02({
  title = "Teams by department",
  entries = memberEntries,
}: MemberDirectoryProps = {}) {
  const departments = groupDirectory(entries, (entry) => entry.department)

  return (
    <DirectoryFrame
      title={title}
      description="Find who to contact in each department."
    >
      {departments.length ? (
        <Grid xstyle={directoryStyles.grid}>
          {departments.map(([department, members]) => (
            <Card key={department}>
              <CardPanel>
                <DirectoryGroup name={department}>
                  <DirectoryList
                    entries={members}
                    itemXstyle={directoryStyles.row}
                    renderEntry={renderMember}
                  />
                </DirectoryGroup>
              </CardPanel>
            </Card>
          ))}
        </Grid>
      ) : (
        <DirectoryEmpty>No members.</DirectoryEmpty>
      )}
    </DirectoryFrame>
  )
}
