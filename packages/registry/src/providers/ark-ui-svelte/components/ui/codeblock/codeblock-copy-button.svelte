<script lang="ts">
  import type { ComponentProps } from "svelte"
  import Clipboard from "@registry/providers/ark-ui-svelte/components/ui/clipboard/clipboard.svelte"

  let { ref = $bindable(null), ...props }: ComponentProps<typeof Clipboard> =
    $props()
</script>

<Clipboard data-slot="codeblock-copy-button" bind:ref {...props} />
