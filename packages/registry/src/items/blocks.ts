import type { SourceItem } from "@registry/items/types"

const definitions = [
  {
    name: "login-01",
    title: "Login01",
    description: "A simple login form.",
    parts: [
      "stack",
      "text",
      "button",
      "card",
      "field",
      "form",
      "heading",
      "input",
    ],
  },
  {
    name: "login-02",
    title: "Login02",
    description: "A two column login page with a cover image.",
    parts: ["stack", "text", "button", "field", "form", "heading", "input"],
  },
  {
    name: "login-03",
    title: "Login03",
    description: "A login page with a muted background color.",
    parts: [
      "stack",
      "text",
      "button",
      "card",
      "field",
      "form",
      "heading",
      "input",
    ],
  },
  {
    name: "login-04",
    title: "Login04",
    description: "A login page with form and image.",
    parts: [
      "stack",
      "text",
      "button",
      "card",
      "field",
      "form",
      "heading",
      "input",
    ],
  },
  {
    name: "login-05",
    title: "Login05",
    description: "A simple email-only login page.",
    parts: ["stack", "text", "button", "field", "form", "heading", "input"],
  },
  {
    name: "signup-01",
    title: "Signup01",
    description: "A simple signup form.",
    parts: [
      "stack",
      "text",
      "button",
      "card",
      "field",
      "form",
      "heading",
      "input",
    ],
  },
  {
    name: "signup-02",
    title: "Signup02",
    description: "A two column signup page with a cover image.",
    parts: ["stack", "text", "button", "field", "form", "heading", "input"],
  },
  {
    name: "signup-03",
    title: "Signup03",
    description: "A signup page with a muted background color.",
    parts: [
      "stack",
      "text",
      "button",
      "card",
      "field",
      "form",
      "heading",
      "input",
    ],
  },
  {
    name: "signup-04",
    title: "Signup04",
    description: "A signup page with form and image.",
    parts: [
      "stack",
      "text",
      "button",
      "card",
      "field",
      "form",
      "heading",
      "input",
    ],
  },
  {
    name: "signup-05",
    title: "Signup05",
    description: "A simple signup form with social providers.",
    parts: ["stack", "text", "button", "field", "form", "heading", "input"],
  },
  {
    name: "sidebar-01",
    title: "Sidebar01",
    description: "A simple sidebar with navigation grouped by section.",
    parts: ["native-select", "sidebar", "stack", "heading", "text"],
  },
  {
    name: "sidebar-02",
    title: "Sidebar02",
    description: "A sidebar with collapsible sections.",
    parts: [
      "native-select",
      "sidebar",
      "stack",
      "heading",
      "text",
      "collapsible",
    ],
  },
  {
    name: "sidebar-03",
    title: "Sidebar03",
    description: "A sidebar with submenus.",
    parts: ["sidebar", "stack", "heading", "text"],
  },
  {
    name: "sidebar-04",
    title: "Sidebar04",
    description: "A floating sidebar with submenus.",
    parts: ["sidebar", "stack", "heading", "text"],
  },
  {
    name: "sidebar-05",
    title: "Sidebar05",
    description: "A sidebar with collapsible submenus.",
    parts: ["sidebar", "stack", "heading", "text", "collapsible"],
  },
  {
    name: "sidebar-06",
    title: "Sidebar06",
    description: "A sidebar with submenus as dropdowns.",
    parts: ["sidebar", "stack", "heading", "text", "menu", "input", "button"],
  },
  {
    name: "sidebar-07",
    title: "Sidebar07",
    description: "A sidebar that collapses to icons.",
    parts: [
      "native-select",
      "collapsible",
      "sidebar",
      "stack",
      "heading",
      "text",
      "menu",
    ],
  },
  {
    name: "sidebar-08",
    title: "Sidebar08",
    description: "An inset sidebar with secondary navigation.",
    parts: ["collapsible", "sidebar", "stack", "heading", "text", "menu"],
  },
  {
    name: "sidebar-09",
    title: "Sidebar09",
    description: "Collapsible nested sidebars.",
    parts: ["hstack", "sidebar", "stack", "heading", "text", "menu"],
  },
  {
    name: "sidebar-10",
    title: "Sidebar10",
    description: "A sidebar in a popover.",
    parts: [
      "native-select",
      "collapsible",
      "sidebar",
      "stack",
      "heading",
      "text",
      "popover",
    ],
  },
  {
    name: "sidebar-11",
    title: "Sidebar11",
    description: "A sidebar with a collapsible file tree.",
    parts: ["sidebar", "stack", "heading", "text", "collapsible"],
  },
  {
    name: "sidebar-12",
    title: "Sidebar12",
    description: "A sidebar with a calendar.",
    parts: [
      "checkbox",
      "hstack",
      "collapsible",
      "sidebar",
      "stack",
      "heading",
      "text",
      "menu",
      "calendar",
    ],
  },
  {
    name: "sidebar-13",
    title: "Sidebar13",
    description: "A sidebar in a dialog.",
    parts: ["native-select", "sidebar", "stack", "heading", "text", "dialog"],
  },
  {
    name: "sidebar-14",
    title: "Sidebar14",
    description: "A sidebar on the right.",
    parts: ["sidebar", "stack", "heading", "text"],
  },
  {
    name: "sidebar-15",
    title: "Sidebar15",
    description: "A left and right sidebar.",
    parts: [
      "native-select",
      "checkbox",
      "collapsible",
      "hstack",
      "sidebar",
      "stack",
      "heading",
      "text",
      "menu",
      "calendar",
    ],
  },
  {
    name: "sidebar-16",
    title: "Sidebar16",
    description: "A sidebar with a sticky site header.",
    parts: [
      "collapsible",
      "hstack",
      "sidebar",
      "stack",
      "heading",
      "text",
      "menu",
    ],
  },
]

const headerDefinitions = [
  ["A minimal site header with primary links and one action."],
  ["An editorial header with a centered masthead and a subscription link."],
  ["A product header with a service status indicator.", "text"],
  ["A feature index header with links to product sections.", "text"],
  ["A shop header with category links and a bag action."],
  ["A documentation header with links to guides and reference pages.", "text"],
  ["A floating capsule header with compact navigation."],
  ["A civic services header with links to public resources."],
  ["An event header with program links and a registration action.", "text"],
  ["A workspace header with links to team resources.", "text"],
] as const

const footerDefinitions = [
  ["A compact footer with inline links.", "flex"],
  ["A centered footer with a brand, description, and navigation.", "stack"],
  ["A company summary beside a link directory.", "grid", "stack"],
  ["A call to action above a row of utility links.", "flex", "stack"],
  ["A link directory above a large wordmark.", "grid", "stack"],
  ["A link directory beside a support panel.", "flex", "grid", "stack"],
  ["A resource footer with a description for each link.", "grid", "stack"],
  ["A community footer with outlined link cards.", "flex", "stack"],
  [
    "A documentation index with a separate group of utility links.",
    "flex",
    "grid",
    "stack",
  ],
  ["A navigation footer above a separate row of legal links.", "flex", "stack"],
] as const

const lucide = ["lucide-react@^1.33.0"]

const contentBlocks = [
  {
    family: "pricing",
    title: "Pricing",
    shared: "pricing-shared",
    parts: ["container", "stack", "text"],
    items: [
      ["A single plan with a list of included features.", []],
      ["Two plans for individual and team work.", ["grid"]],
      ["Three plans with a featured option.", ["grid"]],
      ["A table that compares plan features.", []],
      ["An organization plan with a separate sales action.", ["grid"]],
    ],
  },
  {
    family: "profile",
    title: "Profile",
    parts: ["heading", "stack", "text"],
    items: [
      [
        "A profile card with an avatar and an optional edit action.",
        ["avatar", "button", "card"],
      ],
      [
        "A form to edit profile details.",
        [
          "button",
          "card",
          "field",
          "form",
          "grid",
          "input",
          "textarea",
          "use-event-callback",
        ],
      ],
      ["A portfolio header with a biography and work links.", ["grid"]],
      [
        "A directory card with contact details.",
        ["card", "grid", "hstack"],
        lucide,
      ],
      ["A profile summary with activity counts.", ["grid", "stat"]],
    ],
  },
  {
    family: "onboarding",
    title: "Onboarding",
    parts: ["heading", "stack", "text"],
    items: [
      ["A welcome screen with setup steps.", ["button", "grid", "steps"]],
      [
        "A setup checklist with a count of completed tasks.",
        ["card", "checkbox", "checkbox-group", "hstack"],
      ],
      [
        "A form to enter workspace details.",
        [
          "button",
          "card",
          "field",
          "form",
          "grid",
          "input",
          "use-event-callback",
        ],
        lucide,
      ],
      [
        "A form to select a workspace role.",
        [
          "button",
          "form",
          "grid",
          "hstack",
          "radio-group",
          "use-event-callback",
        ],
      ],
      [
        "A form to invite a teammate by email.",
        [
          "button",
          "card",
          "center",
          "field",
          "form",
          "input",
          "use-event-callback",
          "wrap",
        ],
        lucide,
      ],
    ],
  },
  {
    family: "feed",
    title: "Feed",
    shared: "feed-shared",
    parts: ["heading", "stack", "text"],
    items: [
      ["A timeline of project updates.", []],
      ["An editorial digest with story summaries.", []],
      ["A team inbox with message summaries.", ["flex"]],
      ["A grid of community notices.", []],
      ["A discussion feed with author avatars.", ["avatar", "flex"]],
    ],
  },
  {
    family: "blog-post",
    title: "BlogPost",
    shared: "blog-post-shared",
    parts: ["flex", "heading", "prose", "stack", "text"],
    items: [
      ["An article in a single reading column.", []],
      ["An article with a cover image and caption.", ["figcaption"]],
      ["A field report with a separate notes column.", []],
      ["An interview with a pull quote.", ["blockquote", "figcaption"]],
      ["A release article with a list of changes.", []],
    ],
  },
] satisfies {
  family: string
  title: string
  shared?: string
  parts: string[]
  items: [description: string, parts: string[], dependencies?: string[]][]
}[]

const existingBlocks: SourceItem[] = [
  ...definitions,
  ...headerDefinitions.map(([description, ...parts], index) => {
    const number = String(index + 1).padStart(2, "0")

    return {
      name: `header-${number}`,
      title: `Header${number}`,
      description,
      parts: ["flex", "grid", ...parts],
    }
  }),
  ...footerDefinitions.map(([description, ...parts], index) => {
    const number = String(index + 1).padStart(2, "0")

    return {
      name: `footer-${number}`,
      title: `Footer${number}`,
      description,
      parts: ["container", "text", ...parts],
    }
  }),
].map(({ name, title, description, parts }) => {
  const header = name.startsWith("header-")
  const footer = name.startsWith("footer-")
  const auth = name.startsWith("login-") || name.startsWith("signup-")
  const sidebar = name.startsWith("sidebar-")

  const sharedPath = header
    ? "components/blocks/header-navigation.tsx"
    : footer
      ? "components/blocks/footer-shared.tsx"
      : sidebar
        ? "components/blocks/sidebar-workspace.tsx"
        : name === "signup-03"
          ? null
          : "components/icons/social.tsx"

  const item: SourceItem = {
    name,
    title,
    description,
    categories: ["blocks"],
    dependencies: header ? lucide : [],
    devDependencies: [],
    peerDependencies: header
      ? ["react@>=19 <20", "react-dom@>=19 <20"]
      : ["react@>=18 <20", "react-dom@>=18 <20"],
    registryDependencies: [
      "base",
      ...parts,
      ...(auth || sidebar ? ["use-event-callback"] : []),
    ],
    type: "registry:ui",
    files: [
      {
        path: `components/blocks/${name}.tsx`,
        target: `@/components/blocks/${name}.tsx`,
        type: "registry:ui",
      },
      ...(sharedPath
        ? [
            {
              path: sharedPath,
              target: `@/${sharedPath}`,
              type: "registry:ui" as const,
            },
          ]
        : []),
    ],
  }

  if (!footer) {
    const usage = `Import ${title} from the ${name} module.`

    item.docs = {
      api: [title],
      usage: header
        ? `${usage} The default links are examples. Set brand, homeHref, links, and action for your site. Set current on the active link. Set action to null to remove the action.`
        : usage,
    }
  }

  return item
})

export const blockItems: SourceItem[] = [
  ...existingBlocks,
  ...contentBlocks.flatMap(({ family, title, shared, parts, items }) =>
    items.map<SourceItem>(
      ([description, extraParts, dependencies = []], index) => {
        const number = String(index + 1).padStart(2, "0")
        const name = `${family}-${number}`

        return {
          name,
          title: `${title}${number}`,
          description,
          categories: ["blocks"],
          dependencies,
          devDependencies: [],
          peerDependencies: ["react@>=19 <20", "react-dom@>=19 <20"],
          registryDependencies: ["base", ...parts, ...extraParts],
          type: "registry:ui",
          files: (shared ? [name, shared] : [name]).map((file) => ({
            path: `components/blocks/${file}.tsx`,
            target: `@/components/blocks/${file}.tsx`,
            type: "registry:ui",
          })),
        }
      },
    ),
  ),
]
