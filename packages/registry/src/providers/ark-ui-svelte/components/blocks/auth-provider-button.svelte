<script module lang="ts">
  import AppleIcon from "@registry/providers/ark-ui-svelte/components/icons/apple-icon.svelte"
  import FacebookIcon from "@registry/providers/ark-ui-svelte/components/icons/facebook-icon.svelte"
  import GoogleIcon from "@registry/providers/ark-ui-svelte/components/icons/google-icon.svelte"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"

  const providers = [
    { name: "Apple", Icon: AppleIcon },
    { name: "Google", Icon: GoogleIcon },
    { name: "Facebook", Icon: FacebookIcon },
  ]
</script>

<script lang="ts">
  let {
    name,
    Icon,
    onProvider,
  }: (typeof providers)[number] & { onProvider?: (provider: string) => void } =
    $props()

  const handleClick = () => onProvider?.(name)
</script>

<Button
  data-block-hover={onProvider ? "control" : undefined}
  type="button"
  variant="outline"
  aria-label={`Continue with ${name}`}
  onclick={handleClick}
>
  <Icon />
</Button>
