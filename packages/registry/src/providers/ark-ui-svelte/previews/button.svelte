<script lang="ts">
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button"

  let saved = $state(false)
</script>

<Button onclick={() => (saved = true)}>Save changes</Button>
<p role="status">{saved ? "Changes saved" : ""}</p>
