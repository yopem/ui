"use client"

import { Box } from "@registry/ark/components/ui/box"
import {
  Message,
  MessageContent,
  MessageFooter,
} from "@registry/components/ui/message"
import { Spinner } from "@registry/components/ui/spinner"

import { MessageDemo } from "./message-demo-parts"

export function Preview() {
  return (
    <MessageDemo>
      <Message>
        <MessageContent>
          <MessageFooter>
            <Spinner aria-label="Checking the logs" size={16} />
            <Box asChild>
              <span aria-hidden="true">Checking the logs…</span>
            </Box>
          </MessageFooter>
        </MessageContent>
      </Message>
    </MessageDemo>
  )
}
