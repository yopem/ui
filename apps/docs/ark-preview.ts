import type { Plugin } from "vite"

import { basename } from "node:path"

const composition = {
  "card.tsx": [
    [
      "import { Flex }",
      'import { createListCollection } from "@ark-ui/react/select"\nimport { Flex }',
    ],
    [
      "function KitSelect() {",
      'const collection = createListCollection({ items: kitOptions })\n\nconst defaultEquipment = ["birdwatching"]\n\nfunction KitSelect() {',
    ],
    [
      'defaultValue="birdwatching" items={kitOptions}',
      "defaultValue={defaultEquipment} collection={collection}",
    ],
    [
      "kitOptions.map(({ label, value }) => (",
      "collection.items.map((item) => (",
    ],
    [
      "key={value} value={value}>\n            {label}",
      "key={item.value} item={item}>\n            {item.label}",
    ],
  ],
  "table.tsx": [
    [
      /<Box\s+render=\{<span \/>\}\s+aria-hidden="true"\s+xstyle=\{(styles\.span\d*)\}\s+\/>/g,
      '<Box asChild aria-hidden="true" xstyle={$1}>\n                  <span />\n                </Box>',
    ],
  ],
  "status-updates.tsx": [
    [
      /<Box render=\{<span aria-hidden="true" \/>\}>([^<]+)<\/Box>/,
      '<Box asChild>\n              <span aria-hidden="true">$1</span>\n            </Box>',
    ],
  ],
} satisfies Record<string, [RegExp | string, string][]>

const compositionByFile: ReadonlyMap<string, [RegExp | string, string][]> =
  new Map(Object.entries(composition))

export function arkSource(file: string, source: string) {
  let result = source
    .replaceAll(
      '"@registry/providers/base-ui/components/ui/',
      '"@registry/providers/ark-ui/components/ui/',
    )
    .replaceAll(
      '"@registry/components/ui/input-group"',
      '"@registry/ark-preview-generated/input-group"',
    )

  const name = basename(file)

  if (name === "sidebar.tsx") {
    const next = result.replace(
      /<SidebarInset\s+render=\{(<section[^\n]+) \/>\}\s+xstyle=\{styles\.inset\}\s*>\n([\s\S]+?)\n {6}<\/SidebarInset>/,
      (_, section: string, children: string) =>
        `<SidebarInset asChild xstyle={styles.inset}>\n        ${section}>\n${children.replace(/^ {8}/gm, "          ")}\n        </section>\n      </SidebarInset>`,
    )

    if (next === result) throw new Error(`Cannot adapt Ark preview: ${file}`)
    result = next
  }

  for (const [base, ark] of compositionByFile.get(name) ?? []) {
    const next = result.replace(base, ark)

    if (next === result) throw new Error(`Cannot adapt Ark preview: ${file}`)
    result = next
  }

  return result
}

export function arkPreview(): Plugin {
  return {
    name: "ark-preview",
    enforce: "pre",
    transform(code, id) {
      const [file = id, query] = id.split("?", 2)
      const params = new URLSearchParams(query)
      const raw = params.has("ark-preview-source")

      if (!raw && !params.has("ark-preview")) return

      const source = arkSource(file, code)

      return raw
        ? `export default ${JSON.stringify(source)}`
        : source.replaceAll(
            /"(\.\/(?:message-demo-parts|message-examples\/basic-conversation))"/g,
            '"$1.tsx?ark-preview"',
          )
    },
  }
}
