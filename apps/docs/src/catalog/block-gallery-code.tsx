import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Wrap } from "@registry/components/ui/wrap"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Await } from "@tanstack/react-router"
import { useState } from "react"
import { z } from "zod"

import { CopyableCode } from "./code-block"

const blockFiles = z.object({
  files: z.array(z.object({ target: z.string(), content: z.string() })),
})

async function loadFiles(url: string) {
  try {
    const response = await fetch(url)

    if (!response.ok) return null

    return blockFiles.parse(await response.json()).files
  } catch {
    return null
  }
}

function SourceFiles({ url }: { url: string }) {
  const [files] = useState(() => loadFiles(url))

  return (
    <Await promise={files} fallback={<output>Loading block code…</output>}>
      {(result) =>
        result ? (
          result.map((file) => (
            <CopyableCode
              key={file.target}
              title={file.target}
              header={file.target}
              code={file.content}
              language="tsx"
              preview
            />
          ))
        ) : (
          <Text role="alert">
            Could not load block code. Close and reopen to retry.
          </Text>
        )
      }
    </Await>
  )
}

export function BlockGalleryCode({ name }: { name: string }) {
  const [open, setOpen] = useState(false)
  const [ark, setArk] = useState(false)
  const url = `/r/${ark ? "ark-ui/" : ""}${name}.json`

  return (
    <Stack>
      <CopyableCode
        code={`bunx --bun @yopem-ui/cli add ${name}`}
        title="install command"
        language="sh"
      />
      <details onToggle={(event) => setOpen(event.currentTarget.open)}>
        <summary>View block code</summary>
        {open && (
          <Stack>
            <Wrap>
              <Button aria-pressed={!ark} onClick={() => setArk(false)}>
                Base UI
              </Button>
              <Button aria-pressed={ark} onClick={() => setArk(true)}>
                Ark UI
              </Button>
            </Wrap>
            <SourceFiles key={url} url={url} />
          </Stack>
        )}
      </details>
    </Stack>
  )
}
