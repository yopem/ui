"use client"

import {
  AppleIcon,
  FacebookIcon,
  GoogleIcon,
} from "@registry/components/icons/social"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  providers: {
    display: "grid",
    gridTemplateColumns: "repeat(3,minmax(0,1fr))",
    gap: "0.75rem",
  },
})

const providers = [
  { name: "Apple", Icon: AppleIcon },
  { name: "Google", Icon: GoogleIcon },
  { name: "Facebook", Icon: FacebookIcon },
]

/** @internal */
export function AuthProviderButton({
  name,
  Icon,
  onProvider,
}: (typeof providers)[number] & { onProvider?: (provider: string) => void }) {
  const handleClick = useEventCallback(() => onProvider?.(name))

  return (
    <Button
      data-block-hover={onProvider ? "control" : undefined}
      type="button"
      variant="outline"
      aria-label={`Continue with ${name}`}
      onClick={handleClick}
    >
      <Icon />
    </Button>
  )
}

export function AuthProviderGrid({
  onProvider,
}: {
  onProvider?: (provider: string) => void
}) {
  return (
    <Stack xstyle={styles.providers}>
      {providers.map((provider) => (
        <AuthProviderButton
          key={provider.name}
          {...provider}
          onProvider={onProvider}
        />
      ))}
    </Stack>
  )
}

export function AuthLegal({
  termsHref,
  privacyHref,
}: {
  termsHref: string
  privacyHref: string
}) {
  return (
    <Text>
      By continuing, you agree to our{" "}
      <a data-block-hover="link" href={termsHref}>
        Terms of Service
      </a>{" "}
      and{" "}
      <a data-block-hover="link" href={privacyHref}>
        Privacy Policy
      </a>
      .
    </Text>
  )
}
