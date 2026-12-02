<script lang="ts">
  import type { ComponentProps } from "svelte"
  import Button from "@registry/providers/ark-ui-svelte/components/ui/button/button.svelte"
  import { useTheme as getTheme } from "@registry/providers/ark-ui-svelte/theme/theme-context"

  type Props = ComponentProps<typeof Button<"button">>

  let { ref = $bindable(null), ...props }: Props = $props()

  const theme = getTheme()

  const onclick: NonNullable<Props["onclick"]> = (event) => {
    props.onclick?.(event)

    if (!event.defaultPrevented)
      theme.setTheme(theme.resolvedTheme === "dark" ? "light" : "dark")
  }
</script>

<Button
  data-slot="theme-toggle"
  variant="ghost"
  size="icon"
  {...props}
  aria-label={props["aria-label"] ?? "Toggle theme"}
  {onclick}
  bind:ref
>
  <span aria-hidden="true">{theme.resolvedTheme === "dark" ? "☀" : "☾"}</span>
</Button>
