#!/usr/bin/env node

import { readFile } from "node:fs/promises"
import { resolve } from "node:path"
import { createInterface } from "node:readline"

import type { InitOptions } from "./init.js"
import type { InstallPaths } from "./install.js"

import { isGuidance } from "./guidance.js"
import { initProject } from "./init.js"
import {
  existingFile,
  installItem,
  isProvider,
  isRecord,
  isString,
  providerChoices,
  resolveInitPaths,
} from "./install.js"

const usage = `Usage: yopem-ui [--help | --version] | init [--provider ${providerChoices}] [--framework vite|tanstack-router|tanstack-start|react-router|next|astro|sveltekit] [--ui <path>] [--guidance design|agents|none] [--dry-run] [--cwd <path>] [--registry <URL>] | <add|update> <name> [--force] [--dry-run] [--cwd <path>] [--registry <URL>]`

function isFramework(
  value: string | undefined,
): value is NonNullable<InitOptions["framework"]> {
  return (
    value === "vite" ||
    value === "tanstack-router" ||
    value === "tanstack-start" ||
    value === "react-router" ||
    value === "next" ||
    value === "astro" ||
    value === "sveltekit"
  )
}

async function canChooseUiFramework(cwd: string, root: string) {
  if (await existingFile(root, "ui.json")) return false

  const manifest: unknown = JSON.parse(
    await readFile(resolve(cwd, "package.json"), "utf8"),
  )

  if (!isRecord(manifest)) return false

  const groups = [manifest.dependencies, manifest.devDependencies].filter(
    isRecord,
  )

  return ["astro", "react", "svelte"].every((name) =>
    groups.some((group) => isString(group[name])),
  )
}

async function promptInit(
  cwd: string,
  root: string,
  options: InitOptions,
  selectedGuidance: InitOptions["guidance"],
) {
  const input = createInterface({
    input: process.stdin,
    output: process.stdout,
  })

  function cancel() {
    input.close()
  }

  process.once("SIGINT", cancel)
  input.on("SIGINT", cancel)
  const answers = input[Symbol.asyncIterator]()

  async function answer(prompt: string, stage: string) {
    process.stdout.write(prompt)
    const next = await answers.next()

    if (next.done)
      throw new Error(`${stage} selection cancelled; no files changed`)

    return next.value.trim()
  }

  try {
    let provider = options.provider

    if (
      !provider &&
      (!options.framework || options.framework === "astro") &&
      (await canChooseUiFramework(cwd, root))
    ) {
      let prompt =
        "UI framework: 1. React (Base UI), 2. Svelte (Ark UI). Choose [1]: "

      while (!provider) {
        const choice = await answer(prompt, "UI framework")

        if (!choice || choice === "1") provider = "base-ui"
        else if (choice === "2") provider = "ark-ui-svelte"
        else prompt = "Enter 1 or 2. Choose [1]: "
      }
    }

    let guidance = selectedGuidance

    if (guidance === undefined) {
      console.info(
        "Design system guidance:\n1. DESIGN.md\n2. Update AGENTS.md\n3. Do nothing (default)",
      )
      let prompt = "Choose [3]: "

      while (guidance === undefined) {
        switch (await answer(prompt, "Guidance")) {
          case "1":
            guidance = "design"
            break
          case "2":
            guidance = "agents"
            break
          case "":
          case "3":
            guidance = "none"
            break
          default:
            prompt = "Enter 1, 2, or 3. Choose [3]: "
        }
      }
    }

    if (options.paths !== undefined)
      return { provider, guidance, paths: options.paths }

    const defaults = await resolveInitPaths(root, options.importPrefix)
    let customize = await answer("Customize directories? [y/N]: ", "Directory")

    while (!["", "n", "no", "y", "yes"].includes(customize.toLowerCase())) {
      customize = await answer("Customize directories? [y/N]: ", "Directory")
    }

    if (!["y", "yes"].includes(customize.toLowerCase()))
      return { provider, guidance, paths: undefined }

    const paths: Partial<InstallPaths> = {}

    for (const key of [
      "components",
      "ui",
      "hooks",
      "lib",
      "styles",
      "theme",
    ] as const) {
      while (true) {
        const value = await answer(
          `${key} [${defaults.paths[key]}]: `,
          "Directory",
        )

        const candidate = { ...paths, [key]: value || defaults.paths[key] }

        try {
          await resolveInitPaths(root, options.importPrefix, candidate)
          paths[key] = candidate[key]
          break
        } catch (cause) {
          console.error(cause instanceof Error ? cause.message : cause)
        }
      }
    }

    return { provider, guidance, paths }
  } finally {
    process.off("SIGINT", cancel)
    input.close()
  }
}

export async function runCli(args: string[], options: InitOptions = {}) {
  const [command, ...rest] = args

  if (command === undefined || command === "--help" || command === "-h") {
    if (rest.length) throw new Error(usage)
    console.info(usage)

    return
  }

  if (command === "--version" || command === "-v") {
    if (rest.length) throw new Error(usage)

    const manifest: unknown = JSON.parse(
      await readFile(new URL("../package.json", import.meta.url), "utf8"),
    )

    if (!isRecord(manifest) || !isString(manifest.version)) {
      throw new Error("Invalid CLI package version")
    }

    console.info(manifest.version)

    return
  }

  const positional: string[] = []
  const flags = new Map<string, string>()

  for (let index = 0; index < rest.length; index++) {
    const argument = rest[index]

    if (!argument.startsWith("--")) {
      positional.push(argument)
      continue
    }

    if (flags.has(argument)) throw new Error(usage)

    if (argument === "--force" || argument === "--dry-run") {
      flags.set(argument, "true")
      continue
    }

    if (
      ![
        "--cwd",
        "--ui",
        "--framework",
        "--registry",
        "--guidance",
        "--provider",
      ].includes(argument)
    )
      throw new Error(usage)
    const value = rest[++index]

    if (!value || value.startsWith("--")) throw new Error(usage)
    flags.set(argument, value)
  }

  const cwd = resolve(options.cwd ?? process.cwd(), flags.get("--cwd") ?? ".")
  const registryUrl = flags.get("--registry") ?? options.registryUrl

  function onWarning(warning: string) {
    console.warn(`Warning: ${warning}`)
    options.onWarning?.(warning)
  }

  if (command === "init") {
    const framework = flags.get("--framework")
    const provider = flags.get("--provider") ?? options.provider
    const selectedGuidance = flags.get("--guidance") ?? options.guidance

    if (
      positional.length ||
      flags.has("--force") ||
      (provider !== undefined && !isProvider(provider)) ||
      (framework !== undefined && !isFramework(framework)) ||
      (selectedGuidance !== undefined && !isGuidance(selectedGuidance))
    )
      throw new Error(usage)

    const ui = flags.get("--ui") ?? options.ui

    const {
      provider: selectedProvider,
      guidance,
      paths,
    } = metadata.main && process.stdin.isTTY && process.stdout.isTTY
      ? await promptInit(
          cwd,
          resolve(cwd, ui ?? "."),
          {
            ...options,
            provider,
            framework: isFramework(framework) ? framework : options.framework,
          },
          selectedGuidance,
        )
      : { provider, guidance: selectedGuidance ?? "none", paths: options.paths }

    const result = await initProject({
      ...options,
      cwd,
      registryUrl,
      provider: selectedProvider,
      guidance,
      paths,
      dryRun: flags.has("--dry-run") || options.dryRun,
      onWarning,
      ui,
      framework: isFramework(framework) ? framework : options.framework,
    })

    if (result.preview) {
      for (const file of result.preview.files) {
        const label =
          file.action === "write"
            ? "Write"
            : file.action === "delete"
              ? "Delete"
              : "Skip"

        console.info(
          `${label} ${file.path}${file.reason ? ` (${file.reason})` : ""}`,
        )
      }

      for (const group of result.preview.dependencies) {
        console.info(
          `Runtime dependencies (${group.cwd}): ${group.dependencies.join(", ") || "none"}`,
        )
        console.info(
          `Dev dependencies (${group.cwd}): ${group.devDependencies.join(", ") || "none"}`,
        )
      }

      console.info(`Prerequisites: ${result.preview.prerequisites.join("; ")}`)
      console.info(
        `Dry run: ${result.framework}. No files written or package-manager commands run.`,
      )
    } else {
      console.info(
        `Configured ${result.framework} (${result.configured} file(s))`,
      )
    }

    return result
  }

  if (
    (command !== "add" && command !== "update") ||
    positional.length !== 1 ||
    flags.has("--ui") ||
    flags.has("--framework") ||
    flags.has("--guidance") ||
    flags.has("--provider")
  ) {
    throw new Error(usage)
  }

  const result = await installItem(positional[0], {
    ...options,
    cwd,
    registryUrl,
    mode: command,
    onWarning,
    force: flags.has("--force"),
    dryRun: flags.has("--dry-run") || options.dryRun,
  })

  if (result.preview) {
    const { files, dependencies, devDependencies } = result.preview
    const labels = { write: "Write", skip: "Skip", conflict: "Conflict" }

    for (const file of files) {
      console.info(
        `${labels[file.action]} ${file.reason ?? file.path}${file.forced ? " (forced overwrite)" : ""}`,
      )
    }

    console.info(`Runtime dependencies: ${dependencies.join(", ") || "none"}`)
    console.info(`Dev dependencies: ${devDependencies.join(", ") || "none"}`)
    console.info(
      `Dry run: ${files.filter((file) => file.action === "write").length} file write(s), ${files.filter((file) => file.action === "skip").length} skip(s), ${files.filter((file) => file.action === "conflict").length} conflict(s). No files written.`,
    )
  } else {
    console.info(
      `Installed ${result.installed} file(s), skipped ${result.skipped}`,
    )
  }

  return result
}

// Bun changes direct import.meta.main checks in Node builds.
const metadata = import.meta

if (metadata.main) {
  runCli(process.argv.slice(2)).catch((cause: unknown) => {
    console.error(cause instanceof Error ? cause.message : cause)
    process.exitCode = 1
  })
}
