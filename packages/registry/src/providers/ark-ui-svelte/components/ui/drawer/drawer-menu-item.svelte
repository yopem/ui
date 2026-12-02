<script lang="ts" generics="T extends keyof SvelteHTMLElements = 'button'">
  import type { ComponentProps } from "svelte"
  import type { SvelteHTMLElements } from "svelte/elements"
  import { Ark } from "@ark-ui/svelte/factory"

  type Props = Omit<ComponentProps<typeof Ark<T>>, "as" | "ref"> & {
    as?: T
    ref?: Element | null
  } & { variant?: "default" | "destructive" }

  let {
    as,
    ref = $bindable(null),
    variant = "default",
    ...props
  }: Props = $props()
</script>

<Ark
  as={as ?? ("button" as T)}
  data-slot="drawer-menu-item"
  {...props}
  bind:ref
  data-variant={variant}
  type={as === undefined || as === "button" ? "button" : undefined}
/>
