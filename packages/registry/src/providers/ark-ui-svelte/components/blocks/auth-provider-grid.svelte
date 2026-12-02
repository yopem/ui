<script module lang="ts">
  import AppleIcon from "@registry/providers/ark-ui-svelte/components/icons/apple-icon.svelte"
  import FacebookIcon from "@registry/providers/ark-ui-svelte/components/icons/facebook-icon.svelte"
  import GoogleIcon from "@registry/providers/ark-ui-svelte/components/icons/google-icon.svelte"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import AuthProviderButton from "./auth-provider-button.svelte"
  import { styles } from "./auth-extras"
  import "./auth-extras.css"

  const providers = [
    { name: "Apple", Icon: AppleIcon },
    { name: "Google", Icon: GoogleIcon },
    { name: "Facebook", Icon: FacebookIcon },
  ]
</script>

<script lang="ts">
  let {
    onProvider,
  }: {
    onProvider?: (provider: string) => void
  } = $props()
</script>

<Stack class={styles.providers}>
  {#each providers as provider (provider.name)}
    <AuthProviderButton {...provider} {onProvider} />
  {/each}
</Stack>
