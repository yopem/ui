<script lang="ts">
  import {
    Codeblock,
    CodeblockContent,
    CodeblockCopyButton,
    CodeblockHeader,
  } from "@registry/providers/ark-ui-svelte/components/ui/codeblock"

  const source = 'const status = "ready"'

  let copied = $state(false)
</script>

<Codeblock>
  <CodeblockHeader>
    <CodeblockCopyButton
      value={source}
      label="Copy code"
      onStatusChange={(status) => (copied = status.copied)}
    >
      Copy code
    </CodeblockCopyButton>
    <p role="status">{copied ? "Code copied" : ""}</p>
  </CodeblockHeader>
  <CodeblockContent>{source}</CodeblockContent>
</Codeblock>
