import {
  cardsLabels,
  type CardLabel,
  type CardSuit,
  type CardValue
} from "./card.const"

export class Card {
  public readonly suit: CardSuit
  public readonly value: CardValue
  public readonly label: CardLabel

  constructor(label: CardLabel, suit: CardSuit) {
    this.suit = suit
    this.label = label
    this.value = this.getValueFromLabel(label)
  }

  private getValueFromLabel(label: CardLabel): CardValue {
    if (!cardsLabels.includes(label)) {
      throw new Error(`Invalid card label: ${label}`)
    }

    switch (label) {
      case "J":
        return 11
      case "Q":
        return 12
      case "K":
        return 13
      case "A":
        return 14
      default:
        return parseInt(label) as CardValue
    }
  }
}
