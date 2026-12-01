"use client"

import { useState } from "react"

import type { CustomerDirectoryProps, CustomerEntry } from "./customer-shared"

import { CustomerHealth, customerEntries } from "./customer-shared"
import {
  DirectoryFrame,
  DirectorySearch,
  DirectoryTable,
  matchesDirectory,
} from "./member-directory-shared"

const columns = [
  { label: "Account", render: (entry: CustomerEntry) => entry.name },
  { label: "Plan", render: (entry: CustomerEntry) => entry.plan },
  {
    label: "Health",
    render: (entry: CustomerEntry) => <CustomerHealth value={entry.health} />,
  },
]

export function Customer01({
  title = "Customer accounts",
  entries = customerEntries,
}: CustomerDirectoryProps = {}) {
  const [query, setQuery] = useState("")

  const matches = entries.filter(({ name, plan }) =>
    matchesDirectory(query, name, plan),
  )

  return (
    <DirectoryFrame title={title} description="Find accounts by name or plan.">
      <DirectorySearch
        label="Search accounts"
        value={query}
        onChange={setQuery}
        count={matches.length}
      />
      <DirectoryTable title={title} entries={matches} columns={columns} />
    </DirectoryFrame>
  )
}
