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

export const footerStyles = {
  row: "yp-block-footer-shared-footer-styles-row",
  divided: "yp-block-footer-shared-footer-styles-divided",
  directory: "yp-block-footer-shared-footer-styles-directory",
  note: "yp-block-footer-shared-footer-styles-note",
  panel: "yp-block-footer-shared-footer-styles-panel",
  heading: "yp-block-footer-shared-footer-styles-heading",
}

export const styles = {
  footer: "yp-block-footer-shared-footer",
  content: "yp-block-footer-shared-content",
  name: "yp-block-footer-shared-name",
  list: "yp-block-footer-shared-list",
  inline: "yp-block-footer-shared-inline",
  link: "yp-block-footer-shared-link",
  groupTitle: "yp-block-footer-shared-group-title",
}
