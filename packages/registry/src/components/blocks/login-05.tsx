"use client"

import { AuthEmail } from "./auth-email"

export function Login05({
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
} = {}) {
  return (
    <AuthEmail
      alternateHref={signupHref}
      alternateLabel="Sign up"
      submitLabel="Login"
      termsHref={termsHref}
      privacyHref={privacyHref}
      onSubmit={onSubmit}
      onProvider={onProvider}
    />
  )
}
