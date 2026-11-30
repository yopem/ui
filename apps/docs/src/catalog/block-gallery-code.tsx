import { NativeSelect } from "@registry/components/ui/native-select"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Wrap } from "@registry/components/ui/wrap"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { Await, Link } from "@tanstack/react-router"
import {
  CodeIcon,
  MaximizeIcon,
  ExternalLinkIcon,
  BookOpenIcon,
} from "lucide-react"
import { useId, useState } from "react"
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

function FileViewer({ files }: { files: z.infer<typeof blockFiles>["files"] }) {
  const [target, setTarget] = useState(files[0]?.target)
  const file = files.find((entry) => entry.target === target)

  if (!file) return <Text role="alert">No source files available.</Text>

  return (
    <Stack xstyle={styles.files}>
      <NativeSelect
        aria-label="Source file"
        value={file.target}
        onChange={(event) => setTarget(event.currentTarget.value)}
      >
        {files.map((entry) => (
          <option key={entry.target} value={entry.target}>
            {entry.target.split("/").pop()}
          </option>
        ))}
      </NativeSelect>
      <CopyableCode
        title={file.target}
        header={file.target}
        code={file.content}
        language="tsx"
        compact
      />
    </Stack>
  )
}

function SourceFiles({ url }: { url: string }) {
  const [files] = useState(() => loadFiles(url))

  return (
    <Await promise={files} fallback={<output>Loading block code…</output>}>
      {(result) =>
        result ? (
          <FileViewer files={result} />
        ) : (
          <Text role="alert">
            Could not load block code. Close and reopen to retry.
          </Text>
        )
      }
    </Await>
  )
}

const styles = stylex.create({
  panel: {
    gap: "0.75rem",
    padding: "0.75rem",
    backgroundColor: tokens["--muted"],
    border: `1px solid ${tokens["--card-border"]}`,
    borderRadius: tokens["--radius"],
  },
  panelHeader: {
    alignItems: "center",
    justifyContent: "space-between",
    gap: "0.5rem",
  },
  title: { fontSize: "0.875rem", fontWeight: 600 },
  switcher: { gap: "0.25rem" },
  files: { gap: "0.5rem" },
  toolbar: {
    gap: "0.5rem",
    alignItems: "center",
    paddingBlock: "0.5rem",
    borderBlockStart: `1px solid ${tokens["--border"]}`,
  },
  icon: { inlineSize: "1rem", blockSize: "1rem" },
})

export function BlockGalleryCode({ name }: { name: string }) {
  const panelId = useId()
  const [open, setOpen] = useState(false)
  const [ark, setArk] = useState(false)
  const url = `/r/${ark ? "ark-ui/" : ""}${name}.json`

  return (
    <Stack>
      <Wrap aria-label="Block actions" xstyle={styles.toolbar}>
        <Button
          size="sm"
          variant="outline"
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          onClick={() => setOpen(!open)}
        >
          <CodeIcon aria-hidden="true" {...stylex.props(styles.icon)} />
          {open ? "Hide block code" : "View block code"}
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={async (event) => {
            const frame = event.currentTarget
              .closest("section")
              ?.querySelector("iframe")

            try {
              if (!frame?.requestFullscreen)
                throw new Error("Fullscreen unavailable")
              await frame.requestFullscreen()
            } catch {
              window.location.assign(`/blocks/${name}`)
            }
          }}
        >
          <MaximizeIcon aria-hidden="true" {...stylex.props(styles.icon)} />
          Fullscreen
        </Button>
        <Button
          size="sm"
          variant="ghost"
          render={
            <Link
              to="/blocks/$name"
              params={{ name }}
              aria-label={`Open ${name} preview`}
            />
          }
        >
          <ExternalLinkIcon aria-hidden="true" {...stylex.props(styles.icon)} />
          Open preview
        </Button>
        <Button
          size="sm"
          variant="ghost"
          render={<Link to="/components/$name" params={{ name }} />}
        >
          <BookOpenIcon aria-hidden="true" {...stylex.props(styles.icon)} />
          Base UI docs
        </Button>
        <Button
          size="sm"
          variant="ghost"
          render={<Link to="/components/ark-ui/$name" params={{ name }} />}
        >
          Ark UI docs
        </Button>
      </Wrap>
      {open && (
        <Stack id={panelId} xstyle={styles.panel}>
          <Wrap xstyle={styles.panelHeader}>
            <Text xstyle={styles.title}>Block source</Text>
            <Wrap xstyle={styles.switcher}>
              <Button
                size="sm"
                variant={!ark ? "secondary" : "ghost"}
                aria-pressed={!ark}
                onClick={() => setArk(false)}
              >
                Base UI
              </Button>
              <Button
                size="sm"
                variant={ark ? "secondary" : "ghost"}
                aria-pressed={ark}
                onClick={() => setArk(true)}
              >
                Ark UI
              </Button>
            </Wrap>
          </Wrap>
          <SourceFiles key={url} url={url} />
        </Stack>
      )}
    </Stack>
  )
}
