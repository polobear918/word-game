export type PlayerId = "player1" | "player2";

export type Piece = {
  letter: string;
  row: number;
  column: number;
};

export type GameStatus = "idle" | "playing" | "finished";

export type Winner = PlayerId | null;
