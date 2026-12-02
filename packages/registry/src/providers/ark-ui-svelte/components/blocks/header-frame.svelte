<script lang="ts">
  import { clsx } from "clsx"
  import type { Snippet } from "svelte"
  import type { ClassValue } from "svelte/elements"
  import { Grid } from "@registry/providers/ark-ui-svelte/components/ui/grid/index"
  import { setHeaderDisclosure } from "./header-disclosure"
  import { styles } from "./header-navigation"
  import "./header-navigation.css"

  let {
    children,
    class: xstyle,
    surfaceClass,
  }: {
    children: Snippet | string
    class?: ClassValue
    surfaceClass?: ClassValue
  } = $props()

  const id = $props.id()

  let open = $state(false)

  let trigger: HTMLButtonElement | null = null

  function close() {
    if (!open || !trigger?.getClientRects().length) return false
    open = false
    trigger.focus()

    return true
  }

  setHeaderDisclosure({
    id,
    get open() {
      return open
    },
    toggle() {
      open = !open
    },
    setTrigger(element) {
      trigger = element
    },
    handleKeyDown(event) {
      if (event.key === "Escape" && !event.defaultPrevented && close()) {
        event.preventDefault()
        event.stopPropagation()
      }
    },
    handleLinkClick(event) {
      if (
        !event.defaultPrevented &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !event.shiftKey
      )
        close()
    },
  })
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

<header class={clsx(styles.frame, surfaceClass)}>
  <Grid class={clsx(styles.grid, xstyle)}>{@render showContent(children)}</Grid>
</header>
