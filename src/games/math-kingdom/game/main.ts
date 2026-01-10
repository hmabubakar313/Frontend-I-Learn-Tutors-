import { AUTO, Game } from "phaser";
import type { IGame, IGameProfile, IGameStage } from "@/games/types";
import { BootScene } from "./scenes/BootScene";
import { GameScene } from "./scenes/GameScene";
import { MapScene } from "./scenes/MapScene";
import { MenuScene } from "./scenes/MenuScene";
import { PreloaderScene } from "./scenes/PreloaderScene";
import UIScene from "./scenes/UIScene";

const config = {
  type: AUTO,
  width: 1280,
  height: 720,
  backgroundColor: "#030303ff",
  dom: { createContainer: true },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  scene: [BootScene, PreloaderScene, MenuScene, MapScene, GameScene, UIScene],
};

const StartGame = (
  parent: string,
  gameData: { profile: IGameProfile; game: IGame; stage: IGameStage },
) => {
  const game = new Game({ ...config, parent });
  game.registry.set("gameData", gameData);
  return game;
};

export default StartGame;
