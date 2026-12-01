import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Wrap } from "@registry/components/ui/wrap"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@registry/providers/base-ui/components/ui/select"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { Await, Link } from "@tanstack/react-router"
import {
  CodeIcon,
  CheckIcon,
  CopyIcon,
  MaximizeIcon,
  MonitorIcon,
  TabletIcon,
  SmartphoneIcon,
  ExternalLinkIcon,
  BookOpenIcon,
} from "lucide-react"
import { useId, useState } from "react"
import { z } from "zod"

import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard"

import type { ComponentProvider } from "./provider"

import { BlockGalleryPreview } from "./block-gallery-preview"
import { CopyableCode } from "./code-block"
import { usePackageManagerCommand } from "./package-manager"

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

  const items = files.map(({ target: value }) => ({
    label: value.split("/").pop() ?? value,
    value,
  }))

  return (
    <Stack xstyle={styles.files}>
      <Select
        items={items}
        value={file.target}
        onValueChange={(value) => {
          if (value !== null) setTarget(value)
        }}
      >
        <SelectTrigger aria-label="Source file">
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {items.map(({ label, value }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>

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
  previewGroup: { gap: `calc(${tokens["--spacing"]} * 2)` },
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

  files: { gap: "0.5rem" },
  label: {
    display: { default: "none", "@media (min-width: 54rem)": "inline" },
  },
  devices: {
    display: "flex",
    alignItems: "center",
    marginInlineStart: "auto",
    gap: "0.125rem",
    flexShrink: 0,
  },
  action: {
    paddingInline: { default: 0, "@media (min-width: 54rem)": "0.75rem" },
    minInlineSize: "2rem",
    flexShrink: 0,
  },
  toolbar: {
    flexWrap: "nowrap",
    overflowX: "auto",
    gap: { default: "0.125rem", "@media (min-width: 54rem)": "0.5rem" },
    alignItems: "center",
    paddingBlockStart: `calc(${tokens["--spacing"]} * 2)`,
    borderBlockStart: `1px solid ${tokens["--border"]}`,
  },
  icon: { inlineSize: "1rem", blockSize: "1rem" },
})

export function blockInstallCommand(name: string, provider: ComponentProvider) {
  return `bunx --bun @yopem-ui/cli init --provider ${provider} &&\nbunx --bun @yopem-ui/cli add ${name}`
}

export function BlockGalleryCode({
  name,
  provider,
  previewUrl,
}: {
  name: string
  provider: ComponentProvider
  previewUrl: string
}) {
  const command = usePackageManagerCommand(blockInstallCommand(name, provider))
  const { copyToClipboard, isCopied, copyError } = useCopyToClipboard()
  const ClipboardIcon = isCopied ? CheckIcon : CopyIcon
  const panelId = useId()
  const [size, setSize] = useState<"Desktop" | "Tablet" | "Mobile">("Desktop")
  const [open, setOpen] = useState(false)
  const ark = provider === "ark-ui"
  const url = `/r/${ark ? "ark-ui/" : ""}${name}.json`

  return (
    <Stack xstyle={styles.previewGroup}>
      <Wrap aria-label="Block actions" xstyle={styles.toolbar}>
        <Button
          size="sm"
          xstyle={styles.action}
          variant="outline"
          aria-label={open ? "Hide block code" : "View block code"}
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          onClick={() => setOpen(!open)}
        >
          <CodeIcon aria-hidden="true" {...stylex.props(styles.icon)} />
          <Box render={<span />} xstyle={styles.label}>
            {open ? "Hide block code" : "View block code"}
          </Box>
        </Button>
        <Button
          size="sm"
          xstyle={styles.action}
          variant="outline"
          aria-label={isCopied ? "Command copied" : "Copy CLI command"}
          onClick={() => void copyToClipboard(command)}
        >
          <ClipboardIcon aria-hidden="true" {...stylex.props(styles.icon)} />
          <Box render={<span />} xstyle={styles.label}>
            {isCopied ? "Command copied" : "Copy CLI command"}
          </Box>
        </Button>

        <Button
          size="sm"
          xstyle={styles.action}
          variant="ghost"
          render={
            <Link
              search={{ provider: ark ? "ark-ui" : undefined }}
              to="/blocks/$name"
              params={{ name }}
              aria-label={`Open ${name} preview`}
            />
          }
        >
          <ExternalLinkIcon aria-hidden="true" {...stylex.props(styles.icon)} />
          <Box render={<span />} xstyle={styles.label}>
            Open preview
          </Box>
        </Button>
        <Button
          size="sm"
          xstyle={styles.action}
          variant="ghost"
          render={
            <Link
              aria-label="Documentation"
              to={ark ? "/components/ark-ui/$name" : "/components/$name"}
              params={{ name }}
            />
          }
        >
          <BookOpenIcon aria-hidden="true" {...stylex.props(styles.icon)} />
          <Box render={<span />} xstyle={styles.label}>
            Documentation
          </Box>
        </Button>
        <Box xstyle={styles.devices}>
          {(
            [
              ["Desktop", MonitorIcon],
              ["Tablet", TabletIcon],
              ["Mobile", SmartphoneIcon],
            ] as const
          ).map(([label, Icon]) => (
            <Button
              key={label}
              size="icon-sm"
              aria-label={label}
              title={label}
              aria-pressed={size === label}
              variant={size === label ? "secondary" : "ghost"}
              onClick={() => setSize(label)}
            >
              <Icon aria-hidden="true" {...stylex.props(styles.icon)} />
            </Button>
          ))}{" "}
          <Button
            size="icon-sm"
            aria-label="Fullscreen"
            title="Fullscreen"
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
                window.location.assign(previewUrl)
              }
            }}
          >
            <MaximizeIcon aria-hidden="true" {...stylex.props(styles.icon)} />
          </Button>
        </Box>
      </Wrap>
      {copyError && <Text role="alert">{copyError}</Text>}
      {open && (
        <Stack id={panelId} xstyle={styles.panel}>
          <Wrap xstyle={styles.panelHeader}>
            <Text xstyle={styles.title}>Block source</Text>
          </Wrap>
          <SourceFiles key={url} url={url} />
        </Stack>
      )}
      <BlockGalleryPreview name={name} src={previewUrl} size={size} />
    </Stack>
  )
}
