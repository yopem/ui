<script lang="ts">
  import { createThemeScript, type ThemeOptions } from "./theme"

  let { nonce, ...options }: ThemeOptions & { nonce?: string } = $props()

  const nonceAttribute = $derived(
    nonce === undefined
      ? ""
      : ` nonce="${nonce.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;")}"`,
  )

  const closeTag = "</" + "script>"

  const markup = $derived(
    `<script data-cfasync="false"${nonceAttribute}>${createThemeScript(options)}${closeTag}`,
  )
</script>

<svelte:head>
  {@html markup}
</svelte:head>
