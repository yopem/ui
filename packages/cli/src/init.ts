import { readFile, realpath } from "node:fs/promises"
import { join, relative, resolve } from "node:path"
import { intersects, subset, validRange } from "semver"
import ts from "typescript-api"

import type { Guidance } from "./guidance.js"
import type {
  FileChange,
  InstallOptions,
  JsonObject,
  JsonValue,
} from "./install.js"

import { designGuidance, isGuidance } from "./guidance.js"
import {
  applyInstall,
  existingFile,
  isRecord,
  isString,
  planInstall,
  resolveInitPaths,
  resolveInitProvider,
  mapTargetPath,
  mapImportPath,
  writeFiles,
} from "./install.js"
import {
  isPackageName,
  packageRunner,
  pendingDependencies,
  workspaceRoot,
} from "./project.js"

type Framework =
  | "vite"
  | "tanstack-router"
  | "tanstack-start"
  | "react-router"
  | "next"
  | "astro"
  | "sveltekit"

interface SharedUI {
  name: string
  source: string
  sourceRoot: "." | "src"
  aliases: Record<string, string[]>
}

interface RootImports {
  css: string
  tokens: string
  lib: string
}

interface Edit {
  start: number
  end: number
  text: string
}

export interface InitResult {
  framework: Framework
  configured: number
  warnings?: string[]
  preview?: {
    files: {
      path: string
      action: "write" | "skip" | "delete" | "conflict"
      reason?: string
    }[]
    dependencies: {
      cwd: string
      dependencies: string[]
      devDependencies: string[]
    }[]
    prerequisites: string[]
  }
}

export interface InitOptions extends InstallOptions {
  framework?: Framework
  ui?: string
  guidance?: Guidance
}

function object<Value>(value: Value | JsonObject): value is JsonObject {
  return isRecord(value)
}

function applyEdits(source: string, edits: Edit[]) {
  const sorted = edits.sort(
    (left, right) =>
      right.start - left.start ||
      Number(left.text === ",") - Number(right.text === ","),
  )

  for (const [index, edit] of sorted.entries()) {
    if (edit.start < 0 || edit.end < edit.start || edit.end > source.length) {
      throw new Error("Invalid configuration edit")
    }

    if (index && edit.end > sorted[index - 1].start) {
      throw new Error("Overlapping configuration edits")
    }

    source = source.slice(0, edit.start) + edit.text + source.slice(edit.end)
  }

  return source
}

function hasParseErrors(source: ts.SourceFile) {
  return (
    "parseDiagnostics" in source &&
    Array.isArray(source.parseDiagnostics) &&
    source.parseDiagnostics.length > 0
  )
}

function parsed(path: string, content: string) {
  const kind = /\.(?:js|mjs|cjs)$/.test(path)
    ? ts.ScriptKind.JS
    : path.endsWith(".tsx")
      ? ts.ScriptKind.TSX
      : ts.ScriptKind.TS

  const source = ts.createSourceFile(
    path,
    content,
    ts.ScriptTarget.Latest,
    true,
    kind,
  )

  if (hasParseErrors(source)) {
    throw new Error(`Cannot parse ${path}`)
  }

  return source
}

function sameSyntax(left: ts.Node, right: ts.Node): boolean {
  if (left.kind !== right.kind) return false

  if (
    ts.isIdentifier(left) &&
    ts.isIdentifier(right) &&
    left.text !== right.text
  )
    return false

  if (
    ts.isLiteralExpression(left) &&
    ts.isLiteralExpression(right) &&
    left.text !== right.text
  )
    return false
  const leftChildren: ts.Node[] = []
  const rightChildren: ts.Node[] = []
  ts.forEachChild(left, (child) => {
    leftChildren.push(child)
  })
  ts.forEachChild(right, (child) => {
    rightChildren.push(child)
  })

  return (
    leftChildren.length === rightChildren.length &&
    leftChildren.every((child, index) =>
      sameSyntax(child, rightChildren[index]),
    )
  )
}

function property(node: ts.ObjectLiteralExpression, name: string) {
  if (node.properties.some(ts.isSpreadAssignment)) {
    throw new Error("Cannot safely edit a configuration object with spreads")
  }

  return node.properties.find(
    (entry): entry is ts.PropertyAssignment =>
      ts.isPropertyAssignment(entry) &&
      (ts.isIdentifier(entry.name) || ts.isStringLiteral(entry.name)) &&
      entry.name.text === name,
  )
}

function objectValue(entry: ts.PropertyAssignment | undefined, path: string) {
  if (!entry || !ts.isObjectLiteralExpression(entry.initializer)) {
    throw new Error(`Unsupported configuration in ${path}`)
  }

  return entry.initializer
}

function configObject(source: ts.SourceFile, path: string) {
  const assignment = source.statements.find(ts.isExportAssignment)

  if (!assignment)
    throw new Error(`Expected a default configuration in ${path}`)
  let expression: ts.Expression = assignment.expression

  if (ts.isIdentifier(expression)) {
    const declaration = source.statements
      .filter(ts.isVariableStatement)
      .flatMap((statement) => [...statement.declarationList.declarations])
      .find(
        (entry) => entry.name.getText(source) === expression.getText(source),
      )

    if (!declaration?.initializer) {
      throw new Error(`Unsupported configuration in ${path}`)
    }

    expression = declaration.initializer
  }

  if (ts.isCallExpression(expression)) expression = expression.arguments[0]!

  if (!expression || !ts.isObjectLiteralExpression(expression)) {
    throw new Error(`Unsupported configuration in ${path}`)
  }

  return expression
}

function addProperty(
  source: ts.SourceFile,
  target: ts.ObjectLiteralExpression,
  text: string,
  edits: Edit[],
) {
  const close = target.getEnd() - 1
  const last = target.properties.at(-1)

  if (
    last &&
    !/^\s*,/.test(source.text.slice(last.end, close)) &&
    !edits.some((edit) => edit.start === last.end && edit.text === ",")
  ) {
    edits.push({ start: last.end, end: last.end, text: "," })
  }

  const inserted = edits.find(
    (edit) => edit.start === close && edit.end === close && edit.text !== ",",
  )

  if (inserted) inserted.text = `${inserted.text.trimEnd()},\n  ${text}\n`
  else edits.push({ start: close, end: close, text: `\n  ${text}\n` })
}

function addArrayEntries(
  source: ts.SourceFile,
  target: ts.ArrayLiteralExpression,
  values: string[],
  edits: Edit[],
) {
  const start = target.getStart(source) + 1
  edits.push({
    start,
    end: start,
    text: `\n    ${values.join(",\n    ")}${target.elements.length ? "," : ""}\n`,
  })
}

function addAlias(
  source: ts.SourceFile,
  config: ts.ObjectLiteralExpression,
  path: string,
  edits: Edit[],
  sourceRoot: "." | "src" = "src",
) {
  const resolve = property(config, "resolve")

  if (!resolve) {
    addProperty(
      source,
      config,
      'resolve: { alias: { "@": yopemSource } }',
      edits,
    )

    return
  }

  const resolution = objectValue(resolve, path)
  const alias = property(resolution, "alias")

  if (!alias) {
    addProperty(source, resolution, 'alias: { "@": yopemSource }', edits)

    return
  }

  const aliases = objectValue(alias, path)
  const current = property(aliases, "@")

  if (!current) {
    addProperty(source, aliases, '"@": yopemSource', edits)

    return
  }

  const value = current.initializer.getText(source)

  const declaration = ts.isIdentifier(current.initializer)
    ? source.statements
        .filter(ts.isVariableStatement)
        .flatMap((statement) => [...statement.declarationList.declarations])
        .find((entry) => entry.name.getText(source) === value)
    : undefined

  const destination = declaration?.initializer?.getText(source) ?? value

  if (
    !(sourceRoot === "src"
      ? /["'](?:\.\/)?src(?:\/|["'])/.test(destination)
      : /["']\.\/?["']/.test(destination)) &&
    value !== "yopemSource"
  ) {
    throw new Error(`Incompatible @ alias in ${path}`)
  }

  const aliasValue = declaration?.initializer ?? current.initializer

  if (
    ts.isStringLiteral(aliasValue) &&
    (sourceRoot === "src"
      ? /^(?:\.\/)?src\/?$/.test(aliasValue.text)
      : /^\.\/?$/.test(aliasValue.text))
  ) {
    edits.push({
      start: current.initializer.getStart(source),
      end: current.initializer.end,
      text: "yopemSource",
    })
  }
}

function moduleConfig(source: ts.SourceFile, path: string) {
  if (source.statements.some(ts.isExportAssignment))
    return configObject(source, path)

  const exported = source.statements
    .filter(ts.isExpressionStatement)
    .map((statement) => statement.expression)
    .find(
      (expression): expression is ts.BinaryExpression =>
        ts.isBinaryExpression(expression) &&
        expression.left.getText(source) === "module.exports",
    )

  if (!exported || !ts.isObjectLiteralExpression(exported.right))
    throw new Error(`Unsupported configuration in ${path}`)

  return exported.right
}

function isConfigExport(statement: ts.Statement, source: ts.SourceFile) {
  return (
    ts.isExportAssignment(statement) ||
    (ts.isExpressionStatement(statement) &&
      ts.isBinaryExpression(statement.expression) &&
      statement.expression.left.getText(source) === "module.exports")
  )
}

function staticLiteral(node: ts.Expression): boolean {
  if (
    ts.isStringLiteral(node) ||
    ts.isNumericLiteral(node) ||
    node.kind === ts.SyntaxKind.TrueKeyword ||
    node.kind === ts.SyntaxKind.FalseKeyword ||
    node.kind === ts.SyntaxKind.NullKeyword
  )
    return true

  if (ts.isArrayLiteralExpression(node))
    return node.elements.every((element) => staticLiteral(element))

  if (ts.isObjectLiteralExpression(node))
    return node.properties.every(
      (entry) =>
        ts.isPropertyAssignment(entry) &&
        (ts.isIdentifier(entry.name) || ts.isStringLiteral(entry.name)) &&
        staticLiteral(entry.initializer),
    )

  return false
}

function migrateBabel(
  content: string,
  path: string,
  tokenPath = "src/styles/tokens.stylex.ts",
) {
  if (path === ".babelrc" || path === ".babelrc.json") {
    const config: unknown = JSON.parse(content)

    if (
      !object(config) ||
      Object.keys(config).some((key) => key !== "plugins" && key !== "presets")
    )
      throw new Error(`Unsupported Babel config in ${path}`)
    const parsedConfig = config

    function entries(name: string) {
      const values = parsedConfig[name]

      if (values === undefined) return []

      if (!Array.isArray(values))
        throw new Error(`Unsupported Babel config in ${path}`)

      return values.flatMap((value) => {
        if (value === "@stylexjs/babel-plugin") return []

        if (Array.isArray(value) && value[0] === "@stylexjs/babel-plugin") {
          const options: JsonValue | undefined = value[1]

          if (
            options !== undefined &&
            (!object(options) ||
              Object.keys(options).some((key) => key !== "runtimeInjection") ||
              options.runtimeInjection !== false)
          )
            throw new Error(`Unsupported Babel config in ${path}`)

          return []
        }

        return [JSON.stringify(value)]
      })
    }

    return { plugins: entries("plugins"), presets: entries("presets") }
  }

  const source = parsed(path, content)
  const config = moduleConfig(source, path)

  const names = config.properties.map((entry) =>
    ts.isPropertyAssignment(entry) &&
    (ts.isIdentifier(entry.name) || ts.isStringLiteral(entry.name))
      ? entry.name.text
      : "",
  )

  if (names.some((name) => name !== "plugins" && name !== "presets"))
    throw new Error(`Unsupported Babel config in ${path}`)

  const legacy =
    content.includes("function expandLocalSpreads(") &&
    content.includes(`/${tokenPath}`)

  if (
    !legacy &&
    source.statements.some((statement) => !isConfigExport(statement, source))
  )
    throw new Error(`Unsupported Babel config in ${path}`)

  const entries = (name: string) => {
    const value = property(config, name)

    if (!value) return []

    if (!ts.isArrayLiteralExpression(value.initializer))
      throw new Error(`Unsupported Babel config in ${path}`)

    return value.initializer.elements.flatMap((entry) => {
      const plugin = ts.isArrayLiteralExpression(entry)
        ? entry.elements[0]
        : entry

      if (
        name === "plugins" &&
        plugin &&
        ts.isStringLiteral(plugin) &&
        plugin.text === "@stylexjs/babel-plugin"
      ) {
        if (!legacy && ts.isArrayLiteralExpression(entry)) {
          const options = entry.elements[1]

          if (
            options &&
            (!ts.isObjectLiteralExpression(options) ||
              options.properties.some(
                (setting) =>
                  !ts.isPropertyAssignment(setting) ||
                  !(
                    ts.isIdentifier(setting.name) ||
                    ts.isStringLiteral(setting.name)
                  ) ||
                  setting.name.text !== "runtimeInjection" ||
                  setting.initializer.kind !== ts.SyntaxKind.FalseKeyword,
              ))
          )
            throw new Error(`Unsupported Babel config in ${path}`)
        }

        return []
      }

      if (
        name === "plugins" &&
        legacy &&
        ts.isIdentifier(plugin) &&
        plugin.text === "expandLocalSpreads"
      )
        return []

      if (!staticLiteral(entry))
        throw new Error(`Unsupported Babel config in ${path}`)

      return [entry.getText(source)]
    })
  }

  return { plugins: entries("plugins"), presets: entries("presets") }
}

function migratePostcss(content: string, path: string) {
  const source = parsed(path, content)
  const config = moduleConfig(source, path)

  if (
    source.statements.some(
      (statement) =>
        !isConfigExport(statement, source) &&
        !(
          ts.isVariableStatement(statement) &&
          statement.getText(source) ===
            'const babelConfig = require("./babel.config.cjs")' &&
          content.includes('"@stylexjs/postcss-plugin"')
        ),
    )
  )
    throw new Error(`Unsupported PostCSS config in ${path}`)

  if (
    config.properties.some(
      (entry) =>
        !ts.isPropertyAssignment(entry) ||
        !(ts.isIdentifier(entry.name) || ts.isStringLiteral(entry.name)) ||
        entry.name.text !== "plugins",
    )
  )
    throw new Error(`Unsupported PostCSS config in ${path}`)
  const plugins = property(config, "plugins")?.initializer

  if (plugins && ts.isArrayLiteralExpression(plugins)) {
    return plugins.elements.map((entry) => {
      if (ts.isStringLiteral(entry))
        return `yopemCreateRequire(import.meta.url)(${JSON.stringify(entry.text)})()`

      if (!ts.isCallExpression(entry))
        throw new Error(`Unsupported PostCSS config in ${path}`)

      const factory = ts.isCallExpression(entry.expression)
        ? entry.expression
        : entry

      if (
        !ts.isIdentifier(factory.expression) ||
        factory.expression.text !== "require" ||
        factory.arguments.length !== 1 ||
        !ts.isStringLiteral(factory.arguments[0]) ||
        (factory === entry && entry.arguments.length !== 1) ||
        (factory !== entry &&
          (entry.arguments.length !== 1 || !staticLiteral(entry.arguments[0])))
      )
        throw new Error(`Unsupported PostCSS config in ${path}`)

      const options =
        factory === entry ? "" : entry.arguments[0].getText(source)

      return `yopemCreateRequire(import.meta.url)(${JSON.stringify(factory.arguments[0].text)})(${options})`
    })
  }

  if (!plugins || !ts.isObjectLiteralExpression(plugins))
    throw new Error(`Unsupported PostCSS config in ${path}`)

  return plugins.properties.flatMap((entry) => {
    if (
      !ts.isPropertyAssignment(entry) ||
      !(ts.isIdentifier(entry.name) || ts.isStringLiteral(entry.name))
    )
      throw new Error(`Unsupported PostCSS config in ${path}`)
    const name = entry.name.text

    if (name === "@stylexjs/postcss-plugin") {
      if (
        !content.includes(
          'const babelConfig = require("./babel.config.cjs")',
        ) &&
        (!ts.isObjectLiteralExpression(entry.initializer) ||
          entry.initializer.properties.length > 0)
      )
        throw new Error(`Unsupported PostCSS config in ${path}`)

      return []
    }

    if (entry.initializer.kind === ts.SyntaxKind.FalseKeyword) return []

    if (!staticLiteral(entry.initializer))
      throw new Error(`Unsupported PostCSS config in ${path}`)

    const options =
      entry.initializer.kind === ts.SyntaxKind.TrueKeyword
        ? ""
        : entry.initializer.getText(source)

    return [
      `yopemCreateRequire(import.meta.url)(${JSON.stringify(name)})(${options})`,
    ]
  })
}

function babelPlugin(presets = false) {
  return `babel({ plugins: yopemBabelPlugins${presets ? ", presets: yopemBabelPresets" : ""} })`
}

function stylexSetup(
  babelPlugins: string[] = [],
  babelPresets: string[] = [],
  shared?: SharedUI,
  directories: string[] = [],
  sourceRoot: "." | "src" = "src",
) {
  return `import babel from "@rolldown/plugin-babel"
import { createRequire as yopemCreateRequire } from "node:module"
import { fileURLToPath as yopemFileURLToPath } from "node:url"

const yopemSource = yopemFileURLToPath(new URL(${JSON.stringify(sourceRoot === "src" ? "./src" : ".")}, import.meta.url))${shared ? `\nconst yopemUISource = yopemFileURLToPath(new URL(${JSON.stringify(shared.source)}, import.meta.url))` : ""}
const yopemBabelPlugins = [${babelPlugins.join(", ")}${babelPlugins.length ? ", " : ""}["@stylexjs/babel-plugin", {
  aliases: { "@/*": [yopemSource + "/*"]${
    shared
      ? `, ${JSON.stringify(`${shared.name}/*`)}: [yopemUISource + "/*"]` +
        Object.entries(shared.aliases)
          .map(
            ([name, targets]) =>
              `, ${JSON.stringify(name)}: [yopemFileURLToPath(new URL(${JSON.stringify(targets[0])}, import.meta.url))]`,
          )
          .join("")
      : ""
  } },
  dev: process.env.NODE_ENV !== "production",
  runtimeInjection: false,
  treeshakeCompensation: true,
  unstable_moduleResolution: { type: "commonJS" },
}]]${babelPresets.length ? `\nconst yopemBabelPresets = [${babelPresets.join(", ")}]` : ""}
const yopemPostcssPlugin = yopemCreateRequire(import.meta.url)("@stylexjs/postcss-plugin")({
  cwd: yopemFileURLToPath(new URL(".", import.meta.url)),
  include: ["src/**/*.{js,jsx,ts,tsx}", "app/**/*.{js,jsx,ts,tsx}"${directories.map((path) => `, ${JSON.stringify(path)}`).join("")}${shared?.sourceRoot === "src" ? ', yopemUISource + "/**/*.{js,jsx,ts,tsx}"' : ""}],
  babelConfig: {
    babelrc: false,
    parserOpts: { plugins: ["typescript", "jsx"] },
    plugins: yopemBabelPlugins,${babelPresets.length ? "\n    presets: yopemBabelPresets," : ""}
  },
  useCSSLayers: true,
})
if (typeof yopemPostcssPlugin?.postcssPlugin !== "string")
  throw new Error("Invalid StyleX PostCSS plugin")
`
}

function hasYopemStylexConfig(content: string) {
  return content.includes("babel({ plugins: yopemBabelPlugins")
}

function addStylexPostcss(
  source: ts.SourceFile,
  config: ts.ObjectLiteralExpression,
  path: string,
  edits: Edit[],
  existingPlugins: string[],
) {
  const css = property(config, "css")

  if (css) {
    const options = objectValue(css, path)
    const postcss = property(options, "postcss")

    if (postcss) {
      const plugins = property(objectValue(postcss, path), "plugins")

      if (!plugins || !ts.isArrayLiteralExpression(plugins.initializer))
        throw new Error(`Unsupported PostCSS config in ${path}`)
      addArrayEntries(
        source,
        plugins.initializer,
        ["yopemPostcssPlugin", ...existingPlugins],
        edits,
      )

      return
    }

    addProperty(
      source,
      options,
      `postcss: { plugins: [yopemPostcssPlugin${existingPlugins.map((plugin) => `, ${plugin}`).join("")}] }`,
      edits,
    )
  } else {
    addProperty(
      source,
      config,
      `css: { postcss: { plugins: [yopemPostcssPlugin${existingPlugins.map((plugin) => `, ${plugin}`).join("")}] } }`,
      edits,
    )
  }
}

function stripLegacyConfig(content: string, path: string) {
  const legacyImport = 'import yopemBabelConfig from "./babel.config.cjs"'

  if (!content.includes(legacyImport)) return content
  const source = parsed(path, content)
  const pluginText = "babel({ plugins: yopemBabelConfig.plugins })"
  const config = configObject(source, path)

  const vite = path.startsWith("astro.config")
    ? objectValue(property(config, "vite"), path)
    : config

  const plugins = property(vite, "plugins")?.initializer

  if (!plugins || !ts.isArrayLiteralExpression(plugins))
    throw new Error(`Unsupported legacy configuration in ${path}`)

  const index = plugins.elements.findIndex(
    (entry) => entry.getText(source) === pluginText,
  )

  if (index < 0) throw new Error(`Unsupported legacy configuration in ${path}`)
  const entry = plugins.elements[index]
  const previous = plugins.elements[index - 1]
  const next = plugins.elements[index + 1]

  const edits: Edit[] = [
    {
      start: previous && !next ? previous.end : entry.getStart(source),
      end: next ? next.getStart(source) : entry.end,
      text: "",
    },
  ]

  for (const statement of source.statements) {
    if (
      ts.isImportDeclaration(statement) &&
      ts.isStringLiteral(statement.moduleSpecifier) &&
      ["@rolldown/plugin-babel", "./babel.config.cjs", "node:url"].includes(
        statement.moduleSpecifier.text,
      )
    )
      edits.push({
        start: statement.getStart(source),
        end: statement.end,
        text: "",
      })

    if (
      ts.isVariableStatement(statement) &&
      statement.declarationList.declarations.some(
        (declaration) => declaration.name.getText(source) === "yopemSource",
      )
    )
      edits.push({
        start: statement.getStart(source),
        end: statement.end,
        text: "",
      })
  }

  if (edits.length !== 5)
    throw new Error(`Unsupported legacy configuration in ${path}`)

  return applyEdits(content, edits)
}

function viteConfig(
  content: string,
  path: string,
  babelConfig: ReturnType<typeof migrateBabel>,
  postcssPlugins: string[],
  shared?: SharedUI,
  directories: string[] = [],
  sourceRoot: "." | "src" = "src",
) {
  content = stripLegacyConfig(content, path)

  if (content.includes("stylex.vite(") || hasYopemStylexConfig(content)) {
    if (
      shared &&
      (!Object.keys(shared.aliases).every((alias) =>
        content.includes(JSON.stringify(alias)),
      ) ||
        !content.includes(JSON.stringify(shared.source)))
    )
      throw new Error(
        `Existing StyleX configuration targets a different UI package in ${path}`,
      )

    if (!content.includes('"@":') && !content.includes("'@':")) {
      throw new Error(`Existing StyleX configuration lacks @ alias in ${path}`)
    }

    if (
      !hasYopemStylexConfig(content) ||
      !content.includes("plugins: [yopemPostcssPlugin")
    ) {
      throw new Error(`Incomplete Yopem build configuration in ${path}`)
    }

    return content
  }

  const source = parsed(path, content)
  const config = configObject(source, path)
  const plugins = property(config, "plugins")
  const entries = [babelPlugin(babelConfig.presets.length > 0)]
  const edits: Edit[] = []

  if (plugins) {
    if (!ts.isArrayLiteralExpression(plugins.initializer)) {
      throw new Error(`Unsupported plugins configuration in ${path}`)
    }

    addArrayEntries(source, plugins.initializer, entries, edits)
  } else {
    addProperty(source, config, `plugins: [${entries.join(", ")}]`, edits)
  }

  addAlias(source, config, path, edits, sourceRoot)
  addStylexPostcss(source, config, path, edits, postcssPlugins)
  edits.push({
    start: 0,
    end: 0,
    text: stylexSetup(
      babelConfig.plugins,
      babelConfig.presets,
      shared,
      directories,
      sourceRoot,
    ),
  })

  return applyEdits(content, edits)
}

function astroConfig(
  content: string,
  path: string,
  babelConfig: ReturnType<typeof migrateBabel>,
  postcssPlugins: string[],
  shared?: SharedUI,
  directories: string[] = [],
  sourceRoot: "." | "src" = "src",
) {
  content = stripLegacyConfig(content, path)
  const source = parsed(path, content)

  const reactImport = source.statements.find(
    (statement): statement is ts.ImportDeclaration =>
      ts.isImportDeclaration(statement) &&
      ts.isStringLiteral(statement.moduleSpecifier) &&
      statement.moduleSpecifier.text === "@astrojs/react",
  )

  if (reactImport && !reactImport.importClause?.name) {
    throw new Error(`Unsupported React integration import in ${path}`)
  }

  const reactName = reactImport?.importClause?.name?.text ?? "react"

  if (content.includes("react()") && !reactImport) {
    throw new Error(`Unknown react() integration in ${path}`)
  }

  const alreadyConfigured =
    hasYopemStylexConfig(content) && content.includes(`${reactName}()`)

  if (alreadyConfigured) {
    if (
      shared &&
      (!Object.keys(shared.aliases).every((alias) =>
        content.includes(JSON.stringify(alias)),
      ) ||
        !content.includes(JSON.stringify(shared.source)))
    )
      throw new Error(
        `Existing StyleX configuration targets a different UI package in ${path}`,
      )

    if (!content.includes('"@":') && !content.includes("'@':")) {
      throw new Error(`Existing StyleX configuration lacks @ alias in ${path}`)
    }

    if (!content.includes("plugins: [yopemPostcssPlugin")) {
      throw new Error(`Incomplete Yopem build configuration in ${path}`)
    }

    return content
  }

  if (content.includes("stylex.vite(")) {
    throw new Error(`Incomplete Yopem build configuration in ${path}`)
  }

  const config = configObject(source, path)
  const edits: Edit[] = []
  const integrations = property(config, "integrations")

  if (integrations) {
    if (!ts.isArrayLiteralExpression(integrations.initializer)) {
      throw new Error(`Unsupported integrations in ${path}`)
    }

    if (!content.includes(`${reactName}()`)) {
      addArrayEntries(
        source,
        integrations.initializer,
        [`${reactName}()`],
        edits,
      )
    }
  } else {
    addProperty(source, config, `integrations: [${reactName}()]`, edits)
  }

  const vite = property(config, "vite")

  if (!vite) {
    addProperty(
      source,
      config,
      `vite: { resolve: { alias: { "@": yopemSource } }, plugins: [${babelPlugin(babelConfig.presets.length > 0)}], css: { postcss: { plugins: [yopemPostcssPlugin${postcssPlugins.map((plugin) => `, ${plugin}`).join("")}] } } }`,
      edits,
    )
  } else {
    const nested = objectValue(vite, path)
    addAlias(source, nested, path, edits, sourceRoot)
    addStylexPostcss(source, nested, path, edits, postcssPlugins)
    const plugins = property(nested, "plugins")

    if (plugins) {
      if (!ts.isArrayLiteralExpression(plugins.initializer)) {
        throw new Error(`Unsupported Vite plugins in ${path}`)
      }

      addArrayEntries(
        source,
        plugins.initializer,
        [babelPlugin(babelConfig.presets.length > 0)],
        edits,
      )
    } else {
      addProperty(
        source,
        nested,
        `plugins: [${babelPlugin(babelConfig.presets.length > 0)}]`,
        edits,
      )
    }
  }

  edits.push({
    start: 0,
    end: 0,
    text: `${reactImport ? "" : 'import react from "@astrojs/react"\n'}${stylexSetup(babelConfig.plugins, babelConfig.presets, shared, directories, sourceRoot)}`,
  })

  return applyEdits(content, edits)
}

function tsconfig(content: string, path: string, sourceRoot: "." | "src") {
  const aliasTarget = sourceRoot === "src" ? "./src/*" : "./*"
  const source = ts.parseJsonText(path, content)

  if (hasParseErrors(source)) throw new Error(`Cannot parse ${path}`)
  const root = source.statements[0]

  if (
    !root ||
    !ts.isExpressionStatement(root) ||
    !ts.isObjectLiteralExpression(root.expression)
  ) {
    throw new Error(`Unsupported ${path}`)
  }

  const edits: Edit[] = []
  const config = root.expression
  const compiler = property(config, "compilerOptions")

  if (!compiler) {
    addProperty(
      source,
      config,
      `"compilerOptions": { "noEmit": true, "allowImportingTsExtensions": true, "paths": { "@/*": [${JSON.stringify(aliasTarget)}] } }`,
      edits,
    )
  } else {
    const options = objectValue(compiler, path)

    for (const name of ["noEmit", "allowImportingTsExtensions"]) {
      const current = property(options, name)

      if (!current) addProperty(source, options, `"${name}": true`, edits)
      else if (current.initializer.kind !== ts.SyntaxKind.TrueKeyword) {
        throw new Error(`Incompatible ${name} in ${path}`)
      }
    }

    const baseUrl = property(options, "baseUrl")

    if (
      baseUrl &&
      (!ts.isStringLiteral(baseUrl.initializer) ||
        ![".", "./"].includes(baseUrl.initializer.text))
    ) {
      throw new Error(`Incompatible baseUrl in ${path}`)
    }

    const paths = property(options, "paths")

    if (!paths) {
      addProperty(
        source,
        options,
        `"paths": { "@/*": [${JSON.stringify(aliasTarget)}] }`,
        edits,
      )
    } else {
      const aliases = objectValue(paths, path)
      const alias = property(aliases, "@/*")

      if (!alias) {
        addProperty(
          source,
          aliases,
          `"@/*": [${JSON.stringify(aliasTarget)}]`,
          edits,
        )
      } else if (
        !ts.isArrayLiteralExpression(alias.initializer) ||
        alias.initializer.elements.length !== 1 ||
        !ts.isStringLiteral(alias.initializer.elements[0]) ||
        ![aliasTarget, aliasTarget.slice(2)].includes(
          alias.initializer.elements[0].text,
        )
      ) {
        throw new Error(`Incompatible @/* alias in ${path}`)
      }
    }
  }

  return applyEdits(content, edits)
}

function reactEntry(content: string, path: string, imports: RootImports) {
  if (content.includes("themeMarker") || content.includes("rootStyles.html")) {
    if (
      !content.includes(`"${imports.css}"`) ||
      !content.includes("rootStyles.html") ||
      !content.includes('dataset.theme = "light"')
    ) {
      throw new Error(`Incomplete Yopem root styles in ${path}`)
    }

    return content
  }

  const source = parsed(path, content)
  const declarations = source.statements.filter(ts.isImportDeclaration)

  if (!declarations.length) throw new Error(`No React imports in ${path}`)
  const last = declarations.at(-1)!

  return applyEdits(content, [
    {
      start: 0,
      end: 0,
      text: `import "${imports.css}"\nimport * as stylex from "@stylexjs/stylex"\nimport { lightTheme, rootStyles, themeMarker } from "${imports.tokens}"\n`,
    },
    {
      start: last.end,
      end: last.end,
      text: '\n\nconst yopemRoot = stylex.props(themeMarker, lightTheme, rootStyles.html)\ndocument.documentElement.classList.add(...(yopemRoot.className ?? "").split(" ").filter(Boolean))\ndocument.documentElement.dataset.theme = "light"\n',
    },
  ])
}

function jsxLayout(
  content: string,
  path: string,
  framework: "next" | "tanstack-start" | "react-router",
  imports: RootImports,
) {
  if (content.includes("stylexProps(") || content.includes("rootStyles.html")) {
    if (
      !content.includes(`"${imports.css}"`) ||
      !content.includes("rootStyles.html") ||
      !content.includes("rootStyles.body")
    ) {
      throw new Error(`Incomplete Yopem layout in ${path}`)
    }

    return content
  }

  const source = parsed(path, content)

  const elements: Record<"html" | "body" | "head", ts.JsxOpeningElement[]> = {
    html: [],
    body: [],
    head: [],
  }

  function visit(node: ts.Node): void {
    if (ts.isJsxOpeningElement(node)) {
      const tag = node.tagName.getText(source)

      if (tag === "html" || tag === "body" || tag === "head") {
        elements[tag].push(node)
      }
    }

    ts.forEachChild(node, visit)
  }

  visit(source)

  if (
    elements.html.length !== 1 ||
    elements.body.length !== 1 ||
    (framework === "tanstack-start" && elements.head.length !== 1)
  ) {
    throw new Error(
      `Expected one html/body root${framework === "tanstack-start" ? "/head" : ""} in ${path}`,
    )
  }

  const edits: Edit[] = []

  for (const tag of ["html", "body"] as const) {
    const opening = elements[tag][0]

    if (opening.attributes.properties.some(ts.isJsxSpreadAttribute)) {
      throw new Error(`Unsupported ${tag} props spread in ${path}`)
    }

    const original = opening.getText(source)

    const className = opening.attributes.properties.find(
      (attribute): attribute is ts.JsxAttribute =>
        ts.isJsxAttribute(attribute) &&
        attribute.name.getText(source) === "className",
    )

    let existing = "undefined"
    let next = original

    if (className) {
      const initializer = className.initializer

      if (initializer && ts.isStringLiteral(initializer)) {
        existing = JSON.stringify(initializer.text)
      } else if (
        initializer &&
        ts.isJsxExpression(initializer) &&
        initializer.expression
      ) {
        existing = initializer.expression.getText(source)
      } else {
        throw new Error(`Unsupported root className in ${path}`)
      }

      const from = className.getStart(source) - opening.getStart(source)
      next =
        next.slice(0, from) +
        next.slice(from + className.getText(source).length)
    }

    if (tag === "html" && !/\bdata-theme\s*=/.test(next)) {
      next = next.replace(/>$/, ' data-theme="light">')
    }

    const styles =
      tag === "html"
        ? "themeMarker, lightTheme, rootStyles.html"
        : "rootStyles.body"

    next = next.replace(/>$/, ` {...stylexProps(${existing}, ${styles})}>`)
    edits.push({
      start: opening.getStart(source),
      end: opening.getEnd(),
      text: next,
    })
  }

  const css = `import "${imports.css}"\n`
  edits.push({
    start: 0,
    end: 0,
    text: `${css}import { stylexProps } from "${imports.lib}"\nimport { lightTheme, rootStyles, themeMarker } from "${imports.tokens}"\n`,
  })

  return applyEdits(content, edits)
}

function astroLayout(content: string, path: string, imports: RootImports) {
  if (content.includes("yopemHtml.className")) {
    if (
      !content.includes(`"${imports.css}"`) ||
      !content.includes("yopemBody.className")
    ) {
      throw new Error(`Incomplete Yopem layout in ${path}`)
    }

    return content
  }

  if (content.includes("rootStyles.html") || content.includes("yopemBody")) {
    throw new Error(`Incomplete Yopem layout in ${path}`)
  }

  if (!/^---\s*\n/.test(content)) {
    if (content.startsWith("---"))
      throw new Error(`Expected Astro frontmatter in ${path}`)
    content = `---\n---\n${content}`
  }

  const end = content.indexOf("\n---", 3)
  const head = [...content.matchAll(/<head(?:\s+[^<>]*)?>/g)]
  const html = [...content.matchAll(/<html(?:\s+[^<>]*)?>/g)]
  const body = [...content.matchAll(/<body(?:\s+[^<>]*)?>/g)]

  if (
    end < 0 ||
    head.length !== 1 ||
    html.length !== 1 ||
    body.length !== 1 ||
    head[0].index < end ||
    html[0].index < end ||
    body[0].index < end
  ) {
    throw new Error(`Expected one html/head/body layout in ${path}`)
  }

  const edits: Edit[] = [
    {
      start: end,
      end,
      text: `${content.includes(`"${imports.css}"`) ? "" : `\nimport "${imports.css}"`}\nimport * as stylex from "@stylexjs/stylex"\nimport { lightTheme, rootStyles, themeMarker } from "${imports.tokens}"\n\nconst yopemHtml = stylex.props(themeMarker, lightTheme, rootStyles.html)\nconst yopemBody = stylex.props(rootStyles.body)`,
    },
  ]

  for (const [tag, match] of [
    ["html", html[0]],
    ["body", body[0]],
  ] as const) {
    let opening = match[0]

    if (/\bclass:list\s*=/.test(opening)) {
      throw new Error(`Unsupported ${tag} class:list in ${path}`)
    }

    const existing = opening.match(/\bclass\s*=\s*(["'])([^"']*)\1/)

    if (/\bclass\s*=/.test(opening) && !existing) {
      throw new Error(`Unsupported ${tag} class in ${path}`)
    }

    const className = `yopem${tag === "html" ? "Html" : "Body"}.className`
    opening = existing
      ? opening.replace(
          existing[0],
          `class:list={[
        ${JSON.stringify(existing[2])}, ${className}
      ]}`,
        )
      : opening.replace(/>$/, ` class={${className}}>`)

    if (tag === "html") {
      if (
        /\bdata-theme\s*=/.test(opening) &&
        !/\bdata-theme\s*=\s*["']light["']/.test(opening)
      ) {
        throw new Error(`Conflicting data-theme in ${path}`)
      }

      if (!/\bdata-theme\s*=/.test(opening)) {
        opening = opening.replace(/>$/, ' data-theme="light">')
      }
    }

    edits.push({
      start: match.index,
      end: match.index + match[0].length,
      text: opening,
    })
  }

  return applyEdits(content, edits)
}

function nextBabel(
  esm: boolean,
  shared: SharedUI | undefined,
  tokenPath: string,
  sourceRoot: "." | "src",
) {
  const header = esm
    ? `import { createRequire } from "node:module"
import { dirname } from "node:path"
import { fileURLToPath } from "node:url"
const require = createRequire(import.meta.url)
const __dirname = dirname(fileURLToPath(import.meta.url))`
    : ""

  return `${header}
// Next loads this Babel config synchronously through CommonJS.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require("node:path")

function expandLocalSpreads({ types: t }) {
  return {
    visitor: {
      Program: {
        enter(program, state) {
          if (!state.filename?.replaceAll("\\\\", "/").endsWith(${JSON.stringify(`/${tokenPath}`)})) return
          program.traverse({
            ObjectExpression(path) {
              path.node.properties = path.node.properties.flatMap((property) => {
                if (!t.isSpreadElement(property) || !t.isIdentifier(property.argument)) return [property]
                const binding = path.scope.getBinding(property.argument.name)
                const value = binding?.path.node.init
                if (!t.isObjectExpression(value) || value.properties.some(t.isSpreadElement)) return [property]
                return value.properties.map((part) => t.cloneNode(part, true))
              })
            },
          })
        },
      },
    },
  }
}

${esm ? 'export const presets = ["next/babel"]\nexport const plugins = [' : 'module.exports = {\n  presets: ["next/babel"],\n  plugins: ['}expandLocalSpreads, ["@stylexjs/babel-plugin", {
  aliases: { "@/*": [path.join(__dirname, ${JSON.stringify(sourceRoot === "src" ? "src/*" : "*")})]${
    shared
      ? `, ${JSON.stringify(`${shared.name}/*`)}: [path.join(__dirname, ${JSON.stringify(`${shared.source}*`)})]` +
        Object.entries(shared.aliases)
          .map(
            ([name, targets]) =>
              `, ${JSON.stringify(name)}: [path.join(__dirname, ${JSON.stringify(targets[0])})]`,
          )
          .join("")
      : ""
  } },
  dev: process.env.NODE_ENV !== "production",
  runtimeInjection: false,
  treeshakeCompensation: true,
  unstable_moduleResolution: { type: "commonJS" },
}]]${esm ? "" : ",\n}"}
`
}

function nextConfig(content: string, path: string, name: string) {
  const source = parsed(path, content)
  const config = moduleConfig(source, path)
  const packages = property(config, "transpilePackages")
  const edits: Edit[] = []

  if (!packages) {
    addProperty(
      source,
      config,
      `transpilePackages: [${JSON.stringify(name)}]`,
      edits,
    )
  } else {
    if (!ts.isArrayLiteralExpression(packages.initializer))
      throw new Error(`Unsupported transpilePackages in ${path}`)

    if (
      !packages.initializer.elements.some(
        (entry) => ts.isStringLiteral(entry) && entry.text === name,
      )
    )
      addArrayEntries(
        source,
        packages.initializer,
        [JSON.stringify(name)],
        edits,
      )
  }

  return applyEdits(content, edits)
}

function nextPostcss(shared?: SharedUI, directories: string[] = []) {
  return `// Next loads this PostCSS config synchronously through CommonJS.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const babelConfig = require("./babel.config.js")

module.exports = {
  plugins: {
    "@stylexjs/postcss-plugin": {
      include: ["src/**/*.{js,jsx,ts,tsx}", "app/**/*.{js,jsx,ts,tsx}", "pages/**/*.{js,jsx,ts,tsx}"${directories.map((path) => `, ${JSON.stringify(path)}`).join("")}${shared?.sourceRoot === "src" ? `, require("node:path").join(__dirname, ${JSON.stringify(`${shared.source}**/*.{js,jsx,ts,tsx}`)})` : ""}],
      babelConfig: {
        babelrc: false,
        parserOpts: { plugins: ["typescript", "jsx"] },
        plugins: babelConfig.plugins,
      },
      useCSSLayers: true,
    },
    autoprefixer: {},
  },
}
`
}

function postcss(
  content: string,
  path: string,
  esm: boolean,
  shared?: SharedUI,
  directories: string[] = [],
) {
  if (content.includes('"@stylexjs/postcss-plugin"')) return content
  const source = parsed(path, content)
  let config: ts.ObjectLiteralExpression | undefined
  const exported = source.statements.find(ts.isExportAssignment)

  if (exported) {
    config = configObject(source, path)
  } else {
    const assignment = source.statements
      .filter(ts.isExpressionStatement)
      .map((entry) => entry.expression)
      .find(
        (entry): entry is ts.BinaryExpression =>
          ts.isBinaryExpression(entry) &&
          entry.left.getText(source) === "module.exports",
      )

    if (assignment && ts.isObjectLiteralExpression(assignment.right)) {
      config = assignment.right
    }
  }

  if (!config) throw new Error(`Unsupported PostCSS config in ${path}`)
  const plugins = objectValue(property(config, "plugins"), path)
  const edits: Edit[] = []
  addProperty(
    source,
    plugins,
    `"@stylexjs/postcss-plugin": {
      include: ["src/**/*.{js,jsx,ts,tsx}", "app/**/*.{js,jsx,ts,tsx}", "pages/**/*.{js,jsx,ts,tsx}"${directories.map((path) => `, ${JSON.stringify(path)}`).join("")}${shared?.sourceRoot === "src" ? `, ${esm ? "yopemRequire" : "require"}("node:path").resolve(${esm ? 'yopemRequire("node:url").fileURLToPath(new URL(".", import.meta.url))' : "__dirname"}, ${JSON.stringify(`${shared.source}**/*.{js,jsx,ts,tsx}`)})` : ""}],
      babelConfig: { babelrc: false, parserOpts: { plugins: ["typescript", "jsx"] }, plugins: yopemBabelConfig.plugins },
      useCSSLayers: true,
    }`,
    edits,
  )
  edits.push({
    start: 0,
    end: 0,
    text: esm
      ? 'import { createRequire } from "node:module"\nconst yopemRequire = createRequire(import.meta.url)\nconst yopemBabelConfig = yopemRequire("./babel.config.js")\n'
      : 'const yopemBabelConfig = require("./babel.config.js")\n',
  })

  return applyEdits(content, edits)
}

const lintRules = {
  "yopem-ui/enforce-styling-methods": "error",
  "yopem-ui/no-restyle": "error",
  "yopem-ui/no-raw-stylex-colors": "error",
  "yopem-ui/prefer-layout-primitives": "error",
  "yopem-ui/static-stylex": "error",
}

function lintConfig(content: string, uiPath: string, componentSource: string) {
  const config: unknown = JSON.parse(content)

  if (!object(config)) throw new Error("Invalid .oxlintrc.json")
  const plugins = config.jsPlugins ?? []
  const rules = config.rules ?? {}
  const overrides = config.overrides ?? []

  if (!Array.isArray(plugins) || !object(rules) || !Array.isArray(overrides)) {
    throw new Error("Invalid .oxlintrc.json plugins, rules, or overrides")
  }

  const componentOverride = {
    files: [`${uiPath}/**/*.{tsx,jsx}`],
    rules: Object.fromEntries(
      Object.keys(lintRules).map((name) => [name, "off"]),
    ),
  }

  const existing = plugins.find(
    (plugin) => object(plugin) && plugin.name === "yopem-ui",
  )

  if (
    existing &&
    (!object(existing) || existing.specifier !== "@yopem-ui/oxlint-plugin")
  ) {
    throw new Error("Conflicting yopem-ui plugin in .oxlintrc.json")
  }

  const configuredRules: JsonObject = { ...lintRules, ...rules }

  if (componentSource !== "@/components/ui/") {
    for (const name of [
      "yopem-ui/enforce-styling-methods",
      "yopem-ui/no-restyle",
    ]) {
      const setting = configuredRules[name] ?? "error"
      const level = Array.isArray(setting) ? (setting[0] ?? "error") : setting

      if (level === "off" || level === 0) continue

      const options = Array.isArray(setting) ? (setting[1] ?? {}) : {}

      if (!object(options)) throw new Error(`Invalid options for ${name}`)

      const sources = options.componentSources ?? [
        "@/components/ui/",
        "@registry/components/ui/",
        "@registry/providers/base-ui/components/ui/",
        "@registry/providers/ark-ui/components/ui/",
        "@yopem-ui/ui",
      ]

      if (!Array.isArray(sources) || !sources.every(isString)) {
        throw new Error(`Invalid componentSources for ${name}`)
      }

      configuredRules[name] = [
        level,
        {
          ...options,
          componentSources: [...new Set([...sources, componentSource])],
        },
      ]
    }
  }

  const next = {
    ...config,
    jsPlugins: existing
      ? plugins
      : [
          ...plugins,
          { name: "yopem-ui", specifier: "@yopem-ui/oxlint-plugin" },
        ],
    rules: configuredRules,
    overrides: overrides.some(
      (entry) => JSON.stringify(entry) === JSON.stringify(componentOverride),
    )
      ? overrides
      : [...overrides, componentOverride],
  }

  return JSON.stringify(config) === JSON.stringify(next)
    ? content
    : `${JSON.stringify(next, null, 2)}\n`
}

function nextScripts(value: JsonValue | undefined) {
  if (!object(value)) throw new Error("Invalid package.json scripts")
  const scripts = { ...value }

  for (const name of ["dev", "build"]) {
    const command = scripts[name]

    if (
      !isString(command) ||
      !new RegExp(`^next ${name}(?:\\s|$)`).test(command) ||
      /--turbopack|--turbo|[;&|`$]/.test(command)
    ) {
      throw new Error(`Unsupported Next.js ${name} script`)
    }

    if (!command.includes("--webpack")) scripts[name] = `${command} --webpack`
  }

  if (scripts.lint === "eslint") scripts.lint = "eslint && oxlint ."

  return scripts
}

async function chooseFile(root: string, names: string[], fallback?: string) {
  const existing = await Promise.all(
    names.map((name) => existingFile(root, name)),
  )

  const matches = names.filter((_, index) => existing[index])

  if (matches.length > 1)
    throw new Error(`Ambiguous configuration: ${matches.join(", ")}`)

  return (
    matches[0] ??
    fallback ??
    (() => {
      throw new Error(`Missing ${names[0]}`)
    })()
  )
}

function svelteKitConfig(
  content: string,
  path: string,
  root: string,
  sourceRoot: "." | "src",
) {
  const source = parsed(path, content)
  const config = configObject(source, path)
  const edits: Edit[] = []
  const aliasTarget = sourceRoot === "src" ? "./src" : "."
  const aliasText = `"@": ${JSON.stringify(aliasTarget)}`
  const kit = property(config, "kit")

  if (!kit) {
    addProperty(source, config, `kit: { alias: { ${aliasText} } }`, edits)
  } else {
    const options = objectValue(kit, path)
    const alias = property(options, "alias")

    if (!alias) {
      addProperty(source, options, `alias: { ${aliasText} }`, edits)
    } else {
      const aliases = objectValue(alias, path)

      const entries = ["@", "@/*"].flatMap((name) => {
        const entry = property(aliases, name)

        return entry ? [{ name, entry }] : []
      })

      for (const { name, entry } of entries) {
        const value = entry.initializer
        const target = name === "@/*" ? `${aliasTarget}/*` : aliasTarget

        if (
          !ts.isStringLiteral(value) ||
          resolve(root, value.text) !== resolve(root, target)
        ) {
          throw new Error(`Incompatible ${name} alias in ${path}`)
        }
      }

      if (!entries.length) addProperty(source, aliases, aliasText, edits)
    }
  }

  return applyEdits(content, edits)
}

function includeArkSvelte(
  source: ts.SourceFile,
  config: ts.ObjectLiteralExpression,
  path: string,
  edits: Edit[],
) {
  const name = "@ark-ui/svelte"
  const entry = JSON.stringify(name)
  const setting = `noExternal: [${entry}]`
  const vite = property(config, "vite")

  if (!vite) {
    addProperty(source, config, `vite: { resolve: { ${setting} } }`, edits)

    return
  }

  const viteOptions = objectValue(vite, path)
  const resolution = property(viteOptions, "resolve")

  if (!resolution) {
    addProperty(source, viteOptions, `resolve: { ${setting} }`, edits)

    return
  }

  const resolveOptions = objectValue(resolution, path)
  const value = property(resolveOptions, "noExternal")?.initializer

  if (!value) {
    addProperty(source, resolveOptions, setting, edits)
  } else if (ts.isArrayLiteralExpression(value)) {
    if (
      !value.elements.some(
        (item) => ts.isStringLiteral(item) && item.text === name,
      )
    ) {
      addArrayEntries(source, value, [entry], edits)
    }
  } else if (value.kind !== ts.SyntaxKind.TrueKeyword) {
    if (!ts.isStringLiteral(value) && !ts.isRegularExpressionLiteral(value)) {
      throw new Error(`Unsupported Vite noExternal in ${path}`)
    }

    if (ts.isStringLiteral(value) && value.text === name) return

    edits.push({
      start: value.getStart(source),
      end: value.end,
      text: `[${value.getText(source)}, ${entry}]`,
    })
  }
}

function astroSvelteConfig(content: string, path: string) {
  const source = parsed(path, content)
  const config = configObject(source, path)
  const edits: Edit[] = []

  const imported = source.statements.find(
    (statement): statement is ts.ImportDeclaration =>
      ts.isImportDeclaration(statement) &&
      ts.isStringLiteral(statement.moduleSpecifier) &&
      statement.moduleSpecifier.text === "@astrojs/svelte",
  )

  const binding = imported?.importClause?.name?.text

  if (imported && !binding) {
    throw new Error(`Unsupported Svelte integration import in ${path}`)
  }

  const integration = `${binding ?? "yopemSvelte"}()`
  const integrations = property(config, "integrations")

  if (integrations) {
    const list = integrations.initializer

    if (!ts.isArrayLiteralExpression(list)) {
      throw new Error(`Unsupported integrations in ${path}`)
    }

    if (
      !list.elements.some(
        (entry) =>
          ts.isCallExpression(entry) &&
          ts.isIdentifier(entry.expression) &&
          entry.expression.text === binding,
      )
    ) {
      addArrayEntries(source, list, [integration], edits)
    }
  } else {
    addProperty(source, config, `integrations: [${integration}]`, edits)
  }

  if (!imported)
    edits.push({
      start: 0,
      end: 0,
      text: 'import yopemSvelte from "@astrojs/svelte"\n',
    })

  includeArkSvelte(source, config, path, edits)

  return applyEdits(content, edits)
}

function importStyles(script: string, path: string, css: string) {
  const source = parsed(`${path}.ts`, script)

  const includesCss = source.statements.some(
    (statement) =>
      ts.isImportDeclaration(statement) &&
      ts.isStringLiteral(statement.moduleSpecifier) &&
      statement.moduleSpecifier.text === css,
  )

  return includesCss ? "" : `\nimport ${JSON.stringify(css)}\n`
}

function svelteLayout(content: string, path: string, css: string) {
  const scripts = content.matchAll(
    /<!--[\s\S]*?-->|<script\b([^>]*?)>([\s\S]*?)<\/script\s*>/gi,
  )

  for (const match of scripts) {
    const [, attributes, script] = match

    if (
      attributes === undefined ||
      /(?:^|\s)(?:module(?=\s|=|$)|context\s*=\s*["']module["'])/.test(
        attributes,
      )
    )
      continue

    const start = match.index + match[0].indexOf(">") + 1
    const addition = importStyles(script, path, css)

    return content.slice(0, start) + addition + content.slice(start)
  }

  return `<script>${importStyles("", path, css)}</script>\n${content}`
}

function astroSvelteLayout(content: string, path: string, css: string) {
  if (!content.startsWith("---")) content = `---\n---\n${content}`

  const frontmatter = /^---[^\S\n]*\n([\s\S]*?)^---[^\S\n]*(?:\n|$)/m.exec(
    content,
  )

  if (frontmatter?.index !== 0) {
    throw new Error(`Expected Astro frontmatter in ${path}`)
  }

  const start = content.indexOf("\n")
  const addition = importStyles(frontmatter[1], path, css)

  return content.slice(0, start) + addition + content.slice(start)
}

function detectFramework(
  dependencies: JsonObject,
  chosen?: Framework,
): Framework {
  const present = (name: string) => isString(dependencies[name])
  const detected: Framework[] = []

  if (present("next")) detected.push("next")

  if (present("astro")) detected.push("astro")

  const kit = present("@sveltejs/kit")

  if (kit) detected.push("sveltekit")

  if (present("@tanstack/react-start")) detected.push("tanstack-start")
  else if (present("@tanstack/react-router")) detected.push("tanstack-router")
  else if (
    present("@react-router/dev") ||
    present("react-router") ||
    present("react-router-dom")
  )
    detected.push("react-router")
  else if (!kit && present("vite") && present("react")) detected.push("vite")

  if (chosen && detected.includes(chosen)) return chosen

  if (detected.length !== 1 || chosen) {
    throw new Error(
      `Cannot detect one supported framework; found: ${detected.join(", ") || "none"}`,
    )
  }

  return detected[0]
}

export async function initProject(
  options: InitOptions = {},
): Promise<InitResult> {
  if (options.guidance !== undefined && !isGuidance(options.guidance)) {
    throw new Error("Invalid guidance option; use design, agents, or none")
  }

  const root = await realpath(options.cwd ?? process.cwd())

  if (!(await existingFile(root, "package.json"))) {
    throw new Error("Run init from a project with package.json")
  }

  const packageText = await readFile(join(root, "package.json"), "utf8")
  const manifest: unknown = JSON.parse(packageText)

  if (
    !object(manifest) ||
    (!object(manifest.dependencies) && !object(manifest.devDependencies))
  ) {
    throw new Error("Invalid project package.json")
  }

  const dependencies = Object.fromEntries(
    [manifest.dependencies, manifest.devDependencies].flatMap((entry) =>
      object(entry) ? Object.entries(entry) : [],
    ),
  )

  const framework = detectFramework(dependencies, options.framework)
  const uiRoot = options.ui ? await realpath(resolve(root, options.ui)) : root
  let shared: SharedUI | undefined

  if (options.ui) {
    if (uiRoot === root)
      throw new Error("Shared UI package must differ from app")

    const uiManifest: unknown = JSON.parse(
      await readFile(join(uiRoot, "package.json"), "utf8"),
    )

    if (!object(uiManifest) || !isPackageName(uiManifest.name))
      throw new Error("Shared UI package requires a valid package name")

    const owner = await workspaceRoot(root)

    if ((await workspaceRoot(uiRoot)) !== owner)
      throw new Error("App and UI package must belong to the same workspace")

    shared = {
      name: uiManifest.name,
      source: "",
      sourceRoot: "src",
      aliases: {},
    }
  }

  const hasSvelte = isString(dependencies.svelte)

  const inferSvelte =
    framework === "sveltekit" ||
    (framework === "astro" &&
      (isString(dependencies["@astrojs/svelte"]) || hasSvelte) &&
      !isString(dependencies["@astrojs/react"]) &&
      !isString(dependencies.react))

  const provider = await resolveInitProvider(
    uiRoot,
    options.provider,
    inferSvelte ? "ark-ui-svelte" : "base-ui",
  )

  const nativeSvelte = provider === "ark-ui-svelte"

  if (nativeSvelte && framework !== "sveltekit" && framework !== "astro") {
    throw new Error("Ark Svelte requires SvelteKit or Astro")
  }

  if (framework === "sveltekit" && !nativeSvelte) {
    throw new Error("SvelteKit requires the ark-ui-svelte provider")
  }

  if (nativeSvelte) {
    const svelte = dependencies.svelte
    const range = isString(svelte) ? validRange(svelte) : null

    if (!hasSvelte || (range && !intersects(range, "^5.0.0"))) {
      throw new Error("Ark Svelte requires Svelte 5 in package.json")
    }
  }

  const { paths, importPrefix, sourceRoot } = await resolveInitPaths(
    uiRoot,
    shared?.name,
    options.paths,
  )

  const appSourceRoot = shared
    ? (await resolveInitPaths(root)).sourceRoot
    : sourceRoot

  if (shared) {
    shared.sourceRoot = sourceRoot
    shared.source = `${relative(root, resolve(uiRoot, sourceRoot)).replaceAll("\\", "/")}/`
  }

  const imports = {
    css: mapImportPath("@/styles/styles.css", paths, importPrefix, sourceRoot),
    tokens: mapImportPath(
      "@/styles/tokens.stylex",
      paths,
      importPrefix,
      sourceRoot,
    ),
    lib: mapImportPath("@/lib/stylex", paths, importPrefix, sourceRoot),
  }

  const cssPath = mapTargetPath("@/styles/styles.css", paths)

  const uiPath = relative(
    root,
    join(uiRoot, mapTargetPath("@/components/ui", paths)),
  ).replaceAll("\\", "/")

  const componentSource = `${mapImportPath("@/components/ui", paths, importPrefix, sourceRoot)}/`

  const directories = [
    ...(appSourceRoot === "." ? ["*.{js,jsx,ts,tsx}"] : []),
    ...new Set(
      Object.values(paths)
        .filter(
          (path) =>
            shared?.sourceRoot === "." ||
            (path !== "src" && !path.startsWith("src/")),
        )
        .map(
          (path) =>
            `${relative(root, join(uiRoot, path)).replaceAll("\\", "/")}/**/*.{js,jsx,ts,tsx}`,
        ),
    ),
  ]

  if (shared) {
    for (const canonical of [
      "@/components",
      "@/components/ui",
      "@/hooks",
      "@/lib",
      "@/styles",
      "@/theme",
    ]) {
      const target = mapTargetPath(canonical, paths)

      if (target === "src" || target.startsWith("src/")) continue
      shared.aliases[
        `${mapImportPath(canonical, paths, importPrefix, sourceRoot)}/*`
      ] = [`${relative(root, join(uiRoot, target)).replaceAll("\\", "/")}/*`]
    }
  }

  const [packageRun, uiRun] = await Promise.all([
    packageRunner(root, options.run),
    packageRunner(uiRoot, options.run),
  ])

  const edits = new Map<string, { before: string | null; after: string }>()

  const plannedFiles: {
    path: string
    action: "write" | "skip" | "delete"
    reason?: string
  }[] = []

  async function plan(
    path: string,
    transform: (content: string) => string,
    fallback?: string,
    reason?: string,
  ) {
    const exists = await existingFile(root, path)

    if (!exists && fallback === undefined) throw new Error(`Missing ${path}`)
    const before = exists ? await readFile(join(root, path), "utf8") : null
    const after = transform(before ?? fallback!)

    plannedFiles.push({
      path: resolve(root, path),
      action: before === after ? "skip" : "write",
      ...(reason && { reason }),
    })

    if (before !== after) edits.set(path, { before, after })
  }

  const retired = new Map<string, string>()

  let babelConfig: ReturnType<typeof migrateBabel> = {
    plugins: [],
    presets: [],
  }

  let postcssPlugins: string[] = []

  if (!nativeSvelte && framework !== "next") {
    const babelPath = await chooseFile(
      root,
      [
        "babel.config.js",
        "babel.config.cjs",
        "babel.config.mjs",
        ".babelrc",
        ".babelrc.json",
      ],
      "",
    )

    const postcssPath = await chooseFile(
      root,
      ["postcss.config.js", "postcss.config.cjs", "postcss.config.mjs"],
      "",
    )

    if (babelPath) {
      const content = await readFile(join(root, babelPath), "utf8")
      babelConfig = migrateBabel(
        content,
        babelPath,
        mapTargetPath("@/styles/tokens.stylex.ts", paths),
      )
      retired.set(babelPath, content)
    }

    if (postcssPath) {
      const content = await readFile(join(root, postcssPath), "utf8")
      postcssPlugins = migratePostcss(content, postcssPath)
      retired.set(postcssPath, content)
    }
  }

  const tsPath =
    framework !== "next" &&
    framework !== "astro" &&
    (await existingFile(root, "tsconfig.app.json"))
      ? "tsconfig.app.json"
      : "tsconfig.json"

  if (framework !== "sveltekit")
    await plan(tsPath, (content) => tsconfig(content, tsPath, appSourceRoot))

  if (!nativeSvelte)
    await plan(
      ".oxlintrc.json",
      (content) => lintConfig(content, uiPath, componentSource),
      "{}",
    )

  if (shared) {
    const prefix = relative(root, uiRoot).replaceAll("\\", "/")

    const exportPaths = (
      nativeSvelte
        ? ([
            ["@/components", "/*", ""],
            ["@/components/ui", "/*.svelte", ""],
            ["@/components/ui", "/*.ts", ""],
            ["@/components/ui", "/*", "/index.ts"],
            ["@/hooks", "/*", ""],
            ["@/lib", "/*", ""],
            ["@/styles", "/*", ""],
            ["@/theme", "/*", ""],
          ] as const)
        : ([
            ["@/components", "/*", ".tsx"],
            ["@/components/ui", "/*", ".tsx"],
            ["@/hooks", "/*", ".ts"],
            ["@/lib", "/*", ".ts"],
            ["@/styles/tokens.stylex", "", ".ts"],
            ["@/styles/styles.css", "", ""],
            ["@/theme", "/*", ".tsx"],
          ] as const)
    ).map(
      ([canonical, pattern, extension]) =>
        [
          `.${mapImportPath(canonical, paths, importPrefix, sourceRoot).slice(importPrefix.length)}${pattern}`,
          `./${mapTargetPath(canonical, paths)}${pattern}${extension}`,
        ] as const,
    )

    await plan(
      `${prefix}/package.json`,
      (content) => {
        const value: unknown = JSON.parse(content)

        if (
          !object(value) ||
          (value.exports !== undefined && !object(value.exports))
        )
          throw new Error("Shared UI package requires object exports")
        const exports = object(value.exports) ? { ...value.exports } : {}

        for (const [path, target] of exportPaths) {
          if (exports[path] !== undefined && exports[path] !== target)
            throw new Error(`Conflicting UI package export: ${path}`)
          exports[path] = target
        }

        const sideEffects =
          value.sideEffects === false
            ? ["**/*.css"]
            : Array.isArray(value.sideEffects) &&
                !value.sideEffects.includes("**/*.css")
              ? [...value.sideEffects, "**/*.css"]
              : value.sideEffects

        return JSON.stringify(value.exports) === JSON.stringify(exports) &&
          JSON.stringify(value.sideEffects) === JSON.stringify(sideEffects)
          ? content
          : `${JSON.stringify({ ...value, exports, sideEffects }, null, 2)}\n`
      },
      undefined,
      `Shared UI exports: ${exportPaths.map(([path]) => path).join(", ")}; CSS side effects`,
    )
  }

  const devDependencies = nativeSvelte
    ? []
    : [
        "oxlint@^1.79.0",
        "@yopem-ui/oxlint-plugin@^0.1.0",
        "@rolldown/plugin-babel@^0.2.4",
        "@babel/core@^7.29.7",
        "@stylexjs/babel-plugin@^0.19.0",
        "@stylexjs/postcss-plugin@^0.19.0",
      ]

  const runtimeDependencies = shared ? [`${shared.name}@workspace:*`] : []

  if (shared && !nativeSvelte)
    runtimeDependencies.push("@stylexjs/stylex@^0.19.0")

  if (framework === "sveltekit") {
    const config = await chooseFile(root, [
      "svelte.config.js",
      "svelte.config.ts",
    ])

    await plan(config, (content) =>
      svelteKitConfig(content, config, root, appSourceRoot),
    )

    const layout = "src/routes/+layout.svelte"
    await plan(
      layout,
      (content) => svelteLayout(content, layout, imports.css),
      "<script>\n  let { children } = $props()\n</script>\n\n{@render children()}\n",
    )
  } else if (framework === "astro") {
    const config = await chooseFile(root, [
      "astro.config.mjs",
      "astro.config.ts",
      "astro.config.js",
    ])

    await plan(config, (content) =>
      nativeSvelte
        ? astroSvelteConfig(content, config)
        : astroConfig(
            content,
            config,
            babelConfig,
            postcssPlugins,
            shared,
            directories,
            appSourceRoot,
          ),
    )

    const layout = await chooseFile(root, [
      "src/layouts/layout.astro",
      "src/layouts/Layout.astro",
    ])

    await plan(layout, (content) =>
      nativeSvelte
        ? astroSvelteLayout(content, layout, imports.css)
        : astroLayout(content, layout, imports),
    )

    if (nativeSvelte) {
      if (!isString(dependencies["@astrojs/svelte"])) {
        const astro = dependencies.astro
        const range = isString(astro) ? validRange(astro) : null

        const major =
          range && [5, 6, 7].find((version) => subset(range, `^${version}.0.0`))

        if (!major) {
          throw new Error(
            "Install a compatible @astrojs/svelte integration before init",
          )
        }

        runtimeDependencies.push(`@astrojs/svelte@^${major + 2}.0.0`)
      }
    } else {
      for (const name of ["@astrojs/react", "react", "react-dom"]) {
        if (!(name in dependencies)) runtimeDependencies.push(name)
      }
    }
  } else if (framework === "next") {
    if (shared) {
      const config = await chooseFile(
        root,
        ["next.config.ts", "next.config.mjs", "next.config.js"],
        "next.config.mjs",
      )

      const name = shared.name
      await plan(
        config,
        (content) => nextConfig(content, config, name),
        "export default {}\n",
      )
    }

    if (!object(manifest.scripts))
      throw new Error("Next.js scripts are missing")
    nextScripts(manifest.scripts)

    const layout = await chooseFile(root, [
      "src/app/layout.tsx",
      "app/layout.tsx",
    ])

    await plan(layout, (content) => jsxLayout(content, layout, "next", imports))

    const babel = await chooseFile(
      root,
      [
        "babel.config.js",
        "babel.config.cjs",
        "babel.config.mjs",
        ".babelrc",
        ".babelrc.json",
      ],
      "babel.config.js",
    )

    if (babel !== "babel.config.js") {
      throw new Error(`Unsupported Babel configuration: ${babel}`)
    }

    const babelContent = nextBabel(
      manifest.type === "module",
      shared,
      mapTargetPath("@/styles/tokens.stylex.ts", paths),
      appSourceRoot,
    )

    await plan(
      babel,
      (content) => {
        if (!sameSyntax(parsed(babel, content), parsed(babel, babelContent))) {
          throw new Error("Existing Babel config requires manual review")
        }

        return content
      },
      babelContent,
    )

    const postcssPath = await chooseFile(
      root,
      ["postcss.config.mjs", "postcss.config.cjs", "postcss.config.js"],
      "postcss.config.cjs",
    )

    await plan(
      postcssPath,
      (content) =>
        postcssPath === "postcss.config.cjs" &&
        content === nextPostcss(shared, directories)
          ? content
          : postcss(
              content,
              postcssPath,
              postcssPath.endsWith(".mjs") ||
                (postcssPath.endsWith(".js") && manifest.type === "module"),
              shared,
              directories,
            ),
      nextPostcss(shared, directories),
    )
    devDependencies.splice(
      0,
      devDependencies.length,
      "@babel/core@^7.29.7",
      "@stylexjs/babel-plugin@^0.19.0",
      "@stylexjs/postcss-plugin@^0.19.0",
      "autoprefixer@^10.4.0",
      "oxlint@^1.79.0",
      "@yopem-ui/oxlint-plugin@^0.1.0",
    )
  } else {
    const config = await chooseFile(root, [
      "vite.config.ts",
      "vite.config.mts",
      "vite.config.js",
      "vite.config.mjs",
    ])

    await plan(config, (content) =>
      viteConfig(
        content,
        config,
        babelConfig,
        postcssPlugins,
        shared,
        directories,
        appSourceRoot,
      ),
    )

    if (
      framework === "tanstack-start" ||
      (framework === "react-router" && "@react-router/dev" in dependencies)
    ) {
      const layout = await chooseFile(
        root,
        framework === "tanstack-start"
          ? ["src/routes/__root.tsx"]
          : ["app/root.tsx", "src/root.tsx"],
      )

      await plan(layout, (content) =>
        jsxLayout(content, layout, framework, imports),
      )
    } else {
      const entry = await chooseFile(root, [
        "src/main.tsx",
        "src/main.jsx",
        "src/index.tsx",
        "src/index.jsx",
        "main.tsx",
        "main.jsx",
        "index.tsx",
        "index.jsx",
      ])

      await plan(entry, (content) => reactEntry(content, entry, imports))
    }
  }

  const basePlan = await planInstall("base", {
    ...options,
    provider: nativeSvelte ? provider : options.provider,
    cwd: uiRoot,
    paths,
    sourceRoot,
    importPrefix,
    dryRun: true,
    run: uiRun,
  })

  const conflict = basePlan.preview.files.find(
    (file) => file.action === "conflict",
  )

  if (conflict) throw new Error(conflict.reason)

  function validateStylesheet(content: string | null | undefined) {
    if (nativeSvelte) {
      if (!content?.trim() || content.includes("@stylex;")) {
        throw new Error(
          `Ark Svelte requires a plain CSS base stylesheet at ${cssPath}`,
        )
      }
    } else if (!content?.includes("@stylex;")) {
      throw new Error(`Add @stylex; to ${cssPath} before configuring StyleX`)
    }
  }

  validateStylesheet(basePlan.changes.get(cssPath)?.after)

  if (options.guidance === "design" || options.guidance === "agents") {
    const path = options.guidance === "design" ? "DESIGN.md" : "AGENTS.md"
    await plan(
      path,
      (content) =>
        designGuidance(
          content,
          `${importPrefix}/`,
          {
            components: componentSource.slice(0, -1),
            tokens: imports.tokens,
            lib: imports.lib,
            css: imports.css,
          },
          basePlan.provider,
        ),
      "",
      "Yopem UI design system guidance; preserve content outside the managed block",
    )
  }

  const runtimeRequirements =
    uiRoot === root
      ? [...basePlan.requirements.dependencies, ...runtimeDependencies]
      : runtimeDependencies

  const devRequirements =
    uiRoot === root
      ? [...basePlan.requirements.devDependencies, ...devDependencies]
      : devDependencies

  const appPending = await pendingDependencies(
    root,
    runtimeRequirements,
    devRequirements,
  )

  const baseDependencyNames = new Set(
    [
      ...basePlan.requirements.dependencies,
      ...basePlan.requirements.devDependencies,
    ].map((argument) => {
      const separator = argument.indexOf("@", 1)

      return separator < 0 ? argument : argument.slice(0, separator)
    }),
  )

  function isBaseDependency(argument: string) {
    const separator = argument.indexOf("@", 1)

    return baseDependencyNames.has(
      separator < 0 ? argument : argument.slice(0, separator),
    )
  }

  const baseApplicationPlan =
    uiRoot === root
      ? {
          ...basePlan,
          preview: {
            ...basePlan.preview,
            dependencies: appPending.dependencies.filter(isBaseDependency),
            devDependencies:
              appPending.devDependencies.filter(isBaseDependency),
          },
        }
      : basePlan

  if (options.dryRun) {
    const baseDependencies = {
      dependencies: basePlan.preview.dependencies,
      devDependencies: basePlan.preview.devDependencies,
    }

    for (const [path] of retired)
      plannedFiles.push({ path: resolve(root, path), action: "delete" })

    if (framework === "next") {
      if (!object(manifest.scripts))
        throw new Error("Next.js scripts are missing")
      const originalScripts = manifest.scripts
      const scripts = nextScripts(originalScripts)
      plannedFiles.push({
        path: join(root, "package.json"),
        action:
          JSON.stringify(scripts) === JSON.stringify(manifest.scripts)
            ? "skip"
            : "write",
        reason: `Next.js scripts: ${
          Object.entries(scripts)
            .filter(([name, value]) => value !== originalScripts[name])
            .map(
              ([name, value]) =>
                `${name}: ${JSON.stringify(originalScripts[name])} -> ${JSON.stringify(value)}`,
            )
            .join("; ") || "unchanged"
        }`,
      })
    }

    const dependencyTargets =
      uiRoot === root
        ? [{ cwd: root, ...appPending }]
        : [
            { cwd: uiRoot, ...baseDependencies },
            { cwd: root, ...appPending },
          ]

    for (const group of dependencyTargets) {
      if (!group.dependencies.length && !group.devDependencies.length) continue
      const path = join(group.cwd, "package.json")
      const planned = plannedFiles.find((file) => file.path === path)

      if (planned) {
        planned.action = "write"
        planned.reason = [
          planned.reason,
          "Pending package-manager dependency changes",
        ]
          .filter(Boolean)
          .join("; ")
      } else {
        plannedFiles.push({
          path,
          action: "write",
          reason: "Pending package-manager dependency changes",
        })
      }
    }

    for (const warning of basePlan.warnings) options.onWarning?.(warning)

    return {
      framework,
      configured: 0,
      ...(basePlan.warnings.length && { warnings: basePlan.warnings }),
      preview: {
        files: [
          ...basePlan.preview.files.map((file) => ({
            ...file,
            path: join(uiRoot, file.path),
          })),
          ...plannedFiles,
        ],
        dependencies: dependencyTargets,
        prerequisites: [
          "Supported framework, safe project paths and configuration",
          nativeSvelte
            ? "Validated registry base with plain CSS"
            : "Validated registry base with @stylex; stylesheet directive",
        ],
      },
    }
  }

  let baseInstalled = false

  try {
    const baseResult = await applyInstall(baseApplicationPlan, options)
    baseInstalled = true

    validateStylesheet(await readFile(join(uiRoot, cssPath), "utf8"))

    if (!(await existingFile(root, "package.json")))
      throw new Error("Missing package.json after installation")
    const packages = await readFile(join(root, "package.json"), "utf8")
    const installed: unknown = JSON.parse(packages)

    if (!object(installed))
      throw new Error("Invalid package.json after installation")

    const pending = await pendingDependencies(
      root,
      runtimeRequirements,
      devRequirements,
    )

    if (uiRoot === root) {
      pending.dependencies = pending.dependencies.filter(
        (argument) => !isBaseDependency(argument),
      )
      pending.devDependencies = pending.devDependencies.filter(
        (argument) => !isBaseDependency(argument),
      )
    }

    if (pending.dependencies.length)
      await packageRun(["add", ...pending.dependencies], root)

    if (pending.devDependencies.length)
      await packageRun(["add", "-d", ...pending.devDependencies], root)

    if (shared) {
      const path = `${relative(root, uiRoot).replaceAll("\\", "/")}/package.json`
      const planned = edits.get(path)

      if (planned) {
        if (!(await existingFile(root, path)))
          throw new Error("Missing UI package.json after installation")
        const current = await readFile(join(uiRoot, "package.json"), "utf8")
        const before: unknown = JSON.parse(planned.before!)
        const after: unknown = JSON.parse(planned.after)
        const value: unknown = JSON.parse(current)

        if (
          !object(before) ||
          !object(after) ||
          !object(value) ||
          value.name !== before.name ||
          JSON.stringify(value.exports) !== JSON.stringify(before.exports) ||
          JSON.stringify(value.sideEffects) !==
            JSON.stringify(before.sideEffects)
        )
          throw new Error("UI package exports changed during installation")

        edits.set(path, {
          before: current,
          after: `${JSON.stringify({ ...value, exports: after.exports, sideEffects: after.sideEffects }, null, 2)}\n`,
        })
      }
    }

    const changes = new Map<string, FileChange>(edits)

    for (const [path, before] of retired) {
      changes.set(path, { before, after: null })
    }

    if (framework === "next") {
      if (!(await existingFile(root, "package.json")))
        throw new Error("Missing package.json after installation")
      const before = await readFile(join(root, "package.json"), "utf8")
      const latest: unknown = JSON.parse(before)

      if (!object(latest))
        throw new Error("Invalid package.json after installation")

      if (JSON.stringify(latest.scripts) !== JSON.stringify(manifest.scripts)) {
        throw new Error("Next.js scripts changed during init")
      }

      const scripts = nextScripts(latest.scripts)

      changes.set("package.json", {
        before,
        after:
          JSON.stringify(latest.scripts) === JSON.stringify(scripts)
            ? before
            : `${JSON.stringify({ ...latest, scripts }, null, 2)}\n`,
      })
    }

    await writeFiles(root, changes)

    return {
      framework,
      configured: edits.size,
      ...(baseResult.warnings && { warnings: baseResult.warnings }),
    }
  } catch (cause) {
    if (!baseInstalled) throw cause
    throw new Error(
      `${cause instanceof Error ? cause.message : String(cause)}\nDependencies may have changed (package.json, lockfiles, node_modules); package-manager changes were not rolled back.\nPrior init base install may have changed source files and ui.json; that install was not rolled back.`,
      { cause },
    )
  }
}
