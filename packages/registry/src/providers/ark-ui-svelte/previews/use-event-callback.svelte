<script lang="ts">
  import { useEventCallback } from "@registry/providers/ark-ui-svelte/hooks/use-event-callback.ts"

  let count = $state(0)

  const increment = useEventCallback(() => () => {
    count += 1
  })
</script>

<button onclick={increment}>Count: {count}</button>
