const BREAKPOINTS = {
  "2xl": 1536,
  "3xl": 1600,
  "4xl": 2000,
  lg: 1024,
  md: 800,
  sm: 640,
  xl: 1280,
} as const

type Breakpoint = keyof typeof BREAKPOINTS

type BreakpointQuery =
  | Breakpoint
  | `max-${Breakpoint}`
  | `${Breakpoint}:max-${Breakpoint}`

function isBreakpoint(value: string | number): value is Breakpoint {
  return Object.hasOwn(BREAKPOINTS, value)
}

function resolveMin(value: Breakpoint | number): string {
  const px = isBreakpoint(value) ? BREAKPOINTS[value] : value

  return `(min-width: ${px}px)`
}

function resolveMax(value: Breakpoint | number): string {
  const px = isBreakpoint(value) ? BREAKPOINTS[value] : value

  return `(max-width: ${px - 1}px)`
}

function isMediaQueryOptions(query: Query): query is MediaQueryInput {
  return Object(query) === query
}

function parseQuery(query: Query): string {
  if (isMediaQueryOptions(query)) {
    const parts: string[] = []

    if (query.min != null) parts.push(resolveMin(query.min))

    if (query.max != null) parts.push(resolveMax(query.max))

    if (query.pointer === "coarse") parts.push("(pointer: coarse)")

    if (query.pointer === "fine") parts.push("(pointer: fine)")

    if (parts.length === 0) return "(min-width: 0px)"

    return parts.join(" and ")
  }

  if (query.startsWith("(")) return query

  const parts: string[] = []

  for (const segment of query.split(":")) {
    if (segment.startsWith("max-")) {
      const bp = segment.slice(4)

      if (isBreakpoint(bp)) parts.push(resolveMax(bp))
    } else if (isBreakpoint(segment)) {
      parts.push(resolveMin(segment))
    }
  }

  return parts.length > 0 ? parts.join(" and ") : query
}

export interface MediaQueryInput {
  min?: Breakpoint | number
  max?: Breakpoint | number
  /** Use "coarse" for touch input. Use "fine" for a mouse or trackpad. */
  pointer?: "coarse" | "fine"
}

type Query = BreakpointQuery | MediaQueryInput | (string & {})

export function useMediaQuery(query: Query | (() => Query)) {
  let current = $state(false)

  $effect(() => {
    const media = window.matchMedia(
      parseQuery(query instanceof Function ? query() : query),
    )

    function update() {
      current = media.matches
    }

    update()
    media.addEventListener("change", update)

    return () => media.removeEventListener("change", update)
  })

  return {
    get current() {
      return current
    },
  }
}
