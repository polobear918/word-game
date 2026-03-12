import { BOARD_COLUMNS, CENTER_ROW, LETTER_COUNT } from "@/src/game/constants";
import { Piece } from "@/src/game/types";

export const LETTER_POOL = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z"
] as const;

export function createInitialPieces(letters: readonly string[]): Piece[] {
  if (letters.length !== LETTER_COUNT) {
    throw new Error(`Expected ${LETTER_COUNT} letters, received ${letters.length}.`);
  }

  return letters.map((letter, index) => ({
    letter,
    row: CENTER_ROW,
    column: index + 1
  }));
}

export function isBoardShapeValid(): boolean {
  return BOARD_COLUMNS === LETTER_COUNT;
}

export function generateUniqueLetters(
  pool: readonly string[] = LETTER_POOL,
  count: number = LETTER_COUNT
): string[] {
  if (pool.length < count) {
    throw new Error(`Letter pool must contain at least ${count} unique entries.`);
  }

  const shuffled = [...pool];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    const current = shuffled[index];

    shuffled[index] = shuffled[swapIndex];
    shuffled[swapIndex] = current;
  }

  return shuffled.slice(0, count);
}
