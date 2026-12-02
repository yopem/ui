<script module lang="ts">
  import { Flex } from "@registry/providers/ark-ui-svelte/components/ui/flex/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Ticket as TicketIcon } from "@lucide/svelte"
  import type { HeaderProps } from "./header-navigation"
  import "./header-navigation.css"
  import HeaderAction from "./header-action.svelte"
  import HeaderBrand from "./header-brand.svelte"
  import HeaderFrame from "./header-frame.svelte"
  import HeaderLinks from "./header-links.svelte"
  import HeaderMenuButton from "./header-menu-button.svelte"
  import HeaderNavigation from "./header-navigation.svelte"

  const links = [
    { label: "Lineup", href: "#lineup" },
    { label: "Schedule", href: "#schedule" },
    { label: "Venue", href: "#venue" },
  ]

  const action = { label: "Get tickets", href: "#tickets" }

  const styles = {
    layout: "yp-block-header-09-layout",
    identity: "yp-block-header-09-identity",
    wordmark: "yp-block-header-09-wordmark",
    date: "yp-block-header-09-date",
    schedule: "yp-block-header-09-schedule",
    ticket: "yp-block-header-09-ticket",
  }
</script>

<script lang="ts">
  let {
    brand = "Acme Inc.",
    homeHref,
    links: items = links,
    action: primary = action,
    date = "June 12–14, 2027",
  }: HeaderProps & { date?: string } = $props()
</script>

<HeaderFrame class={styles.layout}>
  <Flex class={styles.identity}>
    <HeaderBrand href={homeHref} class={styles.wordmark}>
      {brand}
    </HeaderBrand>{#if date}<Text class={styles.date}>{date}</Text>{/if}
  </Flex><HeaderMenuButton /><HeaderNavigation class={styles.schedule}>
    <HeaderLinks links={items} />
  </HeaderNavigation>{#if primary}<HeaderAction
      link={primary}
      class={styles.ticket}
    >
      <TicketIcon aria-hidden="true" size={18} />{primary.label}
    </HeaderAction>{/if}
</HeaderFrame>

<style>
  :global(.yp-block-header-09-layout) {
    grid-template-areas: "brand toggle" "nav nav" "action action";
    grid-template-columns: minmax(0, 1fr) auto;
    border-block-start-width: 1px;
    border-block-start-style: solid;
    border-block-start-color: var(--border);
    border-block-end-width: 1px;
    border-block-end-style: solid;
    border-block-end-color: var(--border);
    max-inline-size: 72rem;
  }

  @container header-navigation (min-width: 42rem) {
    :global(.yp-block-header-09-layout) {
      grid-template-areas: "brand nav action";
      grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr) auto;
    }
  }

  :global(.yp-block-header-09-identity) {
    grid-area: brand;
    flex-direction: column;
    align-items: start;
  }

  :global(.yp-block-header-09-wordmark) {
    font-size: clamp(1.125rem, 3cqi, 1.75rem);
    font-weight: 750;
  }

  :global(.yp-block-header-09-date) {
    color: var(--muted-foreground);
    font-size: 0.8125rem;
    overflow-wrap: anywhere;
    padding-inline: calc(var(--spacing) * 2);
  }

  :global(.yp-block-header-09-schedule) {
    border-inline-start-width: 0;
    border-inline-start-style: dashed;
    border-inline-start-color: var(--border);
    padding-inline-start: 0;
  }

  @container header-navigation (min-width: 42rem) {
    :global(.yp-block-header-09-schedule) {
      border-inline-start-width: 1px;
      padding-inline-start: calc(var(--spacing) * 2);
    }
  }

  :global(.yp-block-header-09-ticket) {
    justify-self: stretch;
    justify-content: center;
    gap: calc(var(--spacing) * 2);
    padding-block: calc(var(--spacing) * 2);
  }
</style>
