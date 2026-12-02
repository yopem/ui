import type { RegistryItem } from "@registry/schema"

import { basename } from "node:path"
import ts from "typescript-api"

function componentProps(source: string) {
  const script = Array.from(
    source.matchAll(
      /<script\b(?:"[^"]*"|'[^']*'|[^'">])*?>([\s\S]*?)<\/script>/g,
    ),
    (match) => match[1],
  ).join("\n")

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

    if (ts.isTypeLiteralNode(node)) node.members.forEach(visit)

    if (ts.isIntersectionTypeNode(node) || ts.isUnionTypeNode(node))
      node.types.forEach(visit)
  }

  for (const statement of file.statements) {
    if (ts.isTypeAliasDeclaration(statement) && statement.name.text === "Props")
      visit(statement.type)

    if (ts.isVariableStatement(statement)) {
      for (const declaration of statement.declarationList.declarations) {
        if (
          declaration.type &&
          declaration.initializer &&
          ts.isCallExpression(declaration.initializer) &&
          declaration.initializer.expression.getText(file) === "$props"
        )
          visit(declaration.type)
      }
    }
  }

  return [...props.values()]
}

export function getSvelteApi(item: RegistryItem, preview: string) {
  if (item.categories.includes("blocks")) {
    const name = item.name
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("")

    const component = item.files.find(
      (file) => file.path === `components/blocks/${item.name}.svelte`,
    )

    if (!component?.content)
      throw new Error(`Missing Svelte block ${item.name}`)

    return {
      exports: [
        {
          name,
          description: item.description,
          props: componentProps(component.content),
        },
      ],
      install: [item.name],
      notes: [
        "Import the default component from the installed .svelte file.",
        "Replace example content and connect actions to your application.",
      ],
    }
  }

  if (item.type === "registry:hook") {
    const source = item.files.find((file) => file.path.startsWith("hooks/"))

    if (!source?.content)
      throw new Error(`Missing native hook source: ${item.name}`)

    const file = ts.createSourceFile(
      source.path,
      source.content,
      ts.ScriptTarget.Latest,
      true,
    )

    const exports = file.statements
      .filter(ts.isFunctionDeclaration)
      .filter((fn) =>
        fn.modifiers?.some(
          (modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
        ),
      )
      .map((fn) => ({
        name: fn.name?.text ?? "default",
        description: item.description,
        props: fn.parameters.map((param) => ({
          name: param.name.getText(file),
          type: param.type?.getText(file) ?? "inferred",
          description:
            param.initializer || param.questionToken
              ? "Optional argument."
              : "Required argument.",
        })),
      }))

    if (!exports.length)
      throw new Error(`Missing native hook export: ${item.name}`)

    return {
      exports,
      install: [item.name],
      notes: [
        "Import the function into a Svelte component script.",
        "Use the example to supply reactive inputs.",
      ],
    }
  }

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

  const module = ts.createSourceFile(
    barrel.path,
    barrel.content,
    ts.ScriptTarget.Latest,
    true,
  )

  for (const declaration of module.statements) {
    if (
      !ts.isExportDeclaration(declaration) ||
      !declaration.exportClause ||
      !ts.isNamedExports(declaration.exportClause)
    )
      continue

    const target =
      declaration.moduleSpecifier &&
      ts.isStringLiteral(declaration.moduleSpecifier)
        ? declaration.moduleSpecifier.text
        : item.name

    for (const specifier of declaration.exportClause.elements) {
      const name = specifier.name.text

      if (parts.some((part) => part.name === name)) continue

      const kind =
        declaration.isTypeOnly || specifier.isTypeOnly ? "Type" : "Export"

      parts.push({
        name,
        description: `${kind} from ${target}. Import ${name} from the ${item.name} entry point.`,
        props: [],
      })
    }
  }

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
