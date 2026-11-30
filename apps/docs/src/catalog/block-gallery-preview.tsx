import { Box } from "@registry/providers/base-ui/components/ui/box"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useState } from "react"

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
    transform: `scale(${scale})`,
    transformOrigin: "top left",
  }),
})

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

  const virtualWidth =
    size === "Mobile" ? 390 : size === "Tablet" ? 768 : Math.max(width, 1024)

  const scale = width && virtualWidth ? width / virtualWidth : 1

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
        loading="lazy"
        title={`${name} preview`}
        src={src}
        {...stylex.props(styles.frame(virtualWidth || 1024, scale))}
      />
    </Box>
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
