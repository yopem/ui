import { env } from "node:process"

const { A11Y_LIMIT, FULL_A11Y, YOPEM_TEST_REGISTRY } = env

export const fullAccessibility = Boolean(FULL_A11Y)

export const accessibilityLimit = A11Y_LIMIT ? Number(A11Y_LIMIT) : undefined

export const testRegistryUrl = YOPEM_TEST_REGISTRY

export const childEnvironment = env
