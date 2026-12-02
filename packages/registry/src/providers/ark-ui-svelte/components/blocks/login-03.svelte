<script module lang="ts">
  import AppleIcon from "@registry/providers/ark-ui-svelte/components/icons/apple-icon.svelte"
  import GoogleIcon from "@registry/providers/ark-ui-svelte/components/icons/google-icon.svelte"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import AuthForm from "./auth-form.svelte"

  const styles = {
    page: "yp-block-login-03-page",
    panel: "yp-block-login-03-panel",
  }
</script>

<script lang="ts">
  let {
    signupHref = "#",
    termsHref = "#",
    privacyHref = "#",
    resetHref = "#",
    onSubmit,
    onProvider,
  }: {
    signupHref?: string
    termsHref?: string
    privacyHref?: string
    resetHref?: string
    onSubmit?: (data: FormData) => void
    onProvider?: (provider: string) => void
  } = $props()

  const handleAppleClick = () => onProvider?.("Apple")

  const handleGoogleClick = () => onProvider?.("Google")
</script>

<Stack class={styles.page}>
  <Stack class={styles.panel}>
    <Text>Acme Inc.</Text><Card>
      <CardPanel>
        <Stack>
          <Heading>Welcome back</Heading><Text>
            Enter your account details below.
          </Text><Button
            data-block-hover={onProvider ? "control" : undefined}
            type="button"
            variant="outline"
            onclick={handleAppleClick}
          >
            <AppleIcon />Continue with Apple
          </Button><Button
            data-block-hover={onProvider ? "control" : undefined}
            type="button"
            variant="outline"
            onclick={handleGoogleClick}
          >
            <GoogleIcon />Continue with Google
          </Button><AuthForm mode="login" {resetHref} {onSubmit} /><a
            data-block-hover="link"
            href={signupHref}
          >
            Sign up
          </a>
        </Stack>
      </CardPanel>
    </Card><Text>
      By continuing, you agree to our{" "}<a
        data-block-hover="link"
        href={termsHref}
      >
        Terms of Service
      </a>{" "}and{" "}<a data-block-hover="link" href={privacyHref}>
        Privacy Policy
      </a>.
    </Text>
  </Stack>
</Stack>

<style>
  :global(.yp-block-login-03-page) {
    background-color: var(--muted);
    display: grid;
    align-items: center;
    justify-items: center;
    padding: calc(var(--spacing) * 6);
    min-block-size: 32rem;
  }

  :global(.yp-block-login-03-panel) {
    inline-size: 100%;
    max-inline-size: 25rem;
  }
</style>
