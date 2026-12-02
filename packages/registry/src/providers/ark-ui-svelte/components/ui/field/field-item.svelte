<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Field } from "@ark-ui/svelte/field"

  type Props = ComponentProps<typeof Field.Item>

  let { ...props }: Props = $props()
</script>

<Field.Item {...props} />
