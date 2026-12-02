<script lang="ts">
  import type { ComponentProps } from "svelte"
  import { Combobox } from "@ark-ui/svelte/combobox"

  type Props = ComponentProps<typeof Combobox.Context>

  let { ...props }: Props = $props()
</script>

<Combobox.Context {...props} />
