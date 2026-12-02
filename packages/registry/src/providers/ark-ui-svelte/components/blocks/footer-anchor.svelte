<script lang="ts">
  import { clsx } from "clsx"
  import type { FooterLink } from "./footer-shared"
  import "./footer-shared.css"
  import type { ClassValue } from "svelte/elements"
  import { styles } from "./footer-shared"

  let {
    link,
    class: xstyle,
  }: {
    link: FooterLink
    class?: ClassValue
  } = $props()
</script>

<a
  data-block-hover="decoration"
  href={link.href}
  class={clsx(styles.link, xstyle)}
>
  {link.label}
</a>
