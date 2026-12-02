import { expect } from "bun:test"
import { rejects } from "node:assert/strict"

export function expectRejection(
  operation: Promise<unknown>,
  expected?: string | RegExp,
) {
  return rejects(operation, (error) => {
    expect(() => {
      throw error
    }).toThrow(expected)

    return true
  })
}
