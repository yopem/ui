import { createContext } from "svelte"

interface SidebarState {
  id: string
  open: () => boolean
  mobile: () => boolean
  mobileOpen: () => boolean
  visible: () => boolean
  toggle: () => void
  setMobileOpen: (open: boolean) => void
}

export const [useSidebar, setSidebar] = createContext<SidebarState>()
