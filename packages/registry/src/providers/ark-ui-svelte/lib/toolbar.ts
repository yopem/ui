const selector = ':is([data-slot="toolbar-button"], [data-slot="toolbar-link"])'

function controls(toolbar: HTMLElement) {
  return Array.from(toolbar.querySelectorAll<HTMLElement>(selector)).filter(
    (element) => element.closest('[role="toolbar"]') === toolbar,
  )
}

function isEnabled(toolbar: HTMLElement, element: HTMLElement) {
  return (
    !element.matches(":disabled, a:not([href])") &&
    !toolbar.contains(
      element.closest('[aria-disabled="true"], [hidden], [inert]'),
    )
  )
}

export function manageToolbar(toolbar: HTMLDivElement) {
  function sync(focused?: EventTarget | null) {
    const items = controls(toolbar)
    const enabled = items.filter((item) => isEnabled(toolbar, item))

    const active =
      enabled.find((item) => item === focused) ??
      enabled.find((item) => item.tabIndex === 0) ??
      enabled[0]

    for (const item of items) {
      const tabIndex = item === active ? 0 : -1

      if (item.getAttribute("tabindex") !== String(tabIndex))
        item.tabIndex = tabIndex
    }
  }

  function focus(event: FocusEvent) {
    sync(event.target)
  }

  function click(event: MouseEvent) {
    const target = event.target

    const item =
      target instanceof HTMLElement
        ? target.closest<HTMLElement>(selector)
        : null

    if (
      item?.closest('[role="toolbar"]') === toolbar &&
      !isEnabled(toolbar, item)
    ) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  sync()
  const observer = new MutationObserver(() => sync())
  observer.observe(toolbar, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: [
      "aria-disabled",
      "disabled",
      "hidden",
      "href",
      "inert",
      "tabindex",
    ],
  })
  toolbar.addEventListener("focusin", focus)
  toolbar.addEventListener("click", click, true)

  return () => {
    observer.disconnect()
    toolbar.removeEventListener("focusin", focus)
    toolbar.removeEventListener("click", click, true)
  }
}

export function moveToolbarFocus(
  event: KeyboardEvent,
  orientation: "horizontal" | "vertical",
) {
  const { currentTarget, target, key } = event

  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return

  if (
    !(currentTarget instanceof HTMLElement) ||
    !(target instanceof HTMLElement)
  )
    return

  const enabled = controls(currentTarget).filter((element) =>
    isEnabled(currentTarget, element),
  )

  const index = enabled.indexOf(target)

  if (index < 0) return

  const rtl = getComputedStyle(currentTarget).direction === "rtl"

  const previous =
    orientation === "vertical" ? "ArrowUp" : rtl ? "ArrowRight" : "ArrowLeft"

  const next =
    orientation === "vertical" ? "ArrowDown" : rtl ? "ArrowLeft" : "ArrowRight"

  const destination =
    key === "Home"
      ? enabled[0]
      : key === "End"
        ? enabled.at(-1)
        : key === previous
          ? enabled.at(index - 1)
          : key === next
            ? enabled[(index + 1) % enabled.length]
            : undefined

  if (!destination) return
  event.preventDefault()
  destination.focus()
}
