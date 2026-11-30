// next/link replaced -> anchor

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@registry/providers/ark-ui/components/ui/breadcrumb"
import { Button } from "@registry/providers/ark-ui/components/ui/button"
import { Link } from "@registry/providers/ark-ui/components/ui/link"
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuTrigger,
} from "@registry/providers/ark-ui/components/ui/menu"
import * as stylex from "@stylexjs/stylex"

const styles = stylex.create({
  morePages: {
    margin: "calc(0.25rem * -1.5)",
    color: "var(--muted-foreground)",
  },
})

export function Preview() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link aria-label="Home" href="/">
              Home
            </Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <Menu>
            <MenuTrigger asChild>
              <Button
                xstyle={styles.morePages}
                aria-label="More pages"
                size="icon-sm"
                variant="ghost"
              >
                <BreadcrumbEllipsis />
              </Button>
            </MenuTrigger>
            <MenuPopup>
              <MenuItem asChild value="docs">
                <Link aria-label="Docs" href="/docs/getting-started">
                  Docs
                </Link>
              </MenuItem>
              <MenuItem value="components" asChild>
                <Link aria-label="Components" href="/components/ark-ui">
                  Components
                </Link>
              </MenuItem>
            </MenuPopup>
          </Menu>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/components/ark-ui">Components</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
