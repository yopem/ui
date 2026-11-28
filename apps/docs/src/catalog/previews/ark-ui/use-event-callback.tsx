"use client"

import { VStack } from "@registry/components/ui/vstack"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Box } from "@registry/providers/ark-ui/components/ui/box"
import { Button } from "@registry/providers/ark-ui/components/ui/button"
import { useState } from "react"

export function Preview() {
  const [count, setCount] = useState(0)

  const increment = useEventCallback(() => {
    setCount(count + 1)
  })

  return (
    <VStack>
      <Button onClick={increment}>Increment count</Button>
      <Box asChild aria-label="Count">
        <output>Count: {count}</output>
      </Box>
    </VStack>
  )
}
