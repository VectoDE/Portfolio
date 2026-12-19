import assert from "node:assert/strict"
import { describe, it } from "node:test"

import { formatMessage, getDictionary, isLocale, LOCALES } from "../lib/i18n.ts"

type Shape = string | Shape[] | { [key: string]: Shape }

function shapeOf(value: unknown): Shape {
  if (Array.isArray(value)) {
    return value.map(shapeOf)
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, item]) => [key, shapeOf(item)]),
    )
  }
  return typeof value
}

describe("i18n dictionaries", () => {
  it("recognises only supported locales", () => {
    for (const locale of LOCALES) assert.equal(isLocale(locale), true)
    assert.equal(isLocale("fr"), false)
    assert.equal(isLocale(undefined), false)
  })

  it("has the same shape in every language", () => {
    const reference = shapeOf(getDictionary("en"))
    for (const locale of LOCALES) {
      assert.deepEqual(shapeOf(getDictionary(locale)), reference, `shape differs for ${locale}`)
    }
  })

  it("has no empty strings", () => {
    const walk = (value: unknown, path: string) => {
      if (typeof value === "string") {
        assert.notEqual(value.trim(), "", `empty translation at ${path}`)
        return
      }
      if (Array.isArray(value)) {
        value.forEach((item, index) => walk(item, `${path}[${index}]`))
        return
      }
      if (value && typeof value === "object") {
        for (const [key, item] of Object.entries(value)) walk(item, `${path}.${key}`)
      }
    }
    for (const locale of LOCALES) walk(getDictionary(locale), locale)
  })

  it("falls back to English for unknown locales", () => {
    // @ts-expect-error -- deliberately unsupported locale
    assert.deepEqual(getDictionary("fr"), getDictionary("en"))
  })

  it("fills message placeholders", () => {
    assert.equal(formatMessage("{count} projects", { count: 3 }), "3 projects")
    assert.equal(
      formatMessage("{visible} of {total} use {tech}", { visible: 1, total: 2, tech: "Go" }),
      "1 of 2 use Go",
    )
    assert.equal(formatMessage("No placeholder", { count: 3 }), "No placeholder")
    assert.equal(formatMessage("{missing}", {}), "{missing}")
  })
})
