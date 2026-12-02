import type { GrammarState } from "@shikijs/core"

import { createHighlighterCoreSync } from "@shikijs/core"
import { createJavaScriptRegexEngine } from "@shikijs/engine-javascript"
import css from "@shikijs/langs/css"
import diff from "@shikijs/langs/diff"
import html from "@shikijs/langs/html"
import javascript from "@shikijs/langs/javascript"
import json from "@shikijs/langs/json"
import jsx from "@shikijs/langs/jsx"
import markdown from "@shikijs/langs/markdown"
import python from "@shikijs/langs/python"
import shellscript from "@shikijs/langs/shellscript"
import sql from "@shikijs/langs/sql"
import tsx from "@shikijs/langs/tsx"
import typescript from "@shikijs/langs/typescript"
import yaml from "@shikijs/langs/yaml"
import githubDark from "@shikijs/themes/github-dark"
import githubLight from "@shikijs/themes/github-light-high-contrast"

const highlighter = createHighlighterCoreSync({
  engine: createJavaScriptRegexEngine({ forgiving: true }),
  langs: [
    css,
    diff,
    html,
    javascript,
    json,
    jsx,
    markdown,
    python,
    shellscript,
    sql,
    tsx,
    typescript,
    yaml,
  ],
  themes: [githubLight, githubDark],
})

const languages = new Map(
  Object.entries({
    ansi: "ansi",
    bash: "shellscript",
    css: "css",
    diff: "diff",
    html: "html",
    javascript: "javascript",
    json: "json",
    jsx: "jsx",
    markdown: "markdown",
    python: "python",
    sql: "sql",
    tsx: "tsx",
    typescript: "typescript",
    yaml: "yaml",
    js: "javascript",
    md: "markdown",
    py: "python",
    sh: "shellscript",
    shell: "shellscript",
    shellscript: "shellscript",
    ts: "typescript",
    yml: "yaml",
    zsh: "shellscript",
  }),
)

export interface HighlightedToken {
  content: string
  color?: string
  background?: string
  fontStyle?: string
  fontWeight?: string
  textDecoration?: string
}

function themeValue(light: string | undefined, dark: string | undefined) {
  const color = /^#[\da-f]{3}(?:[\da-f]{1}|[\da-f]{3}|[\da-f]{5})?$/i

  return light !== undefined &&
    color.test(light) &&
    dark !== undefined &&
    color.test(dark)
    ? `light-dark(${light}, ${dark})`
    : undefined
}

function chooseStyle(value: string | undefined, allowed: string[]) {
  return value !== undefined && allowed.includes(value) ? value : undefined
}

function highlight(code: string, language: string, state?: GrammarState) {
  const tokens = highlighter.codeToTokens(code, {
    lang: language,
    themes: { light: "github-light-high-contrast", dark: "github-dark" },
    defaultColor: false,
    grammarState: state,
  }).tokens

  return {
    lines: tokens.map((line) =>
      line.map(({ content, htmlStyle }): HighlightedToken => ({
        content,
        color: themeValue(
          htmlStyle?.["--shiki-light"],
          htmlStyle?.["--shiki-dark"],
        ),
        background: themeValue(
          htmlStyle?.["--shiki-light-bg"],
          htmlStyle?.["--shiki-dark-bg"],
        ),
        fontStyle: chooseStyle(htmlStyle?.["--shiki-light-font-style"], [
          "normal",
          "italic",
        ]),
        fontWeight: chooseStyle(htmlStyle?.["--shiki-light-font-weight"], [
          "normal",
          "bold",
        ]),
        textDecoration: chooseStyle(
          htmlStyle?.["--shiki-light-text-decoration"],
          ["underline", "line-through"],
        ),
      })),
    ),
    state: highlighter.getLastGrammarState(tokens),
  }
}

interface HighlightProgress {
  language: string
  text: string
  lines: HighlightedToken[][]
  state?: GrammarState
}

export function useHighlightedCode(
  value: () => string,
  language: () => string,
) {
  let done: HighlightProgress = {
    language: "",
    text: "",
    lines: [],
  }

  const current = $derived.by(() => {
    const code = value().replace(/\n$/, "")
    const lang = languages.get(language().toLowerCase())

    if (!lang) return code.split("\n").map((content) => [{ content }])

    if (done.language !== lang || !code.startsWith(done.text)) {
      done = { language: lang, text: "", lines: [] }
    }

    const end = code.lastIndexOf("\n") + 1

    if (end > done.text.length) {
      const result = highlight(
        code.slice(done.text.length, end - 1),
        lang,
        done.state,
      )

      done = {
        language: lang,
        text: code.slice(0, end),
        lines: [...done.lines, ...result.lines],
        state: result.state,
      }
    }

    const last = highlight(code.slice(end), lang, done.state).lines[0] ?? []

    return [...done.lines, last]
  })

  return {
    get current() {
      return current
    },
  }
}
