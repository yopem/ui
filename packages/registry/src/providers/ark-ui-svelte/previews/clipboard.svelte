<script lang="ts">
  import { Clipboard } from "@registry/providers/ark-ui-svelte/components/ui/clipboard"

  let copied = $state(false)
</script>

<Clipboard
  value="ORD-2034"
  label="Copy order number"
  onStatusChange={(status) => (copied = status.copied)}
>
  Copy order number
</Clipboard>
<p role="status">{copied ? "Order number copied" : ""}</p>
