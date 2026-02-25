import "./game.css";
import { AUTO, Game } from "phaser";
import { BootScene } from "./scenes/BootScene";
import { PreloadScene } from "./scenes/PreloadScene";
import { GamesScene } from "./scenes/GamesScene";

import { MenuScene } from "./scenes/math_game/MenuScene";
import { StageScene } from "./scenes/math_game/StageScene";
import { LevelScene } from "./scenes/math_game/LevelScene";
import { QuestionScene } from "./scenes/math_game/QuestionScene";
import RexUIPlugin from "phaser3-rex-plugins/templates/ui/ui-plugin.js";
import "./utils/mod";

const config: Phaser.Types.Core.GameConfig = {
	type: AUTO,
	backgroundColor: "#030303ff",
	dom: { createContainer: true },
	scale: {
		mode: Phaser.Scale.FIT,
		width: 2560,
		height: 1440,
		autoCenter: Phaser.Scale.CENTER_HORIZONTALLY,
	},
	plugins: {
		scene: [
			{
				key: "rexUI",
				plugin: RexUIPlugin,
				mapping: "rexUI",
			},
		],
	},
	scene: [BootScene, PreloadScene, GamesScene, MenuScene, StageScene, LevelScene, QuestionScene],
};

const StartGame = (parent: string, gameData: any) => {
	const game = new Game({ ...config, parent });
	game.registry.set("gameData", gameData);
	return game;
};

export default StartGame;
