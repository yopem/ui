<script lang="ts">
  import type { Snippet } from "svelte"
  import { directoryStyles } from "./member-directory-shared"
  import "./member-directory-shared.css"

  let { children }: { children: Snippet } = $props()
</script>

<output class={directoryStyles.meta}>{@render children()}</output>
