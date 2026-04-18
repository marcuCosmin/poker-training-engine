import { describe, it, expect, beforeEach } from "vitest"

import { Deck } from "./deck"
import { deckLength } from "./deck.const"

import { cardsSuits, cardsValues } from "../card/card.const"
import { Card } from "../card/card"

describe("Deck", () => {
  let deck: Deck
  const drawAllCards = () =>
    Array.from({ length: deckLength }, () => deck.draw())

  beforeEach(() => {
    deck = new Deck()
  })

  describe("draw", () => {
    it("should return a card object", () => {
      const drawnCard = deck.draw()
      expect(drawnCard).toBeInstanceOf(Card)
    })

    it("should decrease the cards count by one", () => {
      const initialCount = deck.getCardsCount()

      deck.draw()

      const newCount = deck.getCardsCount()
      expect(newCount).toBe(initialCount - 1)
    })
  })

  describe("reset", () => {
    it("should contain every suit/value combination", () => {
      deck.reset()

      const cards = drawAllCards()

      for (const suit of cardsSuits) {
        for (const value of cardsValues) {
          const cardExists = cards.some(
            card => card.suit === suit && card.value === value
          )
          expect(cardExists).toBe(true)
        }
      }
    })

    it("should be shuffled", () => {
      const initialCards = drawAllCards()

      deck.reset()

      const cards = drawAllCards()

      expect(cards).not.toEqual(initialCards)
    })
  })
})
