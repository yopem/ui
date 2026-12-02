<script module lang="ts">
  import GoogleIcon from "@registry/providers/ark-ui-svelte/components/icons/google-icon.svelte"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import AuthForm from "./auth-form.svelte"

  const styles = {
    page: "yp-block-login-01-page",
    panel: "yp-block-login-01-panel",
  }
</script>

<script lang="ts">
  let {
    signupHref = "#",
    resetHref = "#",
    onSubmit,
    onProvider,
  }: {
    signupHref?: string
    resetHref?: string
    onSubmit?: (data: FormData) => void
    onProvider?: (provider: string) => void
  } = $props()

  const handleGoogleClick = () => onProvider?.("Google")
</script>

<Stack class={styles.page}>
  <Stack class={styles.panel}>
    <Card>
      <CardPanel>
        <Stack>
          <Heading>Login to your account</Heading><Text>
            Enter your account details below.
          </Text><AuthForm mode="login" {resetHref} {onSubmit} /><Button
            data-block-hover={onProvider ? "control" : undefined}
            type="button"
            variant="outline"
            onclick={handleGoogleClick}
          >
            <GoogleIcon />Continue with Google
          </Button><a data-block-hover="link" href={signupHref}>Sign up</a>
        </Stack>
      </CardPanel>
    </Card>
  </Stack>
</Stack>

<style>
  :global(.yp-block-login-01-page) {
    background-color: var(--background);
    display: grid;
    align-items: center;
    justify-items: center;
    padding: calc(var(--spacing) * 6);
    min-block-size: 32rem;
  }

  :global(.yp-block-login-01-panel) {
    inline-size: 100%;
    max-inline-size: 25rem;
  }
</style>
