import { Stack } from "@registry/components/ui/stack"
import { Box } from "@registry/providers/base-ui/components/ui/box"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

const styles = stylex.create({
  preview: { gap: "0.5rem" },
  tools: {
    display: "flex",
    border: 0,
    padding: 0,
    margin: 0,
    justifyContent: "flex-end",
    gap: "0.25rem",
  },
  viewport: {
    position: "relative",
    inlineSize: "100%",
    aspectRatio: "16 / 10",
    maxBlockSize: "48rem",
    marginInline: "auto",
    overflow: "hidden",
    border: `1px solid ${tokens["--card-border"]}`,
    borderRadius: tokens["--radius"],
    backgroundColor: tokens["--background"],
  },
  mobile: {
    maxInlineSize: "24rem",
    aspectRatio: "9 / 16",
    maxBlockSize: "42rem",
  },
  frame: (width: number, scale: number) => ({
    display: "block",
    borderWidth: 0,
    position: "absolute",
    insetBlockStart: 0,
    insetInlineStart: 0,
    inlineSize: `${width}px`,
    blockSize: `${100 / scale}%`,
    transform: `scale(${scale})`,
    transformOrigin: "top left",
  }),
})

export function SidebarGalleryPreview({
  name,
  src,
}: {
  name: string
  src: string
}) {
  const [mobile, setMobile] = useState(false)
  const [width, setWidth] = useState(0)
  const virtualWidth = mobile ? width : Math.max(width, 1024)
  const scale = width && virtualWidth ? width / virtualWidth : 1

  return (
    <Stack xstyle={styles.preview}>
      <Box
        render={<fieldset aria-label={`${name} preview size`} />}
        xstyle={styles.tools}
      >
        <Button
          size="sm"
          variant={mobile ? "ghost" : "secondary"}
          aria-pressed={!mobile}
          onClick={() => setMobile(false)}
        >
          Desktop
        </Button>
        <Button
          size="sm"
          variant={mobile ? "secondary" : "ghost"}
          aria-pressed={mobile}
          onClick={() => setMobile(true)}
        >
          Mobile
        </Button>
      </Box>
      <Box
        ref={observeWidth}
        xstyle={[styles.viewport, mobile && styles.mobile]}
      >
        <iframe
          loading="lazy"
          title={`${name} preview`}
          src={src}
          {...stylex.props(styles.frame(virtualWidth || 1024, scale))}
        />
      </Box>
    </Stack>
  )

  function observeWidth(node: HTMLDivElement | null) {
    if (!node) return

    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(entry.contentRect.width)
    })

    observer.observe(node)

    return () => observer.disconnect()
  }
}
