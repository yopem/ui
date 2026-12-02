import type { MouseEvent } from "react"

const focusKey = "yopem-docs-navigation-focus"

export function isDocsNavigationClick(event: MouseEvent<HTMLAnchorElement>) {
  const link = event.currentTarget

  return (
    !event.defaultPrevented &&
    event.isTrusted &&
    event.button === 0 &&
    !event.altKey &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.shiftKey &&
    (!link.target || link.target === "_self") &&
    !link.hasAttribute("download") &&
    link.origin === location.origin &&
    !link.hash
  )
}

export function rememberDocsNavigationFocus(destination: string) {
  const source = location.href.split("#", 1)[0]

  try {
    sessionStorage.setItem(focusKey, `${Date.now()}\n${source}\n${destination}`)
  } catch {
    return
  }
}

export function takeDocsNavigationFocus() {
  let intent: string | null

  try {
    intent = sessionStorage.getItem(focusKey)

    if (!intent) return false

    sessionStorage.removeItem(focusKey)
  } catch {
    return false
  }

  const [clickedAt, source, destination] = intent.split("\n")
  const navigation = performance.getEntriesByType("navigation")[0]
  const clickAge = Math.abs(performance.timeOrigin - Number(clickedAt))

  return (
    navigation !== undefined &&
    "type" in navigation &&
    navigation.type === "navigate" &&
    clickAge < 10_000 &&
    document.referrer === source &&
    location.href === destination
  )
}
