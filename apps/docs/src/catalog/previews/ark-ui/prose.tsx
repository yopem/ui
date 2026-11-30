"use client"

import { Prose } from "@registry/components/ui/prose"
import { Text } from "@registry/components/ui/text"
import { Heading } from "@registry/providers/ark-ui/components/ui/heading"

export function Preview({ embedded = false }: { embedded?: boolean }) {
  return (
    <Prose>
      {embedded ? (
        <Heading asChild>
          <h4>Before your field visit</h4>
        </Heading>
      ) : (
        <Heading>Before your field visit</Heading>
      )}
      <Text>
        Check the weather. Collect your kit. Tell the station which trail you
        will use.
      </Text>
    </Prose>
  )
}
