import { Sidebar10 } from "@registry/components/blocks/sidebar-10"
import { Sidebar13 } from "@registry/components/blocks/sidebar-13"

function focusInsideActivePreview() {
  return window.self === window.top || document.hasFocus()
}

const popupProps = { initialFocus: focusInsideActivePreview }

export function ActionsPreview() {
  return <Sidebar10 popupProps={popupProps} />
}

export function SettingsPreview() {
  return <Sidebar13 popupProps={popupProps} />
}
