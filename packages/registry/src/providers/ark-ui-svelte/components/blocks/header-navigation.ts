export interface HeaderLink {
  label: string
  href: string
  current?: boolean
}

export interface HeaderProps {
  brand?: string
  homeHref?: string
  links?: readonly HeaderLink[]
  action?: HeaderLink | null
}

export const styles = {
  frame: "yp-block-header-navigation-frame",
  grid: "yp-block-header-navigation-grid",
  brand: "yp-block-header-navigation-brand",
  nav: "yp-block-header-navigation-nav",
  navOpen: "yp-block-header-navigation-nav-open",
  links: "yp-block-header-navigation-links",
  control: "yp-block-header-navigation-control",
  link: "yp-block-header-navigation-link",
  current: "yp-block-header-navigation-current",
  toggle: "yp-block-header-navigation-toggle",
  action: "yp-block-header-navigation-action",
}

export const headerLayouts = {
  bar: "yp-block-header-navigation-header-layouts-bar",
  band: "yp-block-header-navigation-header-layouts-band",
  end: "yp-block-header-navigation-header-layouts-end",
  centered: "yp-block-header-navigation-header-layouts-centered",
}
