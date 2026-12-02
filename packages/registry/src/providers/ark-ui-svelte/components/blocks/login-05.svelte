<script lang="ts">
  import AuthEmail from "./auth-email.svelte"

  let {
    signupHref = "#",
    termsHref = "#",
    privacyHref = "#",
    onSubmit,
    onProvider,
  }: {
    signupHref?: string
    termsHref?: string
    privacyHref?: string
    onSubmit?: (data: FormData) => void
    onProvider?: (provider: string) => void
  } = $props()
</script>

<AuthEmail
  alternateHref={signupHref}
  alternateLabel="Sign up"
  submitLabel="Login"
  {termsHref}
  {privacyHref}
  {onSubmit}
  {onProvider}
/>
