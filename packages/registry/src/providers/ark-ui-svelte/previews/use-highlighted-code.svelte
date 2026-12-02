<script lang="ts">
  import {
    useHighlightedCode,
    type HighlightedToken,
  } from "@registry/providers/ark-ui-svelte/hooks/use-highlighted-code.svelte.ts"

  const lines: { readonly current: HighlightedToken[][] } = useHighlightedCode(
    () => "const count = 1",
    () => "typescript",
  )
</script>

<pre><code
    >{#each lines.current as line}{#each line as token}<span
          style:color={token.color}>{token.content}</span
        >{/each}{"\n"}{/each}</code
  ></pre>
