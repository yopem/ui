<script module lang="ts">
  import GitHubIcon from "@registry/providers/ark-ui-svelte/components/icons/git-hub-icon.svelte"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import AuthForm from "./auth-form.svelte"

  const styles = {
    page: "yp-block-login-02-page",
    split: "yp-block-login-02-split",
    cover: "yp-block-login-02-cover",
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

  const handleGitHubClick = () => onProvider?.("GitHub")
</script>

<Stack class={styles.page}>
  <Stack class={styles.split}>
    <Stack>
      <Text>Acme Inc.</Text><Stack>
        <Heading>Login to your account</Heading><Text>
          Enter your account details below.
        </Text><AuthForm mode="login" {resetHref} {onSubmit} /><Button
          data-block-hover={onProvider ? "control" : undefined}
          type="button"
          variant="outline"
          onclick={handleGitHubClick}
        >
          <GitHubIcon />Continue with GitHub
        </Button><a data-block-hover="link" href={signupHref}>Sign up</a>
      </Stack>
    </Stack><Stack aria-hidden="true" class={styles.cover} />
  </Stack>
</Stack>

<style>
  :global(.yp-block-login-02-page) {
    background-color: var(--background);
    display: grid;
    align-items: center;
    justify-items: center;
    padding: calc(var(--spacing) * 6);
    min-block-size: 32rem;
  }

  :global(.yp-block-login-02-split) {
    display: grid;
    inline-size: 100%;
    max-inline-size: 60rem;
    align-items: center;
    gap: calc(var(--spacing) * 6);
    grid-template-columns: 1fr;
  }

  @media (min-width: 48rem) {
    :global(.yp-block-login-02-split) {
      grid-template-columns: 1fr 1fr;
    }
  }

  :global(.yp-block-login-02-cover) {
    display: none;
    min-block-size: 32rem;
    background-color: var(--secondary);
  }

  @media (min-width: 48rem) {
    :global(.yp-block-login-02-cover) {
      display: block;
    }
  }
</style>
