import type { ComponentType, ReactNode } from "react"

import * as stylex from "@stylexjs/stylex"

export const sidebarMobileStyles = stylex.create({
  visuallyHidden: {
    blockSize: 1,
    clip: "rect(0, 0, 0, 0)",
    clipPath: "inset(50%)",
    inlineSize: 1,
    margin: -1,
    overflow: "hidden",
    padding: 0,
    position: "absolute",
    whiteSpace: "nowrap",
  },
  mobileContent: {
    blockSize: "100%",
    display: "flex",
    flexDirection: "column",
    inlineSize: "100%",
  },
})

type SheetPart = ComponentType<{ children?: ReactNode }>

export function SidebarMobileContent({
  Header,
  Title,
  Description,
  children,
}: {
  Header: ComponentType<{ children?: ReactNode; className?: string }>
  Title: SheetPart
  Description: SheetPart
  children?: ReactNode
}) {
  return (
    <>
      <Header {...stylex.props(sidebarMobileStyles.visuallyHidden)}>
        <Title>Sidebar</Title>
        <Description>Displays the mobile sidebar.</Description>
      </Header>
      <div {...stylex.props(sidebarMobileStyles.mobileContent)}>{children}</div>
    </>
  )
}
