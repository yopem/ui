import type { ErrorComponentProps } from "@tanstack/react-router"

import "@fontsource-variable/geist"
import "@fontsource-variable/geist-mono"
import { Text } from "@registry/components/ui/text"
import { Wrap } from "@registry/components/ui/wrap"
import { Button } from "@registry/providers/base-ui/components/ui/button"

import "@/styles.css"
import { ToastProvider } from "@registry/providers/base-ui/components/ui/toast"
import { getRootThemeProps, ThemeScript } from "@registry/theme/theme"
import { ThemeProvider } from "@registry/theme/theme-provider"
import * as stylex from "@stylexjs/stylex"
import { TanStackDevtools } from "@tanstack/react-devtools"
import {
  HeadContent,
  Link,
  Scripts,
  createRootRoute,
  useLocation,
} from "@tanstack/react-router"
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools"

import { DocumentationLayout } from "@/catalog/docs-layout"
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from "@/catalog/docs-page"
import { docsStyles } from "@/catalog/docs-styles"
import { PackageManagerProvider } from "@/catalog/package-manager"
import { siteJsonLd } from "@/lib/seo"

const styles = stylex.create({
  paragraph: { fontSize: "inherit", marginBlock: "1rem", lineHeight: 1.8 },
})

export const Route = createRootRoute({
  head: () => ({
    links: [{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" }],
    meta: [
      { charSet: "utf-8" },
      {
        content: "width=device-width, initial-scale=1",
        name: "viewport",
      },
      { title: "Yopem UI" },
    ],
    scripts: [
      {
        children: siteJsonLd,
        type: "application/ld+json",
      },
    ],
  }),
  errorComponent: ErrorPage,
  notFoundComponent: NotFoundPage,
  shellComponent: RootDocument,
})

function ErrorPage({ reset }: ErrorComponentProps) {
  return (
    <DocumentationLayout>
      <DocsPage>
        <DocsTitle>Something went wrong</DocsTitle>
        <DocsDescription>This page could not load.</DocsDescription>
        <DocsBody>
          <Button type="button" onClick={reset}>
            Try again
          </Button>
          <Text xstyle={styles.paragraph}>
            <Link to="/" {...stylex.props(docsStyles.link)}>
              Return to documentation home
            </Link>
          </Text>
        </DocsBody>
      </DocsPage>
    </DocumentationLayout>
  )
}

function NotFoundPage() {
  return (
    <DocumentationLayout>
      <DocsPage>
        <DocsTitle>Page not found</DocsTitle>
        <DocsDescription>
          This address does not match a documentation page.
        </DocsDescription>
        <DocsBody>
          <Wrap>
            <Link to="/components" {...stylex.props(docsStyles.link)}>
              Browse components
            </Link>
            <Link to="/" {...stylex.props(docsStyles.link)}>
              Return to documentation home
            </Link>
          </Wrap>
        </DocsBody>
      </DocsPage>
    </DocumentationLayout>
  )
}

const rootDocumentConfig = { position: "bottom-left" } as const

const rootDocumentPlugins = [
  {
    name: "TanStack Router",
    render: <TanStackRouterDevtoolsPanel />,
  },
]

function DocsDevtools() {
  const isBlockPage = useLocation({
    select: ({ pathname }) =>
      pathname === "/blocks" || pathname.startsWith("/blocks/"),
  })

  if (isBlockPage) return null

  return (
    <TanStackDevtools
      config={rootDocumentConfig}
      plugins={rootDocumentPlugins}
    />
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  const isTestMode = import.meta.env.MODE === "test"

  return (
    <html
      {...getRootThemeProps("light")}
      data-theme="light"
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
        <HeadContent />
      </head>
      <body>
        <ThemeProvider>
          <ToastProvider>
            <PackageManagerProvider>{children}</PackageManagerProvider>
          </ToastProvider>
        </ThemeProvider>
        {import.meta.env.DEV && !isTestMode ? <DocsDevtools /> : null}
        <Scripts />
      </body>
    </html>
  )
}
