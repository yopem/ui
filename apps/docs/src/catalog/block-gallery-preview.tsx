import { Box } from "@registry/providers/base-ui/components/ui/box"
import { tokens } from "@registry/styles/tokens.stylex"
import { useTheme } from "@registry/theme/theme-provider"
import * as stylex from "@stylexjs/stylex"
import { useLayoutEffect, useRef, useState } from "react"

const styles = stylex.create({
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
  tablet: { maxInlineSize: "768px", aspectRatio: "4 / 3" },
  mobile: {
    maxInlineSize: "390px",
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
    transform: { default: `scale(${scale})`, ":fullscreen": "none" },
    transformOrigin: "top left",
  }),
})

function createWidthObserver(setWidth: (width: number) => void) {
  let widthObserver: ResizeObserver | undefined

  return function observeWidth(node: HTMLDivElement | null) {
    widthObserver?.disconnect()
    widthObserver = undefined

    if (!node) return

    widthObserver = new ResizeObserver(([entry]) => {
      if (entry) setWidth(entry.contentRect.width)
    })
    widthObserver.observe(node)
  }
}

export function BlockGalleryPreview({
  name,
  src,
  size,
}: {
  name: string
  size: "Desktop" | "Tablet" | "Mobile"
  src: string
}) {
  const [width, setWidth] = useState(0)

  const [observeWidth] = useState(() => createWidthObserver(setWidth))
  const frameRef = useRef<HTMLIFrameElement>(null)
  const { resolvedTheme } = useTheme()

  useLayoutEffect(() => {
    function sendTheme() {
      frameRef.current?.contentWindow?.postMessage(
        `yopem-preview-theme:${resolvedTheme}`,
        "*",
      )
    }

    function onPreviewReady(event: MessageEvent) {
      if (
        event.origin === "null" &&
        event.source === frameRef.current?.contentWindow &&
        event.data === "yopem-preview-ready"
      )
        sendTheme()
    }

    window.addEventListener("message", onPreviewReady)
    sendTheme()

    return () => window.removeEventListener("message", onPreviewReady)
  }, [resolvedTheme])

  const virtualWidth =
    size === "Mobile" ? 390 : size === "Tablet" ? 768 : Math.max(width, 1024)

  const scale = width ? width / virtualWidth : 1

  return (
    <Box
      ref={observeWidth}
      xstyle={[
        styles.viewport,
        size === "Mobile" && styles.mobile,
        size === "Tablet" && styles.tablet,
      ]}
    >
      <iframe
        ref={frameRef}
        loading="lazy"
        title={`${name} preview`}
        src={src}
        sandbox="allow-scripts allow-forms"
        {...stylex.props(styles.frame(virtualWidth, scale))}
      />
    </Box>
  )
}
