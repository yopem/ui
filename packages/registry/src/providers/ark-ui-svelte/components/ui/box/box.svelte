<script lang="ts" generics="T extends keyof SvelteHTMLElements = 'div'">
  import type { ComponentProps } from "svelte"
  import type { SvelteHTMLElements } from "svelte/elements"
  import { Ark } from "@ark-ui/svelte/factory"

  type Props = Omit<ComponentProps<typeof Ark<T>>, "as" | "ref"> & {
    as?: T
    ref?: Element | null
  }

  let { as, ref = $bindable(null), ...props }: Props = $props()
</script>

<Ark as={as ?? ("div" as T)} data-slot="box" {...props} bind:ref />
