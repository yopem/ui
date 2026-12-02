<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import AuthForm from "./auth-form.svelte"

  const styles = {
    page: "yp-block-signup-03-page",
    panel: "yp-block-signup-03-panel",
  }
</script>

<script lang="ts">
  let {
    loginHref = "#",
    termsHref = "#",
    privacyHref = "#",
    onSubmit,
  }: {
    loginHref?: string
    termsHref?: string
    privacyHref?: string
    onSubmit?: (data: FormData) => void
  } = $props()
</script>

<Stack class={styles.page}>
  <Stack class={styles.panel}>
    <Text>Acme Inc.</Text><Card>
      <CardPanel>
        <Stack>
          <Heading>Create your account</Heading><Text>
            Enter your account details below.
          </Text><AuthForm mode="signup" {onSubmit} /><a
            data-block-hover="link"
            href={loginHref}
          >
            Sign in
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
  :global(.yp-block-signup-03-page) {
    background-color: var(--muted);
    display: grid;
    align-items: center;
    justify-items: center;
    padding: calc(var(--spacing) * 6);
    min-block-size: 32rem;
  }

  :global(.yp-block-signup-03-panel) {
    inline-size: 100%;
    max-inline-size: 25rem;
  }
</style>
