<script lang="ts">
  import { clsx } from "clsx"
  import type { FooterIdentity } from "./footer-shared"
  import "./footer-shared.css"
  import type { ClassValue } from "svelte/elements"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { styles } from "./footer-shared"

  let {
    brand = "Acme Inc.",
    homeHref,
    class: xstyle,
  }: FooterIdentity & { class?: ClassValue } = $props()
</script>

{#if homeHref}<a
    data-block-hover="decoration"
    href={homeHref}
    class={clsx(styles.link, styles.name, xstyle)}
  >
    {brand}
  </a>{:else}<Text class={clsx(styles.name, xstyle)}>{brand}</Text>{/if}
