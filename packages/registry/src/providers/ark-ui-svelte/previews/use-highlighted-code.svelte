<script lang="ts">
  import { useHighlightedCode } from "@registry/providers/ark-ui-svelte/hooks/use-highlighted-code.svelte.ts"
  const lines = useHighlightedCode(() => "const count = 1", () => "typescript")
</script>

<pre>{#each lines.current as line}{#each line as token}<span style:color={token.color}>{token.content}</span>{/each}{"\n"}{/each}</pre>
