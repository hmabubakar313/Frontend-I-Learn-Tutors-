import { Scene } from "phaser";
import { SceneKeys } from "../utils/constants";
import { AssetKeys } from "../utils/assets";
import type { IGameProfile } from "../../types";

type GameData = {
	id: string;
	key: string;
	name: string;
	spriteKey: string;
	sceneKey?: string;
};

export class GamesScene extends Scene {
	private width!: number;
	private height!: number;
	private imgBg!: Phaser.GameObjects.Image;
	private imgTopBar!: Phaser.GameObjects.Image;
	private txtTitle!: Phaser.GameObjects.Text;
	private txtUserPoints!: Phaser.GameObjects.Text;

	private userProfile!: IGameProfile;
	private games: GameData[] = [
		{
			id: "1",
			key: "math_kingdom",
			name: "Math Kingdom",
			sceneKey: SceneKeys.MenuScene,
			spriteKey: AssetKeys.logo_math,
		},
		{
			id: "2",
			key: "logic_game",
			name: "Logic Games",
			spriteKey: AssetKeys.logo_logic,
		},
		{
			id: "3",
			key: "skill_game",
			name: "Skill Games",
			spriteKey: AssetKeys.logo_skill,
		},
		{
			id: "4",
			key: "speed_and_memory",
			name: "Speed and Memory",
			spriteKey: AssetKeys.logo_memory,
		},
	];

	constructor() {
		super(SceneKeys.GamesScene);
	}

	create() {
		this.userProfile = this.game.registry.get("userProfile");
		this.width = this.scale.width;
		this.height = this.scale.height;

		this.imgBg = this.add.image(this.width / 2, this.height / 2, AssetKeys.bg_menu).setDisplaySize(this.width, this.height);
		this.imgTopBar = this.add.image(0, 0, AssetKeys.rect_purple_top).setOrigin(0, 0);
		// this.add.image(0, this.height, AssetKeys.rect_purple_bottom).setOrigin(0, 1);

		this.txtTitle = this.add.text(60, this.imgTopBar.height / 2, "Gamification", { fontSize: "70px", fontFamily: "Lexend", fontStyle: "bold" }).setOrigin(0, 0.5);

		this.txtUserPoints = this.add
			.text(this.width - 60, this.imgTopBar.height / 2, this.userProfile.credits.toString(), { fontSize: "70px", fontFamily: "Lexend", fontStyle: "bold" })
			.setOrigin(1, 0.5);
		this.add.image(this.txtUserPoints.x - this.txtUserPoints.width - 20, this.imgTopBar.height / 2, AssetKeys.icon_credit).setOrigin(1, 0.5);

		this.add.text(this.width / 2, this.imgTopBar.height + 60, "Game List", { fontSize: "50px", fontFamily: "Lexend", fontStyle: "bold" }).setOrigin(0.5, 0);

		this.addGameList();
	}

	addGameList() {
		const itemWidth = 472;
		const itemGap = 50;
		const posY = this.imgTopBar.height + 200;
		const posX = this.width / 2 - (this.games.length / 2) * (itemWidth + itemGap) + itemGap / 2;

		for (let [i, gameData] of this.games.entries()) {
			const itemCont = this.add.container(posX + i * (itemWidth + itemGap), posY);
			const itemBg = this.add.image(0, 0, gameData.spriteKey).setOrigin(0, 0);
			// const itemLogo = this.add.image(0, 0, gameData.spriteKey).setOrigin(0, 0);
			const itemName = this.add
				.text(itemBg.width / 2, itemBg.height - 50, gameData.name, { fontSize: "50px", fontFamily: "Lexend", fontStyle: "bold", align: "center" })
				.setOrigin(0.5, 1)
				.setWordWrapWidth(itemWidth - 30);
			itemCont.add([itemBg, itemName]);

			if (gameData.sceneKey) {
				itemBg.setInteractive({ cursor: "pointer", pointerEffect: true }).on("pointerup", () => {
					this.scene.start(gameData.sceneKey);
				});
			}
		}
	}
}
