import { Card } from "../card/card"
import { cardsSuits, cardsLabels } from "../card/card.const"

export class Deck {
  private cards: Card[] = []

  constructor() {
    this.reset()
  }

  private populate() {
    for (const suit of cardsSuits) {
      for (const label of cardsLabels) {
        this.cards.push(new Card(label, suit))
      }
    }
  }

  private shuffle() {
    for (let index = this.cards.length - 1; index > 0; index--) {
      const randomIndex = Math.floor(Math.random() * (index + 1))
      const temp = this.cards[index]
      this.cards[index] = this.cards[randomIndex]
      this.cards[randomIndex] = temp
    }
  }

  public getCardsCount() {
    return this.cards.length
  }

  public draw() {
    const drawnCard = this.cards.shift()

    if (!drawnCard) {
      throw new Error("Failed to draw a card: the deck is empty")
    }

    return drawnCard
  }

  public reset() {
    this.cards = []

    this.populate()
    this.shuffle()
  }
}
