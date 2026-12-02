<script lang="ts">
  import { clsx } from "clsx"
  import type { FooterLink } from "./footer-shared"
  import "./footer-shared.css"
  import type { ClassValue } from "svelte/elements"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import FooterAnchor from "./footer-anchor.svelte"
  import { footerStyles, styles } from "./footer-shared"

  let {
    label,
    links,
    title,
    inline = false,
    class: xstyle,
    linkClass,
  }: {
    label: string
    links: readonly FooterLink[]
    title?: string
    inline?: boolean
    class?: ClassValue
    linkClass?: ClassValue
  } = $props()
</script>

{#if links.length}<nav aria-label={label}>
    {#if title}<Text class={styles.groupTitle}>{title}</Text>{/if}
    <ul class={clsx(styles.list, inline && styles.inline, xstyle)}>
      {#each links as link (link.href)}
        <li>
          <FooterAnchor {link} class={linkClass} />{#if link.description}<Text
              class={footerStyles.note}
            >
              {link.description}
            </Text>{/if}
        </li>
      {/each}
    </ul>
  </nav>{/if}
