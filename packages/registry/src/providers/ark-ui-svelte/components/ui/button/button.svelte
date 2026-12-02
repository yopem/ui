<script lang="ts" generics="T extends keyof SvelteHTMLElements = 'button'">
  import type { ComponentProps } from "svelte"
  import type { SvelteHTMLElements } from "svelte/elements"
  import { Ark } from "@ark-ui/svelte/factory"

  type Props = Omit<ComponentProps<typeof Ark<T>>, "as" | "ref"> & {
    as?: T
    ref?: Element | null
  } & {
    variant?:
      "default" | "secondary" | "outline" | "ghost" | "link" | "destructive"
    size?:
      | "xs"
      | "sm"
      | "default"
      | "lg"
      | "xl"
      | "icon"
      | "icon-xs"
      | "icon-sm"
      | "icon-lg"
      | "icon-xl"
    loading?: boolean
  }

  let {
    as,
    asChild,
    children,
    ref = $bindable(null),
    variant = "default",
    size = "default",
    loading = false,
    ...props
  }: Props = $props()
</script>

<Ark
  as={as ?? ("button" as T)}
  data-slot="button"
  {...props}
  bind:ref
  {asChild}
  type={!asChild && (as === undefined || as === "button")
    ? "type" in props
      ? (props.type ?? "button")
      : "button"
    : undefined}
  data-variant={variant}
  data-size={size}
  aria-busy={loading || undefined}
  data-loading={loading ? "" : undefined}
  disabled={loading || ("disabled" in props && !!props.disabled)}
>
  {#if !asChild}
    {@render children?.()}
    {#if loading}<span data-slot="button-loading-indicator" aria-hidden="true"
      ></span>{/if}
  {/if}
</Ark>
