"use client"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@registry/providers/base-ui/components/ui/avatar"
import { Button } from "@registry/providers/base-ui/components/ui/button"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  card: {
    maxInlineSize: "26rem",
    marginInline: "auto",
    overflowWrap: "anywhere",
  },
  identity: {
    alignItems: "center",
    gap: `calc(${tokens["--spacing"]} * 2)`,
    paddingBlock: `calc(${tokens["--spacing"]} * 4)`,
    textAlign: "center",
  },
  avatar: { blockSize: "5rem", inlineSize: "5rem", fontSize: "1.5rem" },
  detail: { color: tokens["--muted-foreground"] },
})

export function Profile01({
  name = "Avery Morgan",
  role = "Product designer",
  initials = "AM",
  avatarSrc,
  bio = "I design tools that make everyday work easier.",
  onEdit,
}: {
  name?: string
  role?: string
  initials?: string
  avatarSrc?: string
  bio?: string
  onEdit?: () => void
} = {}) {
  return (
    <Card xstyle={styles.card}>
      <CardPanel>
        <Stack xstyle={styles.identity}>
          <Avatar aria-hidden="true" xstyle={styles.avatar}>
            {avatarSrc && <AvatarImage src={avatarSrc} alt="" />}
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <Heading>{name}</Heading>
          <Text xstyle={styles.detail}>{role}</Text>
          <Text>{bio}</Text>
          {onEdit && (
            <Button
              data-block-hover="control"
              type="button"
              variant="outline"
              onClick={onEdit}
            >
              Edit profile
            </Button>
          )}
        </Stack>
      </CardPanel>
    </Card>
  )
}
