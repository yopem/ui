"use client"

import type { ComponentProps, MouseEventHandler } from "react"

import {
  Menu,
  MenuTrigger,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
} from "@registry/providers/base-ui/components/ui/menu"
import { SidebarFooter } from "@registry/providers/base-ui/components/ui/sidebar"

import { sidebarLayoutStyles } from "./sidebar-workspace"

const accountPages = ["Profile", "Preferences"]

export function SidebarAccount({
  selected,
  handleSelection,
  portalProps,
}: {
  selected: string
  handleSelection: MouseEventHandler<HTMLElement>
  portalProps: ComponentProps<typeof MenuPopup>["portalProps"]
}) {
  return (
    <SidebarFooter>
      <Menu>
        <MenuTrigger
          data-block-hover="control"
          xstyle={sidebarLayoutStyles.row}
        >
          Account
        </MenuTrigger>
        <MenuPopup portalProps={portalProps}>
          <MenuRadioGroup value={selected}>
            {accountPages.map((label) => (
              <MenuRadioItem
                key={label}
                value={label}
                data-selection={label}
                onClick={handleSelection}
              >
                {label}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuPopup>
      </Menu>
    </SidebarFooter>
  )
}
