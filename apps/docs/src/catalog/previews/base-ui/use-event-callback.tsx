"use client"

import { VStack } from "@registry/components/ui/vstack"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { useState } from "react"

export function Preview() {
  const [count, setCount] = useState(0)

  const increment = useEventCallback(() => {
    setCount(count + 1)
  })

  return (
    <VStack>
      <Button onClick={increment}>Increment count</Button>
      <Box render={<output />} aria-label="Count">
        Count: {count}
      </Box>
    </VStack>
  )
}
