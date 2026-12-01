import { Grid } from "@registry/components/ui/grid"
import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  page: {
    backgroundColor: tokens["--muted"],
    borderRadius: tokens["--radius"],
    gap: `calc(${tokens["--spacing"]} * 10)`,
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 15rem), 1fr))",
    marginInline: "auto",
    maxInlineSize: "54rem",
    overflowWrap: "anywhere",
    padding: "clamp(1rem, 5vw, 3rem)",
  },
  name: { fontSize: "clamp(2.25rem, 6vw, 4rem)", lineHeight: 1.05 },
  detail: { color: tokens["--muted-foreground"] },
  link: {
    alignSelf: "start",
    textDecoration: "underline",
    textUnderlineOffset: "0.15em",
  },
  work: {
    borderBlockStartColor: tokens["--border"],
    borderBlockStartStyle: "solid",
    borderBlockStartWidth: 1,
    gap: `calc(${tokens["--spacing"]} * 2)`,
    paddingBlockStart: `calc(${tokens["--spacing"]} * 4)`,
  },
})

export function Profile03({
  name = "Jules Rivera",
  specialty = "Independent photographer",
  location = "New Mexico",
  bio = "I photograph the places people work and the things they make by hand.",
  portfolioHref,
}: {
  name?: string
  specialty?: string
  location?: string
  bio?: string
  portfolioHref?: string
} = {}) {
  return (
    <Grid xstyle={styles.page}>
      <Stack>
        <Text>{specialty}</Text>
        <Heading xstyle={styles.name}>{name}</Heading>
        <Text xstyle={styles.detail}>{location}</Text>
      </Stack>
      <Stack xstyle={styles.work}>
        <Text>{bio}</Text>
        {portfolioHref && (
          <a
            data-block-hover="link"
            href={portfolioHref}
            {...stylex.props(styles.link)}
          >
            View portfolio
          </a>
        )}
      </Stack>
    </Grid>
  )
}
