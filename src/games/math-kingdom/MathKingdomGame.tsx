import { forwardRef, useLayoutEffect, useRef } from "react";
import type { IGame, IGameProfile, IGameStage } from "../types";
import StartGame from "./game/main";
import "./style.css";

export interface IRefPhaserGame {
  game: Phaser.Game | null;
}

interface IProps {
  gameData: { profile: IGameProfile; game: IGame; stage: IGameStage };
}

export const MathKingdomGame = forwardRef<IRefPhaserGame, IProps>(
  function PhaserGame({ gameData }, ref) {
    const game = useRef<Phaser.Game | null>(null!);

    useLayoutEffect(() => {
      if (game.current === null) {
        game.current = StartGame("game-container", gameData);

        if (typeof ref === "function") {
          ref({ game: game.current });
        } else if (ref) {
          ref.current = { game: game.current };
        }
      }

      return () => {
        if (game.current) {
          game.current.destroy(true);
          if (game.current !== null) {
            game.current = null;
          }
        }
      };
    }, [ref]);

    return (
      <div className="w-full bg-gray-300 rounded-md" id="game-container"></div>
    );
  },
);
