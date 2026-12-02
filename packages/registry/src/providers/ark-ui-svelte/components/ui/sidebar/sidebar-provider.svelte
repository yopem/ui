<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"
  import { onMount } from "svelte"
  import { setSidebar } from "@registry/providers/ark-ui-svelte/lib/sidebar"

  const cookieName = "sidebar_state"

  const cookieMaxAge = 60 * 60 * 24 * 7

  type Props = SvelteHTMLElements["div"] & {
    ref?: HTMLDivElement | null
    open?: boolean
    defaultOpen?: boolean
    onOpenChange?: (open: boolean) => void
  }

  let {
    children,
    ref = $bindable(null),
    open = $bindable(),
    defaultOpen = true,
    onOpenChange,
    ...props
  }: Props = $props()

  let internal = $state<boolean>()

  let mobile = $state(false)

  let mobileOpen = $state(false)

  const id = $props.id()

  const shown = $derived(open ?? internal ?? defaultOpen)

  function toggle() {
    if (mobile) {
      mobileOpen = !mobileOpen

      return
    }

    const next = !shown

    if (open === undefined) internal = next
    else open = next
    document.cookie = `${cookieName}=${next}; Path=/; Max-Age=${cookieMaxAge}`
    onOpenChange?.(next)
  }

  function keydown(event: KeyboardEvent) {
    if (
      event.key.toLowerCase() === "b" &&
      (event.metaKey || event.ctrlKey) &&
      !event.altKey
    ) {
      event.preventDefault()
      toggle()
    }
  }

  setSidebar({
    id,
    open: () => shown,
    mobile: () => mobile,
    mobileOpen: () => mobileOpen,
    visible: () => (mobile ? mobileOpen : shown),
    toggle,
    setMobileOpen: (next) => (mobileOpen = next),
  })

  onMount(() => {
    const stored = document.cookie.split(";").map((cookie) => cookie.trim())

    if (stored.includes(`${cookieName}=true`)) internal = true
    else if (stored.includes(`${cookieName}=false`)) internal = false

    const query = matchMedia("(max-width: 767px)")

    function update() {
      mobile = query.matches

      if (!mobile) mobileOpen = false
    }

    update()
    query.addEventListener("change", update)

    return () => query.removeEventListener("change", update)
  })
</script>

<svelte:window onkeydown={keydown} />
<div data-slot="sidebar-provider" {...props} bind:this={ref}>
  {@render children?.()}
</div>
