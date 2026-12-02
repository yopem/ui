import { createContext } from "svelte"

interface HeaderDisclosure {
  readonly id: string
  readonly open: boolean
  toggle: () => void
  setTrigger: (trigger: HTMLButtonElement | null) => void
  handleKeyDown: (event: KeyboardEvent) => void
  handleLinkClick: (event: MouseEvent) => void
}

export const [getHeaderDisclosure, setHeaderDisclosure] =
  createContext<HeaderDisclosure>()
