"use client";

import { ChangeEvent, useEffect, useState } from "react";
import {
  BOARD_COLUMNS,
  BOARD_ROWS,
  CENTER_ROW,
  PLAYER_ONE_ID,
  PLAYER_DIRECTIONS,
  PLAYER_TARGET_ROWS,
  TURN_DURATION_SECONDS
} from "@/src/game/constants";
import {
  createInitialPieces,
  generateUniqueLetters
} from "@/src/game/setup";
import { GameStatus, Piece, PlayerId, Winner } from "@/src/game/types";

const rowLabels = Array.from({ length: BOARD_ROWS }, (_, index) => BOARD_ROWS - index);
const columnLabels = Array.from({ length: BOARD_COLUMNS }, (_, index) => index + 1);

type PlayerNames = Record<PlayerId, string>;

type MatchState = {
  currentLetters: string[];
  currentPieces: Piece[];
  currentPlayer: PlayerId;
  playerNames: PlayerNames;
  selectedLetters: string[];
  turnCount: number;
  timeLeft: number;
  status: GameStatus;
  winner: Winner;
};

function getPlayerLabel(playerId: PlayerId, playerNames: PlayerNames): string {
  return playerNames[playerId];
}

function applySelectedLetterMovement(currentState: MatchState): Piece[] {
  const direction = PLAYER_DIRECTIONS[currentState.currentPlayer];

  return currentState.currentPieces.map((piece) => {
    if (!currentState.selectedLetters.includes(piece.letter)) {
      return piece;
    }

    const nextRow = piece.row + direction;
    const clampedRow = Math.min(BOARD_ROWS, Math.max(1, nextRow));

    return {
      ...piece,
      row: clampedRow
    };
  });
}

function detectWinner(pieces: Piece[]): Winner {
  if (pieces.every((piece) => piece.row === PLAYER_TARGET_ROWS.player1)) {
    return "player1";
  }

  if (pieces.every((piece) => piece.row === PLAYER_TARGET_ROWS.player2)) {
    return "player2";
  }

  return null;
}

function createNextTurnState(currentState: MatchState): MatchState {
  const movedPieces = applySelectedLetterMovement(currentState);
  const winner = detectWinner(movedPieces);

  if (winner) {
    return {
      ...currentState,
      currentPieces: movedPieces,
      selectedLetters: [],
      timeLeft: 0,
      status: "finished",
      winner
    };
  }

  const nextPlayer: PlayerId =
    currentState.currentPlayer === "player1" ? "player2" : "player1";

  return {
    ...currentState,
    currentPieces: movedPieces,
    currentPlayer: nextPlayer,
    selectedLetters: [],
    turnCount: currentState.turnCount + 1,
    timeLeft: TURN_DURATION_SECONDS,
    winner: null
  };
}

function createMatchState(playerNames: PlayerNames): MatchState {
  const currentLetters = generateUniqueLetters();

  return {
    currentLetters,
    currentPieces: createInitialPieces(currentLetters),
    currentPlayer: PLAYER_ONE_ID,
    playerNames,
    selectedLetters: [],
    turnCount: 1,
    timeLeft: TURN_DURATION_SECONDS,
    status: "playing",
    winner: null
  };
}

export default function HomePage() {
  const [matchState, setMatchState] = useState<MatchState | null>(null);
  const [playerNames, setPlayerNames] = useState<PlayerNames>({
    player1: "",
    player2: ""
  });

  const handleNameChange =
    (playerId: PlayerId) => (event: ChangeEvent<HTMLInputElement>) => {
      setPlayerNames((currentNames) => ({
        ...currentNames,
        [playerId]: event.target.value
      }));
    };

  const normalizedPlayerNames: PlayerNames = {
    player1: playerNames.player1.trim() || "玩家1",
    player2: playerNames.player2.trim() || "玩家2"
  };

  const startMatch = () => {
    setMatchState(createMatchState(normalizedPlayerNames));
  };

  const resetToStartScreen = () => {
    setMatchState(null);
  };

  const restartMatch = () => {
    setMatchState(createMatchState(normalizedPlayerNames));
  };

  const advanceTurn = () => {
    setMatchState((currentState) => {
      if (!currentState || currentState.status !== "playing") {
        return currentState;
      }

      return createNextTurnState(currentState);
    });
  };

  const toggleLetterSelection = (letter: string) => {
    setMatchState((currentState) => {
      if (!currentState || currentState.status !== "playing") {
        return currentState;
      }

      const isSelected = currentState.selectedLetters.includes(letter);
      const selectedLetters = isSelected
        ? currentState.selectedLetters.filter((entry) => entry !== letter)
        : [...currentState.selectedLetters, letter];

      return {
        ...currentState,
        selectedLetters
      };
    });
  };

  useEffect(() => {
    if (!matchState || matchState.status !== "playing") {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setMatchState((currentState) => {
        if (!currentState || currentState.status !== "playing") {
          return currentState;
        }

        if (currentState.timeLeft > 1) {
          return {
            ...currentState,
            timeLeft: currentState.timeLeft - 1
          };
        }

        return createNextTurnState(currentState);
      });
    }, 1000);

    return () => {
      window.clearInterval(timer);
    };
  }, [matchState]);

  if (!matchState) {
    return (
      <main>
        <section className="hero hero-start">
          <p className="eyebrow">开始界面</p>
          <h1>字母推进对战</h1>
          <p>输入两位玩家名字后开始游戏。若留空，将默认使用“玩家1”和“玩家2”。</p>
        </section>

        <section className="name-panel">
          <label className="name-field">
            <span>玩家1名字</span>
            <input
              type="text"
              value={playerNames.player1}
              onChange={handleNameChange("player1")}
              placeholder="请输入玩家1名字"
              maxLength={20}
            />
          </label>

          <label className="name-field">
            <span>玩家2名字</span>
            <input
              type="text"
              value={playerNames.player2}
              onChange={handleNameChange("player2")}
              placeholder="请输入玩家2名字"
              maxLength={20}
            />
          </label>

          <button className="primary-button" type="button" onClick={startMatch}>
            开始游戏
          </button>
        </section>
      </main>
    );
  }

  const {
    currentLetters,
    currentPieces,
    currentPlayer,
    playerNames: activePlayerNames,
    selectedLetters,
    status,
    turnCount,
    timeLeft,
    winner
  } = matchState;

  return (
    <main>
      <section className="game-shell">
        <section className="hero hero-game">
          <div>
            <p className="eyebrow">当前对局</p>
            <h1>字母推进对战</h1>
          </div>
          <div className="hero-status">
            <span className={`status-pill${status === "finished" ? " status-pill-finished" : ""}`}>
              {status === "playing" ? "对局进行中" : "对局已结束"}
            </span>
            <span className="status-pill status-pill-soft">
              {winner ? `胜利方：${getPlayerLabel(winner, activePlayerNames)}` : "当前暂无胜者"}
            </span>
          </div>
        </section>

        <section className="control-panel">
          <div className="turn-banner" aria-live="polite">
            <div>
              <p className="turn-label">当前玩家</p>
              <h2>{getPlayerLabel(currentPlayer, activePlayerNames)}</h2>
            </div>
            <div>
              <p className="turn-label">倒计时</p>
              <h2>{timeLeft}s</h2>
            </div>
            <div>
              <p className="turn-label">回合数</p>
              <h2>{turnCount}</h2>
            </div>
          </div>

          <section className="toolbar">
            <button className="secondary-button" type="button" onClick={resetToStartScreen}>
              返回开始页
            </button>
            <button className="secondary-button" type="button" onClick={restartMatch}>
              重新开始
            </button>
            <button
              className="primary-button"
              type="button"
              onClick={advanceTurn}
              disabled={status !== "playing"}
            >
              结束回合
            </button>
          </section>

          <section className="selection-panel">
            <div className="selection-header">
              <div>
                <p className="turn-label">字母选择</p>
                <h2>选择本回合使用成功的字母</h2>
              </div>
              <div className="selection-summary">
                <span>已选：{selectedLetters.length}</span>
                <span>{selectedLetters.length > 0 ? selectedLetters.join("，") : "无"}</span>
              </div>
            </div>

            <div className="letter-controls">
              {currentLetters.map((letter) => {
                const isSelected = selectedLetters.includes(letter);

                return (
                  <button
                    key={letter}
                    type="button"
                    className={`letter-chip${isSelected ? " letter-chip-selected" : ""}`}
                    aria-pressed={isSelected}
                    disabled={status !== "playing"}
                    onClick={() => toggleLetterSelection(letter)}
                  >
                    <span className="letter-chip-label">{letter}</span>
                    <span className="letter-chip-state">
                      {isSelected ? "已选择" : "点击选择"}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </section>
      </section>

      {winner ? (
        <section className="winner-panel" aria-live="polite">
          <p className="winner-label">胜利结果</p>
          <h2>{getPlayerLabel(winner, activePlayerNames)} 获胜</h2>
          <p>本局已结束，你可以点击“重新开始”开始新的一局。</p>
        </section>
      ) : null}

      <section className="board-panel">
        <div className="board-header">
          <h2>棋盘</h2>
        </div>

        <div className="board" role="grid" aria-label="字母推进对战棋盘">
          {rowLabels.map((row) => (
            <div key={row} className="board-row" role="row">
              {columnLabels.map((column) => {
                const piece = currentPieces.find(
                  (candidate) => candidate.row === row && candidate.column === column
                );

                return (
                  <div
                    key={`${row}-${column}`}
                    className={`board-cell${piece ? " board-cell-active" : ""}`}
                    role="gridcell"
                    aria-label={`第${row}行，第${column}列${piece ? `，棋子${piece.letter}` : "，空格"}`}
                  >
                    {piece ? <span className="piece">{piece.letter}</span> : null}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
