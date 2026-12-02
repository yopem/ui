import type { RegistryItem } from "@registry/schema"

import { basename } from "node:path"
import ts from "typescript-api"

function componentProps(source: string) {
  const script = /<script\b[^>]*>([\s\S]*?)<\/script>/.exec(source)?.[1] ?? ""

  const file = ts.createSourceFile(
    "component.ts",
    script,
    ts.ScriptTarget.Latest,
    true,
  )

  const props = new Map<
    string,
    { name: string; type: string; description: string }
  >()

  function visit(node: ts.Node) {
    if (ts.isPropertySignature(node) && node.type) {
      const name = node.name.getText(file)
      props.set(name, {
        name,
        type: node.type.getText(file),
        description: node.questionToken
          ? "Optional component property."
          : "Required component property.",
      })
    }

    ts.forEachChild(node, visit)
  }

  for (const statement of file.statements) {
    if (ts.isTypeAliasDeclaration(statement) && statement.name.text === "Props")
      visit(statement.type)
  }

  return [...props.values()]
}

export function getSvelteApi(item: RegistryItem, preview: string) {
  const barrel = item.files.find(
    (file) => file.path === `components/ui/${item.name}/index.ts`,
  )

  if (!barrel?.content) throw new Error(`Missing Svelte barrel: ${item.name}`)

  const parts = Array.from(
    barrel.content.matchAll(
      /export\s*\{\s*default as (\w+)\s*\}\s*from\s*["']\.\/([^"']+)["']/g,
    ),
    ([, name, path]) => {
      const content = item.files.find(
        (file) => basename(file.path) === path,
      )?.content

      if (!content)
        throw new Error(`Missing ${item.name} export ${name}: ${path}`)
      const inherited = /ComponentProps<typeof ([\w.]+)/.exec(content)?.[1]
      const element = /SvelteHTMLElements\["(\w+)"\]/.exec(content)?.[1]

      const description = inherited
        ? `Accepts Svelte props from ${inherited}.`
        : element
          ? `Accepts native ${element} attributes and events.`
          : `Import ${name} from the ${item.name} component directory.`

      return { name, description, props: componentProps(content) }
    },
  )

  if (!parts.length)
    throw new Error(`No public Svelte components in ${item.name}`)

  const install = [
    ...new Set([
      item.name,
      ...Array.from(
        preview.matchAll(
          /@registry\/providers\/ark-ui-svelte\/components\/ui\/([\w-]+)/g,
        ),
        (match) => match[1],
      ),
    ]),
  ]

  return {
    exports: parts,
    install,
    notes: [
      "Use the named exports from the installed Svelte component directory.",
      "In Astro, hydrate interactive examples with client:load on the Svelte parent component.",
    ],
  }
}
