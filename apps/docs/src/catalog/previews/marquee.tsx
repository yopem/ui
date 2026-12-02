"use client"

import { Marquee } from "@registry/components/ui/marquee"

export function Preview() {
  return (
    <Marquee>
      <a href="/docs/layout">Layout guide</a>
      <a href="/components">Component catalog</a>
      <a href="/docs/getting-started">Installation guide</a>
    </Marquee>
  )
}
