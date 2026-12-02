<script module lang="ts">
  import AppleIcon from "@registry/providers/ark-ui-svelte/components/icons/apple-icon.svelte"
  import GoogleIcon from "@registry/providers/ark-ui-svelte/components/icons/google-icon.svelte"
  import { Stack } from "@registry/providers/ark-ui-svelte/components/ui/stack/index"
  import { Text } from "@registry/providers/ark-ui-svelte/components/ui/text/index"
  import { Button } from "@registry/providers/ark-ui-svelte/components/ui/button/index"
  import { Field, FieldLabel } from "@registry/providers/ark-ui-svelte/components/ui/field/index"
  import { Form } from "@registry/providers/ark-ui-svelte/components/ui/form/index"
  import { Heading } from "@registry/providers/ark-ui-svelte/components/ui/heading/index"
  import { Input } from "@registry/providers/ark-ui-svelte/components/ui/input/index"
  import AuthLegal from "./auth-legal.svelte"

  const styles = {
    page: "yp-block-auth-email-page",
    panel: "yp-block-auth-email-panel",
  }
</script>

<script lang="ts">
  let {
    alternateHref,
    alternateLabel,
    submitLabel,
    termsHref,
    privacyHref,
    onSubmit,
    onProvider,
  }: {
    alternateHref: string
    alternateLabel: string
    submitLabel: string
    termsHref: string
    privacyHref: string
    onSubmit?: (data: FormData) => void
    onProvider?: (provider: string) => void
  } = $props()

  const handleSubmit = (
    event: SubmitEvent & { currentTarget: HTMLFormElement },
  ) => {
    event.preventDefault()
    onSubmit?.(new FormData(event.currentTarget))
  }

  const handleAppleClick = () => onProvider?.("Apple")

  const handleGoogleClick = () => onProvider?.("Google")
</script>

<Stack class={styles.page}>
  <Stack class={styles.panel}>
    <Stack>
      <Heading>Welcome to Acme Inc.</Heading><Text>
        Enter your email to continue.
      </Text><Form onsubmit={handleSubmit}>
        <Stack>
          <Field>
            <FieldLabel>Email</FieldLabel><Input
              name="email"
              type="email"
              autocomplete="email"
              required
            />
          </Field><Button data-block-hover="control" type="submit">
            {submitLabel}
          </Button>
        </Stack>
      </Form><Button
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
      </Button><a data-block-hover="link" href={alternateHref}>
        {alternateLabel}
      </a>
    </Stack><AuthLegal {termsHref} {privacyHref} />
  </Stack>
</Stack>

<style>
  :global(.yp-block-auth-email-page) {
    background-color: var(--background);
    display: grid;
    align-items: center;
    justify-items: center;
    padding: calc(var(--spacing) * 6);
    min-block-size: 32rem;
  }

  :global(.yp-block-auth-email-panel) {
    inline-size: 100%;
    max-inline-size: 25rem;
  }
</style>
