export const cardsSuits = ["hearts", "diamonds", "clubs", "spades"] as const
export const cardsValues = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] as const
export const cardsLabels = [
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "J",
  "Q",
  "K",
  "A"
] as const

export type CardSuit = (typeof cardsSuits)[number]
export type CardValue = (typeof cardsValues)[number]
export type CardLabel = (typeof cardsLabels)[number]
