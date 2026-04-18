import { describe, expect, it } from "vitest"

import { Card } from "./card"
import type { CardLabel } from "./card.const"

describe("Card", () => {
  describe("constructor", () => {
    it("should create a card with the correct value when the label is a number", () => {
      const card = new Card("3", "hearts")

      expect(card.value).toBe(3)
    })

    it("should create a card with the correct value when the label is J", () => {
      const card = new Card("J", "hearts")

      expect(card.value).toBe(11)
    })

    it("should create a card with the correct value when the label is Q", () => {
      const card = new Card("Q", "hearts")

      expect(card.value).toBe(12)
    })

    it("should create a card with the correct value when the label is K", () => {
      const card = new Card("K", "hearts")

      expect(card.value).toBe(13)
    })

    it("should create a card with the correct value when the label is A", () => {
      const card = new Card("A", "hearts")

      expect(card.value).toBe(14)
    })

    it("should throw an error if the label is invalid", () => {
      expect(() => new Card("99" as CardLabel, "hearts")).toThrow()
    })
  })
})
