import { useSyncExternalStore } from "react"

const searchChange = "yopem:block-search"

function subscribeToSearch(onChange: () => void) {
  window.addEventListener("popstate", onChange)
  window.addEventListener(searchChange, onChange)

  return () => {
    window.removeEventListener("popstate", onChange)
    window.removeEventListener(searchChange, onChange)
  }
}

function getSearch() {
  return window.location.search
}

function getServerSearch() {
  return null
}

export function useBlockSearch() {
  return useSyncExternalStore(subscribeToSearch, getSearch, getServerSearch)
}

export function navigateBlockSearch(url: string) {
  if (url === `${window.location.pathname}${window.location.search}`) return

  window.history.pushState(null, "", url)
  window.dispatchEvent(new Event(searchChange))
}
