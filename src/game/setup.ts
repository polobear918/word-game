import { BOARD_COLUMNS, CENTER_ROW, LETTER_COUNT } from "@/src/game/constants";
import { Piece } from "@/src/game/types";

export const SAMPLE_LETTERS = ["A", "B", "C", "D", "E"] as const;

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

export const SAMPLE_INITIAL_PIECES = createInitialPieces(SAMPLE_LETTERS);
