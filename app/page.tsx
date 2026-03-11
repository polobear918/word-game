import {
  BOARD_COLUMNS,
  BOARD_ROWS,
  CENTER_ROW,
  LETTER_COUNT,
  PLAYER_DIRECTIONS,
  PLAYER_TARGET_ROWS,
  TURN_DURATION_SECONDS
} from "@/src/game/constants";
import {
  SAMPLE_INITIAL_PIECES,
  SAMPLE_LETTERS,
  isBoardShapeValid
} from "@/src/game/setup";

const constantItems = [
  `Board size: ${BOARD_COLUMNS} columns x ${BOARD_ROWS} rows`,
  `Center row: row ${CENTER_ROW}`,
  `Letters per match: ${LETTER_COUNT}`,
  `Default turn timer: ${TURN_DURATION_SECONDS} seconds`,
  `Player 1 direction: ${PLAYER_DIRECTIONS.player1}`,
  `Player 2 direction: ${PLAYER_DIRECTIONS.player2}`,
  `Player 1 target row: ${PLAYER_TARGET_ROWS.player1}`,
  `Player 2 target row: ${PLAYER_TARGET_ROWS.player2}`
];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <h1>Letter Push Battle</h1>
        <p>
          Step 1 is complete. The project scaffold, game constants, base types, and
          initial piece data are now fixed. This page exists to verify the rules
          before moving into the 5x7 board UI.
        </p>
      </section>

      <section className="grid">
        <article className="card">
          <h2>Core constants</h2>
          <ul>
            {constantItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="card">
          <h2>Initialization sample</h2>
          <ul>
            <li>Sample letters: {SAMPLE_LETTERS.join(", ")}</li>
            <li>Board columns match letter count: {isBoardShapeValid() ? "Yes" : "No"}</li>
            <li>
              All pieces start on the center row:{" "}
              {SAMPLE_INITIAL_PIECES.every((piece) => piece.row === CENTER_ROW)
                ? "Row 4"
                : "Error"}
            </li>
          </ul>
          <div className="code">
            <pre>{JSON.stringify(SAMPLE_INITIAL_PIECES, null, 2)}</pre>
          </div>
        </article>
      </section>
    </main>
  );
}
