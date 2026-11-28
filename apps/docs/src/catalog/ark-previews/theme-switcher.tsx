"use client"

import {
  ThemeSwitcher,
  ThemeToggle,
} from "@registry/ark/components/ui/theme-switcher"
import { HStack } from "@registry/components/ui/hstack"

export function Preview() {
  return (
    <HStack>
      <ThemeToggle />
      <ThemeSwitcher />
    </HStack>
  )
}
