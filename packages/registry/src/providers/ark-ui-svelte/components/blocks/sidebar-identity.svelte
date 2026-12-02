<script lang="ts">
  import type { Snippet } from "svelte"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { styles } from "./sidebar-workspace"
  import "./sidebar-workspace.css"

  let {
    icon,
    name,
    detail,
  }: {
    icon: Snippet | string
    name: string
    detail: Snippet | string
  } = $props()
</script>

{#snippet showContent(content: Snippet | string | undefined | null)}
  {#if typeof content === "function"}{@render content()}{:else}{content ??
      ""}{/if}
{/snippet}

<Stack class={styles.identity}>
  <Stack aria-hidden="true" class={styles.badge}>
    {@render showContent(icon)}
  </Stack><Stack class={styles.identityText}>
    <Text class={styles.brandName}>{name}</Text><Text
      as="div"
      class={styles.brandDetail}
    >
      {@render showContent(detail)}
    </Text>
  </Stack>
</Stack>
