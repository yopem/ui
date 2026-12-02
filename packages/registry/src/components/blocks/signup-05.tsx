"use client"

import { AuthEmail } from "./auth-email"

export function Signup05({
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
} = {}) {
  return (
    <AuthEmail
      alternateHref={loginHref}
      alternateLabel="Sign in"
      submitLabel="Create account"
      termsHref={termsHref}
      privacyHref={privacyHref}
      onSubmit={onSubmit}
      onProvider={onProvider}
    />
  )
}
