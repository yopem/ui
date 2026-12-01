import { Grid } from "@registry/components/ui/grid"
import { HStack } from "@registry/components/ui/hstack"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Card, CardPanel } from "@registry/providers/base-ui/components/ui/card"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { MailIcon, MapPinIcon } from "lucide-react"

const styles = stylex.create({
  card: {
    maxInlineSize: "38rem",
    marginInline: "auto",
    overflowWrap: "anywhere",
  },
  panel: { paddingInline: 0, paddingBlockStart: 0, paddingBlockEnd: 0 },
  identity: {
    backgroundColor: tokens["--secondary"],
    borderStartStartRadius: `calc(${tokens["--radius"]} - 1px)`,
    borderStartEndRadius: `calc(${tokens["--radius"]} - 1px)`,
    gap: tokens["--spacing"],
    padding: `calc(${tokens["--spacing"]} * 6)`,
  },
  contact: {
    gap: `calc(${tokens["--spacing"]} * 4)`,
    padding: `calc(${tokens["--spacing"]} * 6)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 12rem), 1fr))",
  },
  icon: { color: tokens["--muted-foreground"], flexShrink: 0 },
  link: { textDecoration: "underline", textUnderlineOffset: "0.15em" },
})

export function Profile04({
  name = "Sam Okafor",
  team = "Customer support",
  location = "London office",
  email = "sam@example.com",
}: {
  name?: string
  team?: string
  location?: string
  email?: string
} = {}) {
  return (
    <Card xstyle={styles.card}>
      <CardPanel xstyle={styles.panel}>
        <Stack xstyle={styles.identity}>
          <Heading>{name}</Heading>
          <Text>{team}</Text>
        </Stack>
        <Grid xstyle={styles.contact}>
          <HStack>
            <MailIcon
              aria-hidden="true"
              size={16}
              {...stylex.props(styles.icon)}
            />
            <a
              data-block-hover="link"
              href={`mailto:${encodeURIComponent(email).replaceAll("%40", "@")}`}
              {...stylex.props(styles.link)}
            >
              {email}
            </a>
          </HStack>
          <HStack>
            <MapPinIcon
              aria-hidden="true"
              size={16}
              {...stylex.props(styles.icon)}
            />
            <Text>{location}</Text>
          </HStack>
        </Grid>
      </CardPanel>
    </Card>
  )
}
