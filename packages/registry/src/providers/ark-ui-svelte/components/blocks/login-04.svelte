<script module lang="ts">
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Card, CardPanel } from "@registry/providers/ark-ui-svelte/components/ui/card/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import AuthLegal from "./auth-legal.svelte"
  import AuthProviderGrid from "./auth-provider-grid.svelte"
  import AuthForm from "./auth-form.svelte"

  const styles = {
    page: "yp-block-login-04-page",
    card: "yp-block-login-04-card",
    panel: "yp-block-login-04-panel",
    form: "yp-block-login-04-form",
    split: "yp-block-login-04-split",
    cover: "yp-block-login-04-cover",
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
</script>

<Stack class={styles.page}>
  <Card class={styles.card}>
    <CardPanel class={styles.panel}>
      <Stack class={styles.split}>
        <Stack class={styles.form}>
          <Heading>Welcome back</Heading><Text>
            Enter your account details below.
          </Text><AuthForm
            mode="login"
            {resetHref}
            {onSubmit}
          /><AuthProviderGrid {onProvider} /><a
            data-block-hover="link"
            href={signupHref}
          >
            Sign up
          </a>
        </Stack><Stack aria-hidden="true" class={styles.cover} />
      </Stack>
    </CardPanel>
  </Card><AuthLegal {termsHref} {privacyHref} />
</Stack>

<style>
  :global(.yp-block-login-04-page) {
    background-color: var(--muted);
    display: grid;
    align-content: center;
    align-items: center;
    justify-items: center;
    padding: calc(var(--spacing) * 6);
    min-block-size: 32rem;
  }

  :global(.yp-block-login-04-card) {
    inline-size: 100%;
    max-inline-size: 56rem;
    overflow: hidden;
  }

  :global(.yp-block-login-04-panel) {
    padding: 0;
  }

  :global(.yp-block-login-04-form) {
    padding: 1.25rem;
  }

  @media (min-width: 48rem) {
    :global(.yp-block-login-04-form) {
      padding: 2rem;
    }
  }

  :global(.yp-block-login-04-split) {
    display: grid;
    inline-size: 100%;
    max-inline-size: 60rem;
    align-items: stretch;
    gap: 0;
    grid-template-columns: 1fr;
  }

  @media (min-width: 48rem) {
    :global(.yp-block-login-04-split) {
      grid-template-columns: 1fr 1fr;
    }
  }

  :global(.yp-block-login-04-cover) {
    display: none;
    min-block-size: 32rem;
    background-color: var(--secondary);
  }

  @media (min-width: 48rem) {
    :global(.yp-block-login-04-cover) {
      display: block;
    }
  }
</style>
