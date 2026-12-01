"use client"

import type { StyleXStyle } from "@registry/lib/stylex"
import type { ChangeEvent, ReactNode } from "react"

import { Stack } from "@registry/components/ui/stack"
import { Text } from "@registry/components/ui/text"
import { useEventCallback } from "@registry/hooks/use-event-callback"
import { Heading } from "@registry/providers/base-ui/components/ui/heading"
import { Input } from "@registry/providers/base-ui/components/ui/input"
import { Label } from "@registry/providers/base-ui/components/ui/label"
import { List, ListItem } from "@registry/providers/base-ui/components/ui/list"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@registry/providers/base-ui/components/ui/table"
import { tokens } from "@registry/styles/tokens.stylex"
import * as stylex from "@stylexjs/stylex"
import { useId } from "react"

export interface DirectoryProps<Entry> {
  title?: string
  entries?: readonly Entry[]
}

export const directoryStyles = stylex.create({
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 14rem), 1fr))",
    gap: `calc(${tokens["--spacing"]} * 4)`,
  },
  tight: { gap: tokens["--spacing"] },
  name: { fontWeight: 600 },
  meta: { color: tokens["--muted-foreground"], fontSize: "0.875rem" },
  row: {
    borderBlockEnd: `1px solid ${tokens["--border"]}`,
    paddingBlock: `calc(${tokens["--spacing"]} * 3)`,
  },
  wrap: {
    flexWrap: "wrap",
    gap: `calc(${tokens["--spacing"]} * 2)`,
  },
  spread: {
    alignItems: "baseline",
    flexWrap: "wrap",
    gap: `calc(${tokens["--spacing"]} * 2)`,
    justifyContent: "space-between",
  },
})

const styles = stylex.create({
  root: {
    marginInline: "auto",
    maxInlineSize: "64rem",
    minInlineSize: 0,
    overflowWrap: "anywhere",
    padding: `calc(${tokens["--spacing"]} * 4)`,
  },
  search: { maxInlineSize: "24rem" },
  list: { listStyleType: "''", margin: 0, padding: 0 },
  groupTitle: {
    color: tokens["--foreground"],
    fontFamily: tokens["--font-heading"],
    fontSize: "1.125rem",
    fontWeight: 600,
    margin: 0,
  },
  link: { textDecoration: "underline", textUnderlineOffset: "0.2em" },
  action: {
    color: tokens["--foreground"],
    outline: {
      default: null,
      ":focus-visible": `2px solid ${tokens["--ring"]}`,
    },
    outlineOffset: 3,
  },
  summary: {
    cursor: "pointer",
    fontWeight: 600,
    paddingBlock: `calc(${tokens["--spacing"]} * 3)`,
  },
  detailsBody: { paddingBlockEnd: `calc(${tokens["--spacing"]} * 3)` },
  cell: { whiteSpace: "normal", overflowWrap: "anywhere", lineHeight: 1.4 },
})

export function DirectoryFrame({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  const titleId = useId()

  return (
    <section aria-labelledby={titleId} {...stylex.props(styles.root)}>
      <Stack>
        <Stack xstyle={directoryStyles.tight}>
          <Heading id={titleId}>{title}</Heading>
          <Text xstyle={directoryStyles.meta}>{description}</Text>
        </Stack>
        {children}
      </Stack>
    </section>
  )
}

export function DirectorySearch({
  label,
  value,
  onChange,
  count,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  count: number
}) {
  const id = useId()

  const handleChange = useEventCallback(
    (event: ChangeEvent<HTMLInputElement>) =>
      onChange(event.currentTarget.value),
  )

  return (
    <Stack xstyle={[directoryStyles.tight, styles.search]}>
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type="search" value={value} onChange={handleChange} />
      <DirectoryStatus>
        {count === 0
          ? "No matches."
          : `${count} ${count === 1 ? "result" : "results"}.`}
      </DirectoryStatus>
    </Stack>
  )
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

interface DirectoryListProps<Entry> {
  entries: readonly Entry[]
  renderEntry: (entry: Entry) => ReactNode
  xstyle?: StyleXStyle
  itemXstyle?: StyleXStyle
}

export function DirectoryList<Entry extends { id: string }>(
  props: DirectoryListProps<Entry>,
) {
  return renderDirectoryList(props)
}

export function renderDirectoryList<Entry extends { id: string }>({
  entries,
  renderEntry,
  xstyle,
  itemXstyle,
}: DirectoryListProps<Entry>) {
  return entries.length ? (
    <List xstyle={[styles.list, xstyle]}>
      {entries.map((entry) => (
        <ListItem key={entry.id} xstyle={itemXstyle}>
          {renderEntry(entry)}
        </ListItem>
      ))}
    </List>
  ) : null
}

export function DirectoryEmpty({ children }: { children: string }) {
  return <Text xstyle={directoryStyles.meta}>{children}</Text>
}

export function DirectoryStatus({ children }: { children: string }) {
  return <output {...stylex.props(directoryStyles.meta)}>{children}</output>
}

export function DirectoryGroup({
  name,
  children,
}: {
  name: string
  children: ReactNode
}) {
  return (
    <Stack xstyle={directoryStyles.tight}>
      <h3 {...stylex.props(styles.groupTitle)}>{name}</h3>
      {children}
    </Stack>
  )
}

export function DirectoryLink({
  href,
  children,
}: {
  href: string
  children: ReactNode
}) {
  return (
    <a
      data-block-hover="link"
      {...stylex.props(styles.action, styles.link)}
      href={href}
    >
      {children}
    </a>
  )
}

export function DirectoryDisclosure({
  name,
  children,
}: {
  name: string
  children: ReactNode
}) {
  return (
    <details>
      <summary
        data-block-hover="control"
        {...stylex.props(styles.action, styles.summary)}
      >
        {name}
      </summary>
      <Stack xstyle={[directoryStyles.tight, styles.detailsBody]}>
        {children}
      </Stack>
    </details>
  )
}

interface DirectoryTableProps<Entry> {
  title: string
  entries: readonly Entry[]
  columns: readonly { label: string; render: (entry: Entry) => ReactNode }[]
}

export function DirectoryTable<Entry extends { id: string }>(
  props: DirectoryTableProps<Entry>,
) {
  return renderDirectoryTable(props)
}

export function renderDirectoryTable<Entry extends { id: string }>({
  title,
  entries,
  columns,
}: DirectoryTableProps<Entry>) {
  return entries.length ? (
    <Table aria-label={title} rowBorders>
      <TableHeader>
        <TableRow>
          {columns.map(({ label }) => (
            <TableHead key={label} scope="col" xstyle={styles.cell}>
              {label}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {entries.map((entry) => (
          <TableRow key={entry.id}>
            {columns.map(({ label, render }) => (
              <TableCell key={label} xstyle={styles.cell}>
                {render(entry)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ) : null
}

export function DirectoryDate({ value }: { value: string }) {
  return (
    <time dateTime={value}>
      {new Date(value).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      })}
    </time>
  )
}
