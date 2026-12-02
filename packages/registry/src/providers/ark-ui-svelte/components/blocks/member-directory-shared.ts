export interface DirectoryProps<Entry> {
  title?: string
  entries?: readonly Entry[]
}

export function matchesDirectory(query: string, ...values: string[]) {
  const term = query.trim().toLowerCase()

  return !term || values.some((value) => value.toLowerCase().includes(term))
}

export function groupDirectory<Entry>(
  entries: readonly Entry[],
  getGroup: (entry: Entry) => string,
) {
  const groups = new Map<string, Entry[]>()

  for (const entry of entries) {
    const key = getGroup(entry)
    const group = groups.get(key)

    if (group) group.push(entry)
    else groups.set(key, [entry])
  }

  return [...groups]
}

export const directoryStyles = {
  grid: "yp-block-member-directory-shared-directory-styles-grid",
  tight: "yp-block-member-directory-shared-directory-styles-tight",
  name: "yp-block-member-directory-shared-directory-styles-name",
  meta: "yp-block-member-directory-shared-directory-styles-meta",
  row: "yp-block-member-directory-shared-directory-styles-row",
  wrap: "yp-block-member-directory-shared-directory-styles-wrap",
  spread: "yp-block-member-directory-shared-directory-styles-spread",
}

export const styles = {
  root: "yp-block-member-directory-shared-root",
  search: "yp-block-member-directory-shared-search",
  list: "yp-block-member-directory-shared-list",
  groupTitle: "yp-block-member-directory-shared-group-title",
  link: "yp-block-member-directory-shared-link",
  action: "yp-block-member-directory-shared-action",
  summary: "yp-block-member-directory-shared-summary",
  detailsBody: "yp-block-member-directory-shared-details-body",
  cell: "yp-block-member-directory-shared-cell",
}
