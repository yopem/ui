export const changesetsOutput = process.env.CHANGESETS_OUTPUT

export const browserTestEnvironment = {
  ci: Boolean(process.env.CI),
  fullAccessibility: Boolean(process.env.FULL_A11Y),
  port: process.env.PLAYWRIGHT_PORT ?? "3100",
  production: process.env.PLAYWRIGHT_PRODUCTION === "1",
}

export function gitHookEnvironment(): NodeJS.ProcessEnv {
  return { ...process.env, LEFTHOOK: "0" }
}
