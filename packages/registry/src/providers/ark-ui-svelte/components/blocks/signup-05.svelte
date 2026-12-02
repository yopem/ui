<script lang="ts">
  import AuthEmail from "./auth-email.svelte"

  let {
    loginHref = "#",
    termsHref = "#",
    privacyHref = "#",
    onSubmit,
    onProvider,
  }: {
    loginHref?: string
    termsHref?: string
    privacyHref?: string
    onSubmit?: (data: FormData) => void
    onProvider?: (provider: string) => void
  } = $props()
</script>

<AuthEmail
  alternateHref={loginHref}
  alternateLabel="Sign in"
  submitLabel="Create account"
  {termsHref}
  {privacyHref}
  {onSubmit}
  {onProvider}
/>
