import type { StyleXStyle } from "@registry/lib/stylex"
import type { ReactNode } from "react"

import { Container } from "@registry/components/ui/container"
import { Text } from "@registry/components/ui/text"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"

export interface FooterLink {
  label: string
  href: string
  description?: string
}

export interface FooterGroup {
  title: string
  links: readonly FooterLink[]
}

export interface FooterIdentity {
  brand?: string
  homeHref?: string
}

export const footerResources = {
  overview: { label: "Yopem UI", href: "https://ui.yopem.com/" },
  components: {
    label: "Component catalog",
    href: "https://ui.yopem.com/components",
  },
  source: { label: "Source on GitHub", href: "https://github.com/yopem/ui" },
  issues: {
    label: "Report an issue",
    href: "https://github.com/yopem/ui/issues",
  },
  releases: {
    label: "Release notes",
    href: "https://github.com/yopem/ui/releases",
  },
  accessibility: {
    label: "WCAG guidelines",
    href: "https://www.w3.org/WAI/standards-guidelines/wcag/",
  },
  stylex: {
    label: "StyleX documentation",
    href: "https://stylexjs.com/docs/learn/",
  },
} satisfies Record<string, FooterLink>

export const footerStyles = stylex.create({
  row: {
    alignItems: "center",
    flexWrap: "wrap",
    gap: `calc(${tokens["--spacing"]} * 4)`,
    justifyContent: "space-between",
  },
  divided: {
    borderBlockStart: `1px solid ${tokens["--border"]}`,
    paddingBlockStart: `calc(${tokens["--spacing"]} * 4)`,
  },
  directory: {
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 9rem), 1fr))",
    gap: `calc(${tokens["--spacing"]} * 6)`,
  },
  note: {
    color: tokens["--muted-foreground"],
    fontSize: "0.875rem",
  },
  panel: {
    backgroundColor: tokens["--muted"],
    border: `1px solid ${tokens["--border"]}`,
    borderRadius: tokens["--radius"],
    padding: `calc(${tokens["--spacing"]} * 5)`,
  },
  heading: {
    fontSize: "1.5rem",
    fontWeight: 500,
    lineHeight: 1.25,
    margin: 0,
  },
})

const styles = stylex.create({
  footer: {
    backgroundColor: tokens["--background"],
    borderBlockStart: `1px solid ${tokens["--border"]}`,
    color: tokens["--foreground"],
    containerName: "acme-footer",
    containerType: "inline-size",
    fontFamily: tokens["--font-sans"],
    overflowWrap: "anywhere",
  },
  content: {
    boxSizing: "border-box",
    paddingBlock: `calc(${tokens["--spacing"]} * 8)`,
  },
  name: {
    fontSize: "1.125rem",
    fontWeight: 650,
    letterSpacing: "-0.025em",
    lineHeight: 1.2,
  },
  list: {
    listStyle: "none",
    margin: 0,
    padding: 0,
  },
  inline: {
    display: "flex",
    flexWrap: "wrap",
    columnGap: `calc(${tokens["--spacing"]} * 4)`,
  },
  link: {
    alignContent: "center",
    borderRadius: tokens["--radius-sm"],
    boxSizing: "border-box",
    color: tokens["--foreground"],
    display: "inline-grid",
    fontSize: "0.875rem",
    maxInlineSize: "100%",
    minBlockSize: { default: "2rem", "@media (pointer: coarse)": "2.75rem" },
    outline: {
      default: null,
      ":focus-visible": `2px solid ${tokens["--ring"]}`,
    },
    outlineOffset: 2,
    textDecoration: "underline",
    textUnderlineOffset: "0.2em",
    textDecorationColor: {
      default: tokens["--muted-foreground"],
      ":hover": tokens["--foreground"],
    },
  },
  groupTitle: {
    fontSize: "0.875rem",
    fontWeight: 600,
    marginBlockEnd: tokens["--spacing"],
  },
})

export function FooterFrame({
  children,
  xstyle,
}: {
  children: ReactNode
  xstyle?: StyleXStyle
}) {
  return (
    <footer {...stylex.props(styles.footer)}>
      <Container xstyle={[styles.content, xstyle]}>{children}</Container>
    </footer>
  )
}

export function FooterBrand({
  brand = "Acme Inc.",
  homeHref,
  xstyle,
}: FooterIdentity & { xstyle?: StyleXStyle }) {
  return homeHref ? (
    <a
      data-block-hover="decoration"
      href={homeHref}
      {...stylex.props(styles.link, styles.name, xstyle)}
    >
      {brand}
    </a>
  ) : (
    <Text xstyle={[styles.name, xstyle]}>{brand}</Text>
  )
}

export function FooterCopyright({
  brand = "Acme Inc.",
}: Pick<FooterIdentity, "brand">) {
  return <Text xstyle={footerStyles.note}>© {brand}</Text>
}

export function FooterAnchor({
  link,
  xstyle,
}: {
  link: FooterLink
  xstyle?: StyleXStyle
}) {
  return (
    <a
      data-block-hover="decoration"
      href={link.href}
      {...stylex.props(styles.link, xstyle)}
    >
      {link.label}
    </a>
  )
}

export function FooterLinks({
  label,
  links,
  title,
  inline = false,
  xstyle,
  linkXstyle,
}: {
  label: string
  links: readonly FooterLink[]
  title?: string
  inline?: boolean
  xstyle?: StyleXStyle
  linkXstyle?: StyleXStyle
}) {
  if (links.length === 0) return null

  return (
    <nav aria-label={label}>
      {title ? <Text xstyle={styles.groupTitle}>{title}</Text> : null}
      <ul {...stylex.props(styles.list, inline && styles.inline, xstyle)}>
        {links.map((link) => (
          <li key={link.href}>
            <FooterAnchor link={link} xstyle={linkXstyle} />
            {link.description ? (
              <Text xstyle={footerStyles.note}>{link.description}</Text>
            ) : null}
          </li>
        ))}
      </ul>
    </nav>
  )
}
