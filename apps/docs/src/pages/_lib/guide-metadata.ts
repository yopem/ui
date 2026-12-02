export const guideMetadata = [
  {
    name: "cli",
    title: "CLI · Yopem UI",
    description:
      "Configure projects, install components, and update copied source with the Yopem UI CLI.",
  },
  {
    name: "getting-started",
    title: "Getting started · Yopem UI",
    description:
      "Add your first Yopem UI component to a React and StyleX application.",
  },
  {
    name: "installation",
    title: "Installation · Yopem UI",
    description:
      "Install Yopem UI with StyleX in Next.js, TanStack Router, TanStack Start, React Router, or Astro.",
  },
  {
    name: "layout",
    title: "Layout and typography · Yopem UI",
    description:
      "Choose layout and typography components. Keep native semantics. Build an accessible page structure.",
  },
  {
    name: "lint",
    title: "Lint rules · Yopem UI",
    description:
      "Configure Yopem UI Oxlint rules with examples for component usage, styling methods, design tokens, and StyleX declarations.",
  },
  {
    name: "styling",
    title: "Styling with StyleX · Yopem UI",
    description:
      "Style UI components with StyleX, xstyle, and semantic tokens.",
  },
  {
    name: "theming",
    title: "Theming · Yopem UI",
    description:
      "Customize Yopem UI tokens, individual components, and optional light and dark modes.",
  },
] as const

export type GuideName = (typeof guideMetadata)[number]["name"]
