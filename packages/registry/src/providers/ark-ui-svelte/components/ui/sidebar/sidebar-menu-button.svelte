<script lang="ts" generics="T extends keyof SvelteHTMLElements = 'button'">
  import type { ComponentProps } from "svelte"
  import type { SvelteHTMLElements } from "svelte/elements"
  import { Ark } from "@ark-ui/svelte/factory"

  type Props = Omit<
    ComponentProps<typeof Ark<T>>,
    "as" | "ref" | "aria-current"
  > & { as?: T; ref?: Element | null } & {
    active?: boolean
    "aria-current"?:
      | boolean
      | "page"
      | "step"
      | "location"
      | "date"
      | "time"
      | "true"
      | "false"
  }

  let {
    as,
    ref = $bindable(null),
    active = false,
    "aria-current": ariaCurrent,
    ...props
  }: Props = $props()
</script>

<Ark
  as={as ?? ("button" as T)}
  data-slot="sidebar-menu-button"
  {...props}
  bind:ref
  data-active={active}
  aria-current={ariaCurrent ?? (active ? "page" : undefined)}
  type={as === undefined || as === "button" ? "button" : undefined}
/>
