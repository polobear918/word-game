export const BOARD_COLUMNS = 5;
export const BOARD_ROWS = 7;
export const CENTER_ROW = 4;
export const LETTER_COUNT = 5;
export const TURN_DURATION_SECONDS = 30;

export const PLAYER_ONE_ID = "player1";
export const PLAYER_TWO_ID = "player2";

export const PLAYER_DIRECTIONS = {
  [PLAYER_ONE_ID]: 1,
  [PLAYER_TWO_ID]: -1
} as const;

export const PLAYER_TARGET_ROWS = {
  [PLAYER_ONE_ID]: BOARD_ROWS,
  [PLAYER_TWO_ID]: 1
} as const;
