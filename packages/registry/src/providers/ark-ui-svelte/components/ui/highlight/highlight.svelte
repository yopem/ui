<script lang="ts">
  import type { SvelteHTMLElements } from "svelte/elements"
  import { useHighlight } from "@ark-ui/svelte/highlight"

  type Props = SvelteHTMLElements["span"] & {
    ref?: HTMLElementTagNameMap["span"] | null
  } & {
    text: string
    query: string | string[]
    ignoreCase?: boolean
    matchAll?: boolean
  }

  let {
    children,
    ref = $bindable(null),
    text,
    query,
    ignoreCase = true,
    matchAll = false,
    ...props
  }: Props = $props()

  const highlight = useHighlight(() => ({ text, query, ignoreCase, matchAll }))
</script>

<span data-slot="highlight" {...props} bind:this={ref}>
  {#each highlight() as chunk}
    {#if chunk.match}<mark data-slot="mark">
        {chunk.text}
      </mark>{:else}{chunk.text}{/if}
  {/each}
</span>
