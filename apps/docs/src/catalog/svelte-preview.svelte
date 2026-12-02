<script lang="ts">
  import type { Component } from "svelte"

  let { name }: { name: string } = $props()

  const previews = import.meta.glob<Component>(
    "../../../../packages/registry/src/providers/ark-ui-svelte/previews/*.svelte",
    { import: "default" },
  )

  const curated = import.meta.glob<Component>("./previews/ark-ui-svelte/*.svelte", {
    import: "default",
  })

  const preview = $derived(
    curated[`./previews/ark-ui-svelte/${name}.svelte`] ??
      previews[`../../../../packages/registry/src/providers/ark-ui-svelte/previews/${name}.svelte`],
  )
</script>

{#if preview}
  {#await preview()}
    <p role="status">Loading preview…</p>
  {:then Preview}
    <div data-svelte-preview><Preview /></div>
  {:catch}
    <p role="status">Cannot load the preview.</p>
  {/await}
{:else}
  <p role="status">Cannot load the preview.</p>
{/if}
